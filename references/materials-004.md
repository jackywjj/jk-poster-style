# 第四辑 · 像素海报

[制图指南](guide.md#第四辑--像素海报) · [学习档案 003](study-003.md#第四辑入库记录) · [排字底稿](../assets/edition-04.html) · [排字源稿](../scripts/typeset-04.cjs)

八张原创样张都是 1086 × 1448 竖幅。展厅 JPEG 直接从确认的 PNG 导出，保留原尺寸和完整色度采样。两张文字构形的主图由 SVG 文字排出，其余六张把文字与无字插画分开。日期、时间和日记均为虚构的设计示例。没有使用上游海报作底图。

## 修改与导出

- **只换图或改一处文字**　将 `assets/edition-04.html` 和相邻的 `assets/edition-04/` 复制到同一工作目录，在对应 `article` 内调整图片、文字和引线。样张 ID 与展厅文件名一致。保留手工编辑后的 HTML，直接用[导出工具](../scripts/render.cjs)排印。
- **重排字阵或多处改动**　在新目录复制[排字源稿](../scripts/typeset-04.cjs)和素材。按下例修改脚本副本，生成新的 HTML。脚本只把内容输出到标准输出，不读取手工编辑过的 HTML。两种改法任选一种，避免把已有改稿覆盖。
- **校稿**　底稿用宋体、行楷、霞鹜文楷、Noto Sans CJK SC、Baskerville 等字体。换机后重新检查字重、缺字、标题边界与网点缩放。日期与表盘要同步，近景手记应来自实际记录或明确标为虚构。展厅图以确认稿为准。

在项目根目录使用新的工作目录。HTML 生成只依赖 Node.js，导出 JPEG 需要 Chrome 与 Playwright，见[导出说明](guide.md#从参考到成稿)。

```bash
mkdir output/rework-04
cp scripts/typeset-04.cjs output/rework-04/
cp -R assets/edition-04 output/rework-04/
# 修改 output/rework-04/typeset-04.cjs 或替换插画后再继续
node output/rework-04/typeset-04.cjs > output/rework-04/edition-04.html
node scripts/render.cjs output/rework-04/edition-04.html output/rework-04/posters
```

## 文字构形的排法

### PS-12 A · 化蝶

[成稿](../demo/posters/ps-12-a.jpg) · `butterfly()`

先按翼缘、翼室和留白划分区域。以约 13 像素为格距，按字心位置选用藏青、蓝、浅蓝和少量橙色。两翼镜像位置，字形保持正向。触须逐个排「飞」，蝶身从上到下读作「蝴蝶翩翩飞入花间」。替换蝶身文字时同步调整八个字号。改轮廓时先看缩略图的外缘，再看放大后的笔画。

### PS-12 B · 单曲循环

[成稿](../demo/posters/ps-12-b.jpg) · `vinyl()` 与 `track()`

沿同心圆的切线排「单曲循环」，每圈取完整字串的整数倍。细圈换成「再听一遍」，内圈改用红色的「转圈」。调整墨色、字号和透明度形成沟槽与反光。换字时留意相邻圆环是否碰字，先增加圈距，再减小字号。唱片和蝶翼都没有隐藏的实物底图。

## 六张无字插画

使用内置 ImageGen 从文字生成无字底图，保留原始文件。中文、日期、手记、虚线与反白标题在后期 SVG 单独排入。下面只记录采用的版本。

### PS-13 A · 剪短以后

[成稿](../demo/posters/ps-13-a.jpg) · [底图](../assets/edition-04/ps-13-a.png)

四月十七日，风吹过耳边，橙色虚线在肩头打了个转。

```text
Create a single VERY GRAPHIC unlettered risograph print used as the illustration layer of a beautiful Chinese indie visual diary, aspect ratio 3:4 portrait, printed flat, scanned orthographic edge to edge. All ink is a single inky deep intense BLUE-BLACK (Prussian blue) on very pale blue-grey uncoated paper. No other colors, no frame, no drop shadow. Absolutely no text or letters, no page graphics yet.
A quietly euphoric candid close-up portrait of a stylish East Asian woman around 28 years old, the day she cut her hair short. A head and shoulders crop with a cinematic sweeping breeze in her very short 1960s bob, wispy uneven bangs, loose locks flicking out. Her face in three-quarter profile turns back over her shoulder to the RIGHT, head tilted up slightly, eyes softly shut in delight, little peaceful smile as the air touches her exposed ear, one tiny simple dot earring and a glimpse of a crisp white shirt collar. Striking beauty, soulful and human, contemporary Japanese alternative fashion magazine art direction. A single dramatic large windblown head, delicate flyaway strands stretching to the LEFT.
Composition is crucial. Her entire head is contained in a large roughly oval island of ink in the middle of the page, soft animated shape. Top of hair at about 18% of poster height, nose near 87% width and 46% height. The white shirt fades into the paper at about 81% down. Leave both the top 16% and bottom 17% as quiet bare paper to typeset a date and a handwritten note separately. No scenery, no box, no rectangle, no sash or border.
Render EVERYTHING as a fine analog photocopier DOT MATRIX photo translation. Deep dark hair masses made of a shimmering tiny, REGULAR, visibly PRINTED SCREEN of indigo square pixels and missing tiny highlights, hair strands break into micro-pixel steps. The eyelids, nose tip and lips, shadows on the cheek are areas of broken rhythmic ordered ink dots spaced by paper. Tonal transitions emerge ONLY by varying dot coverage. Slightly soft scanned edges but crisp, superb detail. Beautiful tactile printed object. Avoid drawing outlines, smooth photographs, comic or anime styling, cartoon, vector gradients, large pop-art dots, game sprites, a full body, collage, tape, typography, logos, watermark or mockup. Output artwork only.
```

### PS-13 B · 第一炉

[成稿](../demo/posters/ps-13-b.jpg) · [底图](../assets/edition-04/ps-13-b.png)

十一月九日。表盘和手记记下出炉时间，虚线沿着酥皮碎屑拐弯。

```text
Portrait, aspect ratio exactly 3:4. Produce a single clean high-end vintage risograph photomontage illustration for a baker's personal diary, a FLAT edge-to-edge scan on pale butter-cream, warm uncoated lightly fibrous paper. No letters, words, numbers, logos or decorations anywhere. One ink only: very rich deep reddish chestnut brown, like burnt sugar.
Top down, hero subject is ONE delectable, beautifully detailed croissant, its tip torn off and set close beside it to expose the exquisite lacy alveoli of the honeycomb crumb. Softly curved, plump classic French folded crescent with a crisp rolling arch of fine laminated crusts, some flaky chips, one point aimed up and right, freshly baked. It is an informal, imperfect moment. The pastry sits diagonally across the middle of the page from upper LEFT to lower RIGHT, hovering on clean blank paper, with the little broken end toward lower left. The airy spirals and crispy golden layers look real even in monochrome. Several scattered distinct curved crumbs leave a sparse lively trail across the lower middle. No other objects. Very restrained contact shadow in dots.
Dynamic asymmetrical composition, give the single pastry sculptural presence taking about 85 percent of the width, framed loosely between 22% and 75% of poster height. Leave plenty of completely untouched paper ABOVE and BELOW for separately added handwriting. No cut sheet, no page crease. Bold, playful, elegant Japanese editorial food print direction, not a kitchen still life.
Pure analog printed, intensely clear small offset halftone grid with bitmap print texture. Encode ALL of the high contrast photographic tones by precise visible tiny orderly dark brown dots, like a beautifully degraded vintage one-ink photo photocopy with ink bite. Use larger clusters of dense ink on the toasted areas, soft paper gaps on highlights. The shading must visibly resolve into a fine screen at close inspection. NOT an engraving, not pen-and-ink hatching, a watercolor, or a smooth photo. No plate, tabletop, cloth, bag, tools, hand, cup, other food, text, stickers, frame, stamp, grid layout, shadows of any other object, signature or graphic overlays. Flat artwork only.
```

### PS-14 A · 浮游

[成稿](../demo/posters/ps-14-a.jpg) · [底图](../assets/edition-04/ps-14-a.png)

蓝色墨层里，水母的伞缘和触须靠连续的细白点浮出来。

```text
Make an extraordinary ONE INK negative-space silkscreen poster print, aspect 3:4 portrait, full bleed. A single enormous translucent ethereal sea jelly (Chrysaora) floating weightlessly on an entire page flooded with one lively soft azure ultramarine BLUE ink. All light is exposed warm ivory paper where the blue ink drops out. The jellyfish is BRIGHT WHITE, delicately drawn as a white-on-blue REVERSE halftone. It must be physically a negative print: dense tiny white screen dots becoming solid paper white on the lit bell, blue grain shadowing the filigree gills. Strong silhouette, crisp tiny screen dots and detailed luminous undulating scallops on the underside.
Large majestic domed bell tilted up toward the upper RIGHT, centered at about x=62%, y=32% of page, about 64% of canvas width. The streaming, beautifully tangled, rippling lace-like oral arms and exquisitely thin stinging tentacles trail in a long sweeping S-curve DOWN toward the lower LEFT, tendrils running off the bottom and left edges. The sense is of a slow silent underwater dance. Leave the strip near upper LEFT (x 5-26%, y 6-42%) mostly uninterrupted rich blue for white type later, and some deeper quiet blue in lower right. Keep the entire top of the bell visible. No horizon, sea floor, waves, bubbles, no other fauna.
Fill the ENTIRE paper to all edges with an atmospheric pale to mid deep periwinkle-blue ink wash with darker blue tonal islands in the top left, softened irregular cloudy blooms of light and beautiful pronounced photocopier grain. A very tactile full colored ground; the paper is NOT white except the subject. Optical richness, negative silkscreen photo print, subtle scuffs of an old cyanotype. No electronic glow or smooth gradients. A contemporary experimental graphic print one can actually see the screen through, not a literal sea photo. Absolutely NO text, type, alphabet, marks, title, numbers, frame, mockup or illustration outline. Pure unlettered print surface only.
```

### PS-14 B · 去野

[成稿](../demo/posters/ps-14-b.jpg) · [底图](../assets/edition-04/ps-14-b.png)

玫瑰色墨层里，马鬃与蹄下的尘粒渐渐散开，横题顺着奔跑方向上扬。

```text
An unlettered poster background art plate. Precise vertical 3:4 ratio, a refined experimental ROSE NEGATIVE risograph print, on ivory uncoated slightly toothy paper. A beautiful anatomically correct white horse galloping towards the right, in clean true side profile, mane and tail billowing with the wind to the left, no rider or gear. A natural elegant racing pose, four clearly distinct legs, front legs stretched at different angles, one back leg grounded kicking up dust and the other back leg folded. It almost spans the full width, very large, head towards the right, nostrils inside the frame. Keep all four hooves and head within the page. Very graphic and poetic. Center horse at 61 percent of the page height. Leave the entire top third clear of horse for separate poster design.
CRUCIAL treatment: a soft, dusty PINK wash printed OVER THE ENTIRE PAGE from edge to edge, subtle cloudy areas of magnolia-white paper blooming through this pale pink ink especially near the bottom and upper right edge. Powdery, soft but NOT smooth or flat, with a deeper muted dried rose ink cloud behind the white horse and near the top of the page. Almost like a bleached vintage photographic NEGATIVE in dusty rose ink. Dramatic contrast in the horse itself. All of the horse is formed by thousands of little WHITE ROUND dots of exposed paper in a very distinct REGULAR halftone screen that expands in the brilliant white areas and disintegrates to fine pinholes in the shadows. The horse's mane and trailing dust dissolve into the misty background ink screen like a dream. Rich detail even in the whites. You must clearly see the tiny white dot screen at viewing distance. No dark outlines. Nothing else. No other objects or animals. Single muted pink ink, no orange or bright scarlet. Scanned print texture, soft edges on the paper grain underneath the sharp dot screen. No scenery or horizon. No gradient, watercolor, render, digital glossy art, text, type or logo, stamps, numbers, label or mockup. Just the striking flat printed image.
```

### PS-15 A · 半个秋天

[成稿](../demo/posters/ps-15-a.jpg) · [底图](../assets/edition-04/ps-15-a.png)

放大石榴剖面，让籽粒铺出画面，左下只留四个字。

```text
A stunning silent single-subject graphic design print, vertical 3:4 aspect, camera looks straight at flat paper. One exceptionally monumental close-up of a single HALF POMEGRANATE showing its labyrinth of ruby wet tightly packed faceted jewel seeds, split white pith and distinct little flaring crown of sepals. The uneven round cross section is tilted slightly up to reveal a little bit of rind. Rotated so its crown points toward about 1 o'clock. Exuberant dense arils in individual little chambers of bright paper, single ink ONLY vivid saturated carmine crimson. Glossy seeds each catch a little shard of white negative space. Exquisite, luscious and graphic. No detached seeds or additional elements.
Ultra bold oversized crop. The diameter of the cut fruit is about 108% of the canvas width, so that one side of its circle gently runs just off the right side. The bare top margin above its crown is at least 9% of total height. Its lowest edge is at about 86% of page height. Keep the bottom 12% quiet paper for a tiny caption to be added separately. Off-center, confident macro photograph translated entirely to REAL fine screen printing. A meditative iconic fruit, almost a planet floating alone, absolutely NO shadow. Entire background is flat, barely warm ivory paper with subtle tooth. No panel, no horizon.
One color RISOGRAPH / photo-screenprint: fascinating precise visible REGULAR halftone of tiny vermilion red microdots on a diagonally angled grid, soft ink gain at the darkest seeds, naked ivory light shining through gaps, contrast built by ink coverage only. Express every seed and the rind in this dot matrix, especially on dark areas. Premium 1970s experimental graphic print, clean edge-to-edge scan with slightly dusty paper, dazzling enlarged texture. No pen strokes or vector outlines. Not watercolor, not a real photo, not pixel art game, no red ink on the background. No text, no letters or numbers, no guide lines, stem, leaves, objects, decorative frames, labels, ornamentation, badges, watermark, mockup. Only the large fruit.
```

### PS-15 B · 夏天开到三档

[成稿](../demo/posters/ps-15-b.jpg) · [底图](../assets/edition-04/ps-15-b.png)

台扇保留整圈金属网罩，右侧六个字和三条档位线构成小签。

```text
A single iconic mechanical specimen plate by a virtuoso risograph printmaker. Aspect ratio 3:4, vertical. No text. On a clean faintly cool ivory sheet of uncoated print stock stands ONE beautiful vintage 1950s metal electric desk fan printed entirely in a single intense cobalt ultramarine BLUE ink. A quiet, monumental, almost head-on three quarter view, slight turn to the left and the fan head tilted up. Crisp complete enclosing circular cage of many delicate evenly spaced radial steel wires, small round absolutely blank center cap, FOUR broad rounded metal paddle blades, glossy chrome glints, rear motor, tilting neck, simple teardrop weighted pedestal with one beautiful switch on the base. A thin electrical cord takes ONE natural relaxed curve behind the base towards the right page edge. Ingenious combination of delicate linear wires and large dense inky blades in the large circle. Fan off, no motion effects.
Poster composition: enormous, complete isolated fan, the huge round cage fills nearly the entire 88 percent of the width. Calmly centered, top of cage about 7% down the sheet, base rests about 86% down. Leave a further 12 percent of the page clear for a future tiny caption. No surroundings or ground, just the small inky halftone contact shadow under the base fading to paper white. A meticulous vintage product photo translated to a high-contrast ordered micro-pixel ink screen, metallic and three-dimensional despite using only blue. Obsessive craftsman print, delightful grain. Tiny matrix of blue square halftone dots MUST be visible across every toned surface. Dark areas dense with pigment still showing airy light pinpoints, chromed areas reflected paper. Precision plus slightly rough offset ink edges.
Straight-on flat scanned graphic artwork only. No other colors, lines of text, brand name, glyphs, numbers, logo on hub, watermark, overlapping graphic decoration, pictograms, shadows in the background, scenes, objects, hand, no letterpress border, gradients, thin line drawing, 3D rendering or game sprites. No pinwheel or propeller airplane.
```
