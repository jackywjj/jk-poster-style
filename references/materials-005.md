# 第五辑 · 穿字入白

[制图指南](guide.md#第五辑--穿字入白) · [照片转海报](photo-posters.md) · [学习档案 004](study-004.md#第五辑入库记录) · [排字底稿](../assets/edition-05.html) · [批次清单](../archive/2026-12-27-03/manifest.json)

两张海报均为 1086 × 1448。展厅 JPEG 从确认的 PNG 直接导出，保留原尺寸和 4∶4∶4 色度采样。主图由摄影原照风格化重绘，局部细节有变化。右上角的照片用原文件等比缩小，保留全幅。摄影来源均标注为 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)。

## PS-16 A · BLOOM

[成稿](../demo/posters/ps-16-a.jpg) · [无字底图](../assets/edition-05/ps-16-a.png) · [成稿小窗](../assets/edition-05/ps-16-a-window.png) · [Don McCulley 的向日葵原照](https://commons.wikimedia.org/wiki/File:Sunflower_Public_Domain.jpg)

- 保留盛开的花盘和右侧花苞，文字跨过上缘花瓣。图案填充 `#ink` 的底墨为 `#022d32`。两侧背景适度露纸，B 和 M 在深色背景上仍能分辨。
- 在底稿的 `#ps-16-a` 内改 SVG 的 `text` 和 `textLength`。样张用 Bodoni 72 粗体，基线在 y=809。蒙版 `#petals` 的黑色路径隐藏部分笔画，让花瓣出现在 L 和第一个 O 的交界处。换物后重画这一小段，别沿用旧轮廓。
- 左上短诗用深墨绿。第一段写花盘，第二段写花苞。若把字移到叶片以下才能看全，先试上缘瓣尖与笔画交叠，保住照片中花和叶的距离。

## PS-16 B · TIME

[成稿](../demo/posters/ps-16-b.jpg) · [带题名的底图](../assets/edition-05/ps-16-b.png) · [成稿小窗](../assets/edition-05/ps-16-b-window.png) · [CyberXRef 的伦敦钟楼原照](https://commons.wikimedia.org/wiki/File:Big_Ben,_London,_UK.JPG)

- 从塔尖沿钟面追到铁栏，保持仰拍透视。让 I 和 M 的衬线被塔身遮住少许，保留两个字母的竖笔。铜色呼应钟面饰边，短诗从两根指针写到右侧树枝。
- `#ps-16-b` 的大字与照片已合成。改短诗可直接改 HTML。改大字或要求钟面读数精确时，从原照另排可编辑文字，用原塔身轮廓遮住局部笔画。别在旧字上叠新字。

## 修改与导出

复制 HTML 和同名目录到新位置。两张都可编辑 `.poem` 的两段文字。样张用 Courier New 27 像素，行高 35 像素。字体替换后检查断行、字腔和交叠。底稿可离线打开，导出环境见[从参考到成稿](guide.md#从参考到成稿)。

```bash
mkdir -p output/rework-05
cp assets/edition-05.html output/rework-05/
cp -R assets/edition-05 output/rework-05/
# 修改副本后再导出
node scripts/render.cjs output/rework-05/edition-05.html output/rework-05/posters
```

**换照片时**　样张的 `.window` 是从确认稿原位保存的小窗图层，含细框和标注。替换对应的 `.art`，同时移除该张的 `<img class="window" …>`，重新安排题名和诗句。成品需要保留原照时，导出无小窗稿后按[小窗指南](guide.md#原图小窗)本地贴入新原件。两张原照原文件留在本机归档。

```bash
# 按新画面重新标保护区，示例使用第五辑 A 的位置
node scripts/embed_original.cjs output/rework-05/posters/ps-16-a.jpg photo.jpg \
  -o output/rework-05/final.png --corner tr --margin 56 --width 16 \
  --color '#103c33' --avoid 36,36,450,210 --avoid 0,305,1086,1143
```

## 实际生成提示词

下列记录分别配上方同名摄影原照使用。已有底图时不必重新生成。

### BLOOM

```text
Use the precise original photo provided. Create ONE portrait 3:4 fine-art halftone PHOTOGRAPH, with no typography. Prepare it like a vintage colour magazine cover photograph BEFORE any type is added. A very faithful photomechanical reproduction of the original. The image must look like the actual supplied photograph screen printed on ivory paper. The top third of the page is blank clean paper. Place the entire given landscape photograph across full width at the bottom, aligned to bottom of the canvas, preserving the same physical geometry and exactly the same natural front-facing flower as the source. Front yellow sunflower fills about 70 percent width, with dark bluish seed center about 40% from left and 65% from top. The highest petal is about 34% from top. Preserve the short distance from sunflower to bottom-left leaf and the bud to its upper right attached to its stem reaching down to the right of the frame. Keep the unopened bud as HIGH as in the source. Keep the petals symmetrical and of natural length, preserve its beautiful orange ring, a few curled petals, individual seeds, hairs on the leaves and fine veins. Do not stretch or change ANY part of either plant. Photo stays very close and large, cropping a little at edges if needed. Absolutely no additional flowers, foliage, added objects or additional environment. Keep most of the photographic background in the lower half with its deep inky petrol teal, and cool blue-green bokeh full bleed at bottom and both sides.
Reveal creamy white unprinted paper above the scene and irregularly between the tips of the upper petals and KNOTS OF THE BUD, still seeing important silhouettes of the upper petals perfectly against paper. The bokeh and soft teal shadows of the background should disappear into the paper gradually at different heights around the bloom, with fine regular cyan dots becoming sparser towards the bright areas. No rectilinear photo edges or straight fade. Entirely clean near-white natural paper above the plant. Keep the top third empty for later type. No vignette, border, badges, words, letters, typography, frame or ornaments at all.
Luminous, vibrant golden yellow sunflower in rich shadow, deep iron blue flower center, deep blue-green shadows, subtle cyan, yellow, magenta round screened ink dots in the body of the image like a real photomechanical 1960s magazine offset print. Absolutely retain real photographic details and texture. Clean paper, avoid distress and cutout effects, no illustration or painting. A single quiet work of editorial photographic art, no mockup.
```

### TIME

```text
Edit the provided photograph into ONE exquisitely restrained, photorealistic vintage four-ink offset printed art poster, full-bleed portrait 3:4 ratio, no mockup. This is the artwork layer for a poetry series. Preserve the actual scene, camera angle, subjects, perspective, forms and details. A single editorial composition on natural warm-white uncoated stock. Keep the FULL TOP 23% of this sheet absolutely empty pale ivory paper, nothing there: no marks, no words, no photo or box at either corner. Real typography and a proof inset will be added later in prepress, do NOT draw these. The ONLY type you print now is the specified giant word at mid-page.
Large luxurious ultra high-contrast bold Didone serif with tight elegant optical spacing, thick vertical stems, fine hairlines and flat serifs. All letters the same physical cap height on a single baseline. Set it very large nearly edge to edge, within 3 percent margins. The photograph must break through the line of type from below and rise well above the letter tops into clean paper. There must be a small, tangible overlap that leaves the word completely readable. Text is part of the scene. Preserve authentic photographic surface and tiny details, absolutely no painting, illustration, vector cartoon, artificial collage outlines, torn edges or hard bands. Rich, tactile CMYK round halftone dot screen visible at close range inside both the letterforms AND the tonal photograph, delicate color plate misregistration, ink on matte stock. Dense in shadows, sparse in highlights. Keep paper above clean and neutral. Avoid noise, scratches, borders, labels, small writing, other words, numbers outside the photo, watermarks, fake aging or grunge. One poster, no extra elements.
The single word reads exactly “TIME” (T I M E). Ink is a very rich burnished oxidized copper / burnt sienna sampled from the sunlit clock surround, on warm ivory against the cool blue-grey of the sky. The big architectural serif word is at 35–52% of page height. Arrange TI on the left, ME on the right, visually one closely kerned word. Align the thin tower slightly left of page center at the join BETWEEN I AND M so the edge of the I serif and leftmost serif of M tuck just behind the tower without hiding the I stem or the M diagonals. The spire must project substantially above the top of the word into blank paper. Reframe the actual entire photo a little smaller to make room at top for the blank space. Maintain the rising low-angle perspective of this exact Elizabeth Tower including the tilt of the roof, the finial, the SINGLE front clock dial with its hands exactly as in the photo (long hand pointing down left to VII, short hand pointing up slightly right), stonework down to the street and the source foreground of iron railings and the silhouette of pollarded branches at right, tiny pedestrians and lamp far below. Preserve one uninterrupted, real, bottom-anchored vista. No new buildings, water, vehicles, people, birds or added objects. The lightly clouded sky is cool silvery blue-grey, its clouds break irregularly into warm white paper around and between the letters in a fine halftone. Keep the shadow of the railings dark, highlight gold architectural details. No text below the headline.
```
