#!/usr/bin/env python3
"""检查海报参考图，按审核后的清单归档。仅处理本地文件。"""

import argparse
import hashlib
import json
import re
import shutil
import tempfile
from pathlib import Path
from urllib.parse import urlsplit

try:
    from PIL import Image, ImageOps
except ModuleNotFoundError:
    raise SystemExit("请使用带 Pillow 9.1+ 的 Python，见 references/archive.md") from None


ARCHIVE = Path(__file__).resolve().parents[1] / "archive"
NEAR_BITS = 20


def digest(path):
    sha = hashlib.sha256()
    with path.open("rb") as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b""):
            sha.update(block)
    return sha.hexdigest()


def inspect_image(path):
    if not path.is_file():
        raise ValueError(f"找不到参考图 {path}")
    with Image.open(path, formats=["JPEG", "PNG", "WEBP"]) as raw:
        image = ImageOps.exif_transpose(raw)
        if "A" in image.getbands() or "transparency" in image.info:
            white = Image.new("RGB", image.size, "white")
            white.paste(image, mask=image.convert("RGBA").getchannel("A"))
            image = white
        pixels = image.convert("L").resize((17, 16), Image.Resampling.LANCZOS).tobytes()
        # 16×16 水平差分。忽略纸纹和 JPEG 重编码造成的单级亮度变化。
        bits = "".join("1" if pixels[i + 1] > pixels[i] + 1 else "0"
                       for i in range(len(pixels)) if i % 17 != 16)
        return {
            "name": path.name, "width": image.width, "height": image.height,
            "sha256": digest(path), "dhash": f"{int(bits, 2):064x}",
        }, raw.format.lower()


def read_library():
    if ARCHIVE.is_symlink():
        raise ValueError("请使用实际的 archive 目录")
    library = {}
    for manifest in sorted(ARCHIVE.glob("[!.]*/manifest.json")):
        for row in json.loads(manifest.read_text(encoding="utf-8"))["items"]:
            if row["id"] in library:
                raise ValueError(f"档案 ID 重复，请检查 {manifest}")
            library[row["id"]] = row
    return library


def matches(image, library, local):
    exact = None
    near = []
    for row in library.values():
        if image["sha256"] == row["sha256"]:
            if row.get("same_as", row["id"]) in local:
                return row["id"], []
            exact = row["id"]
            continue
        distance = bin(int(image["dhash"], 16) ^ int(row["dhash"], 16)).count("1")
        if distance <= NEAR_BITS:
            near.append((distance, row["id"]))
    return exact, sorted(near)


def classify(spec, row, same, library, batch):
    styles, reason = spec["styles"], spec["reason"]
    if not isinstance(styles, list) or not styles or not all(
        re.fullmatch(r"PS-[0-9]{2,}", style) for style in styles
    ):
        raise ValueError(f"{row['name']} 缺少有效的风格编号列表")
    source = spec.get("url", "attachment")
    if "url" in spec:
        if not isinstance(source, str):
            raise ValueError("url 应为字符串")
        url = urlsplit(source)
        if url.scheme not in ("http", "https") or not url.hostname or url.username is not None:
            raise ValueError("url 应为不含账号密码的 HTTP(S) 来源地址")
        if re.search(r"(?:^|[&_-])(?:token|sign|signature|sig|secret|credential|key|auth)=", url.query, re.I):
            raise ValueError("请改用不带签名或凭证的公开来源页")
    role = spec.get("role", "单幅海报")
    if not all(isinstance(value, str) and value.strip() for value in (reason, role)):
        raise ValueError(f"{row['name']} 缺少分类理由或素材角色")
    row.update(source=source, role=role, styles=styles, reason=reason)
    if same:
        same = library[same].get("same_as", same)
    if "same_as" in spec:
        if not isinstance(spec["same_as"], str):
            raise ValueError("same_as 应为档案 ID")
        key = spec["same_as"].replace("@/", batch + "/", 1)
        if key not in library:
            raise ValueError(f"未找到已归档或本批前序图 {key}")
        chosen = library[key].get("same_as", key)
        if same and same != chosen:
            raise ValueError(f"{key} 与精确匹配 {same} 冲突")
        same = chosen
    if same:
        row["same_as"] = same


def save(batch, items, copies):
    ARCHIVE.mkdir(exist_ok=True)
    stage = Path(tempfile.mkdtemp(prefix=".pending-", dir=ARCHIVE))
    if copies:
        (stage / "originals").mkdir()
    for path, row in copies:
        output = stage / "originals" / Path(row["file"]).name
        shutil.copyfile(path, output)
        if digest(output) != row["sha256"]:
            raise ValueError(f"复制校验失败 {path}")
    data = json.dumps({"batch": batch, "items": items}, ensure_ascii=False, indent=2)
    (stage / "manifest.json").write_text(data + "\n", encoding="utf-8")
    stage.rename(ARCHIVE / batch)
    print(ARCHIVE / batch / "manifest.json")


def process(specs, base, batch=None):
    if not isinstance(specs, list) or not specs:
        raise ValueError("清单应为非空 JSON 数组")
    if batch is not None and (not re.fullmatch(r"[\w-]+", batch) or (ARCHIVE / batch).exists()):
        raise ValueError("请使用未占用的批次名，仅含文字、数字、下划线或连字符")
    library = read_library()
    local = {key for key, row in library.items() if (ARCHIVE / row["file"]).is_file()}
    items, copies = [], []
    for index, spec in enumerate(specs, 1):
        path = base / spec["path"]
        row, extension = inspect_image(path)
        row["id"] = f"{batch or '@'}/{index:02d}"
        same, near = matches(row, library, local)
        if batch:
            classify(spec, row, same, library, batch)
            if row.get("same_as") in local:
                row["file"] = library[row["same_as"]]["file"]
            else:
                if "same_as" in row:
                    row["matched_id"] = row.pop("same_as")
                row["file"] = f"{batch}/originals/{index:02d}.{extension}"
                copies.append((path, row))
        elif same:
            row["same_as"] = same
        if "same_as" in row:
            decision = ("引用 " if batch else "精确重复 ") + row["same_as"]
        elif "matched_id" in row:
            decision = f"命中 {row['matched_id']}，原图不在本机，保存本地副本"
        elif near:
            candidates = ", ".join(f"{key} ({distance} 位)" for distance, key in near)
            decision = ("保存，" if batch else "") + "近似候选 " + candidates
        else:
            decision = "保存" if batch else "未命中"
        print(row["id"], row["name"], decision)
        library[row["id"]] = row
        local.add(row["id"])
        items.append(row)

    if batch:
        save(batch, items, copies)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="command", required=True)
    check = commands.add_parser("check", help="只读比对已有档案及同批前序图")
    check.add_argument("images", nargs="+")
    add = commands.add_parser("add", help="复查并保存已分类的素材")
    add.add_argument("batch")
    add.add_argument("plan", type=Path)
    args = parser.parse_args()
    try:
        if args.command == "check":
            process([{"path": path} for path in args.images], Path.cwd())
        else:
            process(json.loads(args.plan.read_text(encoding="utf-8")), args.plan.parent, args.batch)
    except (KeyError, OSError, TypeError, ValueError, Image.DecompressionBombError) as error:
        parser.error(str(error))


if __name__ == "__main__":
    main()
