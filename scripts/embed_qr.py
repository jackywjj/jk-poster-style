#!/usr/bin/env python3
"""把一至两张现成方码贴入海报，另存为无损 PNG。全程离线。"""

import argparse
from io import BytesIO
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ModuleNotFoundError:
    raise SystemExit("请使用带 Pillow 9.1+ 的 Python") from None


def load_image(path):
    with Image.open(path, formats=["PNG", "JPEG"]) as image:
        return ImageOps.exif_transpose(image).convert("RGBA")


def load_code(path):
    image = load_image(path)
    if image.width != image.height:
        raise ValueError(f"请提供正方形码图，不能裁切或拉伸 {path}")
    white = Image.new("RGB", image.size, "white")
    white.paste(image, mask=image.getchannel("A"))
    return white


def verify_codes(encoded, regions):
    try:
        import cv2
        import numpy as np
    except ImportError:
        raise ValueError("--verify 需要带 OpenCV 和 NumPy 的 Python") from None

    detector = cv2.QRCodeDetector()

    def decode(image):
        try:
            return detector.detectAndDecode(np.asarray(image.convert("L")))[0]
        except (cv2.error, UnicodeError):
            return None

    # 重新打开即将写盘的 PNG，按每个位置对照原码，不输出解码内容。
    with Image.open(encoded) as result:
        for index, (source, box) in enumerate(regions, 1):
            expected = decode(source)
            if not expected:
                raise ValueError(f"第 {index} 张原码无法解码，请检查原图及白边")
            if decode(result.crop(box)) != expected:
                raise ValueError(f"第 {index} 张成品码解码失败或内容不符，请增大 --size 后复查")


def embed(args):
    if len(args.codes) > 2:
        raise ValueError("每张海报只接受 1 或 2 张码图")
    if args.output.suffix.lower() != ".png":
        raise ValueError("输出文件名须以 .png 结尾")
    if args.output.exists():
        raise ValueError(f"不会覆盖已有文件 {args.output}")

    poster = load_image(args.poster)
    short = min(poster.size)
    size = args.size if args.size is not None else round(short * 0.16)
    margin = args.margin if args.margin is not None else round(short * 0.04)
    gap = round(short * 0.02)
    width = len(args.codes) * size + (len(args.codes) - 1) * gap
    border = max(1, round(size / 16))
    inner = size - 2 * border
    if inner < 1 or margin < 0:
        raise ValueError("--size 须能容纳白边和码图，--margin 不能为负数")
    if width + 2 * margin > poster.width or size + 2 * margin > poster.height:
        raise ValueError("码图与边距超出画布，请调整 --size 或 --margin")

    x = margin if args.corner[1] == "l" else poster.width - margin - width
    y = margin if args.corner[0] == "t" else poster.height - margin - size
    regions = []
    for path in args.codes:
        code = load_code(path)
        box = (x, y, x + size, y + size)
        poster.paste("white", box)
        poster.paste(code.resize((inner, inner), Image.Resampling.NEAREST), (x + border, y + border))
        regions.append((code, box))
        x += size + gap

    encoded = BytesIO()
    poster.save(encoded, format="PNG")
    if args.verify:
        verify_codes(encoded, regions)
    with args.output.open("xb") as output:
        output.write(encoded.getbuffer())
    status = "各区域解码与原码一致" if args.verify else "未验证可扫码性"
    print(f"{args.output} · 已贴 {len(regions)} 张码图 · {status}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("poster", type=Path, help="无二维码海报，PNG 或 JPEG")
    parser.add_argument("codes", type=Path, nargs="+", help="1 或 2 张方形 PNG 或 JPEG，按从左到右的顺序")
    parser.add_argument("-o", "--output", type=Path, required=True, help="新的 PNG 路径")
    parser.add_argument("--corner", choices=["br", "bl", "tr", "tl"], default="br", help="默认右下角 br")
    parser.add_argument("--size", type=int, help="每张码图含白边的边长，像素，默认短边的 16%%")
    parser.add_argument("--margin", type=int, help="与画布边缘的距离，像素，默认短边的 4%%")
    parser.add_argument("--verify", action="store_true", help="用 OpenCV 比对原码与成品码，失败则不写文件")
    args = parser.parse_args()
    try:
        embed(args)
    except (ValueError, OSError, Image.DecompressionBombError) as error:
        parser.error(str(error))


if __name__ == "__main__":
    main()
