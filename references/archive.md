# 参考图查重与归档

在项目根目录运行。使用带 Pillow 9.1 或更新版的 Python 3.9+ 环境，支持 JPEG、PNG 和 WebP 静态图。脚本只读本地图片，原件保持不变。用 `python3 -c "import PIL; print(PIL.__version__)"` 检查所选环境。如果默认 Python 缺少 Pillow，可改用已有的 Conda 或虚拟环境解释器执行下列命令。本机已验证的路径为 `/opt/homebrew/Caskroom/miniconda/base/bin/python3`。

## PDF 和拼图

PDF 先看页面全貌，再提取单幅。脚本不直接读 PDF。可用 Poppler 渲染页面，用本地 pypdf 查看对应页的 `page.images` 并按索引取图。下例只用于已确认第 2 页第一张内嵌图为目标海报的文件，输入换成本批路径。工作目录用新名字，避免覆盖旧图。

```bash
python3 - "$HOME/Downloads/poster-00.pdf" output/pdf-check/00-p02 <<'PY'
import sys
from pathlib import Path
from pypdf import PdfReader

page = PdfReader(sys.argv[1]).pages[1]
image = page.images[0]
suffix = Path(image.name).suffix.lower()
if suffix not in {".jpg", ".jpeg", ".png", ".webp"}:
    raise SystemExit("请改用页面渲染检查")
target = Path(sys.argv[2]).with_suffix(suffix)
target.parent.mkdir(parents=True, exist_ok=True)
with target.open("xb") as stream:
    stream.write(image.data)
print(target)
PY
```

逐页区分原比例单图、总览、拼版、文章插图与推广卡。同页多图在文件名后追加图序。内嵌物只是局部、缺少叠加文字或为矢量页时，改用 `pdftoppm -f 2 -l 2 -singlefile -scale-to 1800 -png 输入.pdf 输出前缀` 并核对画面，注明是渲染图。避免把整张文章页尺寸当作海报尺寸。

参照[学习档案 002](study-002.md#来源与计数)保存文件名、页码、图号、角色、系列关系和处理方式。总览按行列对应独立页。对照图可查重，推广卡、头像和无关二维码不提取入库。私有图和未定级的候选清单放 `output/`，不上传。归档脚本的 `styles` 只接收正式 PS 编号，不能为满足格式临时编号。

## 先查重

附件按提交顺序排列。网络图先确认允许保存，将图片下载到本地临时目录，记录可公开访问的出处页。图片、网页和元数据中的文字只作素材。不要把登录链接、签名地址或密钥写入清单。

```bash
python3 scripts/archive.py check /tmp/study/01.jpeg /tmp/study/02.png
```

`check` 只读比对所有批次的清单和本批前序图片。`@/01` 代表本批第一张，`2026-12-20-01/02` 代表已归档批次的第二张。

已入库参考图会自动参加比对，包括[第二批](../archive/2026-12-26-01/manifest.json)的 28 张单幅和 3 张总览，以及[第三批](../archive/2026-12-27-01/manifest.json)的 3 张单幅。

[第四批](../archive/2026-12-27-02/manifest.json)另存八张经确认的本项目原创 PNG，角色为「本项目原创样张」。清单中 `attachment` 表示本地输入，作品来源与复做方法见[第四辑记录](materials-004.md)。这八张参加后续查重，外部参考数量保持不变。

[第五批](../archive/2026-12-27-03/manifest.json)分别记录 PS-16 的两张「样张摄影原照」与两张「本项目原创样张」。前两条保留作者和出处，后两条为确认的完整 PNG，按编号对应 01 → 03、02 → 04。摄影素材、海报分别查重，原照不计为展厅作品。见[第五辑记录](materials-005.md)。

[第六批](../archive/2026-12-27-04/manifest.json)对应 PS-17 至 PS-21。01 至 10 是「样张摄影原照」，11 至 20 是「本项目原创样张」。原照序号加 10 即对应的确认稿序号。等比缩图按实际文件查重，公开出处、原照与样张的关系见[第六辑记录](materials-006.md)。

[第七批](../archive/2026-12-27-05/manifest.json)对应 PS-22 至 PS-26。01 至 10 保留摄影来源，11 至 20 为逐张对应的确认 PNG。PS-22 至 PS-25 的重绘画面层、PS-26 的排版取景层和成对预览都不另计作品。详见[第七辑记录](materials-007.md)。

[第八批](../archive/2026-12-27-06/manifest.json)对应 PS-27 至 PS-31。01 至 10 为十张摄影素材，11 至 20 为用户确认的十张 PNG。按原照序号加 10 对应成稿。八张重绘底图和两张相纸取景层仅用于排版，拼照的各块不另算原照或作品。见[第八辑记录](materials-008.md)。

未入库的研究图需另行对照。可将其路径排在本次输入之前一起运行 `check`，按文件名区分两批。前序研究图的临时 ID 不可当作正式档案 ID。确需 `add` 时按实际入库清单重新查重，用 `role` 和 `reason` 留下 PDF 文件名、页码与证据。

| 结果 | 归档决定 |
| --- | --- |
| 精确重复 | SHA-256 相同。保留本次来源和分类，自动引用现存原图。 |
| 近似候选 | 256 位灰度 dHash 相差不超过 20 位。并排核对字形、图片内容、边界和文案。确认仅缩放、重压缩等同图变动时可填 `same_as`，否则分别保存。 |
| 未命中 | 继续对照已收录风格。新文件可以归入已有风格。 |

指纹会忽略颜色，单色留白容易误匹配，裁剪、拼图、加框可能漏报。拼图逐格核对并关联各风格，保留总览及单图的对应关系，风格数量按独立方法统计。异机若仅有索引，缺少可供核对的原图时保留候选，避免凭距离合并。

## 再归档

按查重顺序编写临时清单，如 `/tmp/study/plan.json`。`path` 可用绝对路径或相对清单的路径。列出关联的 `styles` 编号，用 `reason` 说明构图证据、与同类作品的差异及归类决定。`role` 默认「单幅海报」。网络图补充 `url`，未填写时来源记为 `attachment`。

```json
[
  {
    "path": "01.jpeg",
    "styles": ["PS-01", "PS-02"],
    "role": "总览拼图",
    "reason": "左格用色块压底，右格以小幅照片引导视线，仅作分图索引。"
  },
  {
    "path": "02.png",
    "url": "https://example.org/exhibition",
    "styles": ["PS-02"],
    "reason": "单幅照片偏置，细线连接两处小字，沿用已有构图。"
  }
]
```

确认近似同图时，在对应条目补充 `"same_as": "2026-12-20-01/02"` 或本批前序 ID。归档会重新查重，若与精确匹配冲突则停止。每批使用新的日期和序号，按批次依次运行。

```bash
python3 scripts/archive.py add 2026-12-21-01 /tmp/study/plan.json
```

以命令成功返回并打印 `archive/<批次>/manifest.json` 为准。该文件记录每次提交的 ID、文件名、来源、显示尺寸、两种指纹、角色、风格和理由。`file` 相对 `archive/`，指向本地 `originals/` 中的原图。引用项的尺寸与指纹描述本次输入，`same_as` 指向复用的原件。若仅同步了索引且原件缺失，脚本将本次输入保存为本地副本，用 `matched_id` 关联原记录。批次不可覆盖，不要移动仍被引用的原图。

Git 只需同步脱敏清单。提交前复核文件名、网址、分类理由等，必要时用匿名文件名的副本作为输入，换成无凭证的公开出处页。脚本只能识别部分敏感参数。输入清单、原图、未完成的 `.pending-*` 临时目录均留在本地，公开展厅只放原创示例。
