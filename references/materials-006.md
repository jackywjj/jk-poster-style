# 第六辑 · 摄影来源与复做

[制图指南](guide.md#第六辑--照片转海报) · [摄影选型](photo-posters.md#六种摄影构图怎么选) · [逐图拆解](study-005.md) · [排字底稿](../assets/edition-06.html) · [批次清单](../archive/2026-12-27-04/manifest.json)

每张成稿 1086 × 1448 px。下列尺寸指实际采用的摄影文件，宽 1920 px 的四张为来源页的全幅等比例缩小版。署名与[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)或公有领域标注见各来源页。表盘上的标识来自原照。

## PS-17 字中藏景

- A [《潮线》](../demo/posters/ps-17-a.jpg) · [画面层](../assets/edition-06/ps-17-a.png) · [Pedro Gabriel Miziara 的布济乌斯海滩](https://commons.wikimedia.org/wiki/File:Top_view_of_waves_on_a_beach_%28Unsplash%29.jpg)，2992 × 3992，CC0 1.0。
- B [《夜行》](../demo/posters/ps-17-b.jpg) · [画面层](../assets/edition-06/ps-17-b.png) · [Andre Benz 的东京夜路](https://commons.wikimedia.org/wiki/File:The_Walk._%28Unsplash%29.jpg)，1920 × 1280，CC0 1.0。

两张都先对整张照片取景，再用 SVG 的 `clipPath` 一次裁出所有笔画。工作图层只保留排版所需的取景和色调。换图时修改 `image` 的 `href`，保持比例，整体调整位置。海岸让白浪跨过 W 和 A，街景把行人落在 KYO 上沿。

标题 WAVE 和 TOKYO 是专门画的路径。换词要把整组新字轮廓放进 `wave-type` 或 `tokyo-type`，字腔用 `clip-rule="evenodd"`。同步改 `aria-label`、小标题和署名。不要给每个字重复放一张全图。

## PS-18 越框留影

- A [《出水》](../demo/posters/ps-18-a.jpg) · [画面层](../assets/edition-06/ps-18-a.png) · [Robert Schwemmer / NOAA 的跃出海面的座头鲸](https://commons.wikimedia.org/wiki/File:Humpback_whale_breaching.PNG)，1560 × 966，公有领域 · NOAA。
- B [《升空》](../demo/posters/ps-18-b.jpg) · [画面层](../assets/edition-06/ps-18-b.png) · [NASA 的亚特兰蒂斯号发射](https://commons.wikimedia.org/wiki/File:Launch_of_Space_Shuttle_Atlantis.jpg)，3000 × 2207，美国公有领域 · NASA。

两张均以照片为参考做无字重绘，再在 HTML 中排标题。鲸沿左上方越过圆弧，机身和尾焰沿中轴越过方框上边。圆窗、矩形、主体和背景都在画面层中。换边框或位置时重新准备这一层。

需保留原始像素时，把同一取景复制两层。下层按几何框裁出场景，上层只放开主体越界的轮廓，保留水花或尾焰与框内的交点。移动边框或整体取景，不单独移动上层。检查完连接点再排题。

## PS-19 局部放大

- A [《夜巡》](../demo/posters/ps-19-a.jpg) · [画面层](../assets/edition-06/ps-19-a.png) · [Dominic Paulo 的枝头的大角鸮](https://commons.wikimedia.org/wiki/File:Great_Horned_Owl_%2831450031736%29.jpg)，3000 × 4000，CC0 1.0。
- B [《月末》](../demo/posters/ps-19-b.jpg) · [画面层](../assets/edition-06/ps-19-b.png) · [Maxim75 的腕表的日期窗](https://commons.wikimedia.org/wiki/File:Hand_watch_clock_face.jpg)，1920 × 1080，CC0 1.0。

底稿中的 `.base` 和 `.zoom img` 使用同一张局部取景。更换两处 `src`，用 `--x`、`--y`、`--w` 排好照片，再在画布坐标系中指定圆心 `--cx`、`--cy` 和半径 `--r`。缩放原点由圆心扣除图层偏移得到。

| 底稿 | 镜心 x, y | 半径 | 镜内相对倍率 |
| --- | --- | --- | --- |
| `#ps-19-a` | 404, 534 | 222 px | 2.85 |
| `#ps-19-b` | 741, 1115 | 245 px | 2.30 |

调整 `--zoom` 后更新上方的倍率文字。镜圈和刻度为独立的 SVG 组，移动时同步更新 `translate`。变更半径时等比缩放刻度组。先把倍率调到 1 检查位置，再放大核对虹膜或日期。两张都保留真实细节，换成低清图时降低倍率。

## PS-20 透视落字

- A [《漫游》](../demo/posters/ps-20-a.jpg) · [画面层](../assets/edition-06/ps-20-a.png) · [Luca Bravo 的内华达红岩公路](https://commons.wikimedia.org/wiki/File:Road_through_the_red_desert_%28Unsplash%29.jpg)，1920 × 1187，CC0 1.0。
- B [《潜泳》](../demo/posters/ps-20-b.jpg) · [画面层](../assets/edition-06/ps-20-b.png) · [Artem Verbo 的齐水面拍摄的泳池](https://commons.wikimedia.org/wiki/File:Swimming_laps_%28Unsplash_rAyIvNqlwCY%29.jpg)，3840 × 2160，CC0 1.0。

背景已经裁到实际画幅。换图后，先画远、近两条与透视相符的边，再让 `.paint` 里的 1000 × 650 字面落入四角。可直接替换 `text`，按字数和字形重新调字距。道路的黄字采用滤色混合，露出地面颗粒。泳池用 `#lagoon` 让远端在亮水中保持深色。

| 底稿 | 远边左端 (x, y) | 远边宽度 w | 近边左端 (X, Y) | 近边宽度 W |
| --- | --- | --- | --- | --- |
| `#ps-20-a` | (188, 785) | 344 | (245, 1345) | 795 |
| `#ps-20-b` | (351, 974) | 388 | (42, 1389) | 1002 |

本例两条边都水平。用画布像素填入以下公式，所得字符串写入 `.paint` 的 `transform`，原点保持左上角。四角若不满足水平边条件，在设计软件中按实景四角做透视变换。

```js
function plane(x, y, w, X, Y, W) {
  const r = w / W
  const values = [w / 1000, 0, 0, 0, (r * X - x) / 650, (r * Y - y) / 650,
    0, (r - 1) / 650, 0, 0, 1, 0, x, y, 0, 1]
  return 'matrix3d(' + values.join(',') + ')'
}
```

## PS-21 时光切片

- A [《破晓》](../demo/posters/ps-21-a.jpg) · [画面层](../assets/edition-06/ps-21-a.png) · [Hghask Ekorb 的云海中的富士山](https://commons.wikimedia.org/wiki/File:Mount_Fuji%2C_Japan_%28Unsplash%29.jpg)，5472 × 3648，CC0 1.0。
- B [《入夜》](../demo/posters/ps-21-b.jpg) · [画面层](../assets/edition-06/ps-21-b.png) · [Denys Nevozhai 的桥下仰拍的金门大桥](https://commons.wikimedia.org/wiki/File:Golden_gate_bridge_sunset_%28Unsplash%29.jpg)，1920 × 1280，CC0 1.0。

两张都从单张摄影模拟时段，云、车辆和建筑细节可能随重绘变化。《破晓》七道竖切分别放一个字母，按天空亮度切换字色。《入夜》五道斜切与桥面交叉，题组用 `skewX(-15.4)` 对齐切线。切片已在画面层内，换片数或时段时先换图，再定字数、位置和色彩。

有实拍序列时按桥塔、地平线或山脊配准各张照片，再让互不重叠的蒙版依次显露对应时段。核对移动物体是否在相邻片中重复出现。没有多时段原片时要写明模拟光影，不虚构拍摄时刻。

## 修改与导出

复制相邻的 HTML 和素材目录到新的工作目录，保留相对路径。每张作品用独立的 `article`，可按 ID 定位。用本地 Node、Playwright 和 Chrome 运行[渲染脚本](../scripts/render.cjs)，也可在浏览器中直接预览。版式使用 Helvetica Neue、PingFang SC、Songti SC、Bodoni 72、Impact、Baskerville 和 Menlo。换系统后复查字宽和基线。

```bash
mkdir -p output/rework-06
cp assets/edition-06.html output/rework-06/
cp -R assets/edition-06 output/rework-06/
# 修改副本后再导出
node scripts/render.cjs output/rework-06/edition-06.html output/rework-06/posters
```

展厅采用已确认 PNG 的等尺寸 JPEG 转码，质量 96、4∶4∶4 采样。底稿供复做和改版，画面层裁切后再采样可能有像素差异。六张直接排版的作品无需重新生成摄影素材。另四张保留无字重绘图，直接改字即可。

## 四张画面层的生成记录

分别以对应摄影素材作为单张参考。原提示词描述的是无字画面，标题、说明和小字都在排版时加入。复用时按新照片重写主体、锚点、颜色和保留范围，重新生成会有差异。

### 《出水》

```text
Make a single meticulously art-directed PHOTOGRAPHIC cut-paper poster plate, using this exact ocean photograph as source. Exact vertical 3:4 composition, flat scan from edge to edge. No words or letters, no title, no numbers, no logo, no lines, no small decorations, no text of any kind. This is the image layer. Swiss/Japanese art book graphic design, a daring clean silhouette breaking out of ONE perfect circle. An edge-to-edge field of warm ivory uncoated paper with exquisitely subtle fibres. Giant perfectly round flat photographic disc located slightly right of center (center at 57% width, 45% height, diameter 76% of page width). The lower 55 percent of this disc contains the real choppy dark ocean from this source, rich deep ultramarine, cobalt and white flecks. Its upper 45 percent, the sky, is a single striking, flat saturated persimmon-orange ink contrasting the deep blue sea. Only the circle contains the ocean and orange sky. The hero is this same single, lifelike gray black and white humpback whale. Keep its real sloping, almost horizontal head-pointing-LEFT pose, both trailing flippers, white jaw and markings, no tail visible. Enlarge that whole scene so the back end plunges into the water near the disc's lower center in a bright splash, while the whale's HEAD and upper third of body project dramatically far OUT of the circle's upper LEFT edge, over the naked cream paper toward x=6%, y=25%. A few natural flecks of spray travel with it. Critical that the whale BREAKS OUT OF THE CIRCLE VISIBLY to the left, like a photo cutout integrated seamlessly with the ocean filling the circle. Show the full snout inside the page. No outline, no sticker edge, no shadow. Never draw a whole new animal or make it look as if it levitates. Photographic grain and delicate vintage offset print texture, deep blacks and clear, glinting detail, masterful rather than painterly. Leave bottom 23% of the poster completely empty ivory paper and any area outside the circle and whale as featureless ivory paper for a designer to typeset later. No secondary shapes.
```

### 《升空》

```text
Using the provided NASA photograph, make a refined bold 1960s Swiss graphic-design photographic poster PLATE, vertical 3:4 aspect. Full bleed flat print to all edges, absolutely NO title, NO text, NO typography, no stamps, no additional graphics, no mockup. Entire background of brilliant flat saturated vermilion RED ink on fine vintage paper with extremely subtle print grain. In the middle sits a SINGLE borderless rectangular photographic window with square corners tightly cropped from this very photograph: x=9% to x=91%, y=38% to y=81% of poster. Show this original rocket launch pad, cobalt blue sky above the low white smoke, vivid flame, dark trees and water with vertical reflection at the bottom edge of the rectangle. CRITICAL: the one space shuttle Atlantis itself together with the top of its fire plume cuts through and EXTENDS FAR ABOVE the straight top edge of the photo, reaching y=6% where the complete nose sits, silhouetted against the red paper. One continuous intact vehicle on its original axis, same zoom for cutout and photo, flame absolutely continuous from vehicle into the white clouds in the centre of the rectangular photograph below. Frame tightly enough that the original beautiful white shuttle and rust tank are large and clearly recognizable, absolutely vertical centered front view from the reference, against all that red, keep exactly the real configuration and proportions, rocket about one-quarter total poster height above the rectangle. Bold and simple, almost geometric. The red is perfectly uninterrupted everywhere outside the photographic rectangle except the single shuttle and plume directly above it. No blue sky or smoke outside the rectangle other than the upward flame and vehicle. Keep the bottom 18% of the poster clean blank red to receive typography later. Strong deep contrast, not vector, finely detailed photographic material, precise edge, this should be an image one could make with scissors and that NASA photograph. No paper border or margins of another color, no shadow, no outline, no other object.
```

### 《破晓》

```text
A photographic time-slice artwork using this exact aerial photo of Mount Fuji poking through a sea of clouds as the fixed source. A seamless fixed viewpoint across time. Vertical 3:4, FULL BLEED image edge to edge. Do not add ANY words, letters, numbers, logo, borders or labels. ONE continuous scene, with exactly ONE conical summit, showing time advancing from velvet blue night through sunrise into full morning sunlight. Reframe tightly so Fuji's single broad dark cone and thin rays of snow fill most of the lower half of the portrait, its summit at x=52%, y=57%, the near clouds and clouds wrapping the base extending to the bottom of the print, dramatic soft sea of clouds and distant horizon high in the image as in the source, more open sky in top quarter. The magic: divide the ONE unified landscape into SEVEN equally broad vertical strips edge to edge with no gap or printed line, simply abrupt changes of time at the cut. Each strip contains ONLY its allotted seventh of the landscape. Keep the horizon level, clouds and mountain perfectly registered across the strips. All 7 strips are different exposures at different hours in utterly distinct colors from left to right: the left edge is starry midnight inky Prussian blue with subtle silver starlight, next deep ultramarine blue hour, then rich violet right before dawn, then luminous warm rose and apricot at sunrise in the middle like this source photo, then incandescent amber sunlight raking the cloud-tops, then soft honey morning and far right is bright, clear powder blue with luminous ivory white clouds. Visible different light on the snow and clouds, precise hard vertical cuts, no gradient between adjacent strips. Each strip shows just a piece of the ONE big mountain. High-altitude aerial photographic realism with breathtaking contrast and tactile, natural billowing fog, an impeccable oversized fine art photographic exhibition print. No repeated mountain, no duplicate miniature landscapes, no columns of separate photos. No people, no plane, no graphic overprint, no title anywhere.
```

### 《入夜》

```text
Transform the provided photograph into an exceptionally beautiful architectural time-slice fine-art photographic print in portrait ratio 3:4, FULL BLEED. Absolutely no text of any kind, no letters, words, diagrams, overlays or decorative lines. EXACTLY this iconic low point of view from under Golden Gate Bridge: orange-red steel truss descends from top left across the picture toward the single visible red tower on right, stone support near center and brick Fort Point with narrow windows below deck, rocks on left, two foreground cars parked and tiny people in the same positions as the photograph. Preserve its instantly recognizable truss work, narrow suspension cables, diagonal deck, perspective, structural proportions. Extend open sky at top and street foreground below to create a portrait art print, no panoramic composition. The dramatic diagonal bridge must occupy the heart of the composition, with late sun bursting through left under the truss and ONE visible bridge tower in frame, exactly as shown. Show time passing in ONE frozen view, divided into FIVE large PARALLEL oblique time zones like clean photographic cuts, no gaps. The four straight dividing edges are tilted 20 degrees off vertical, like / / / / , they cut across the bridge perpendicularly. One scene only, perfectly registered with the deck, tower, foreground objects and every structural beam continuous across the boundaries. Left strip clear pale blue late afternoon, second strip brilliant orange sunburst through the structure with honey-colored shadows, central strip saturated coral vermilion sunset, next band deep royal blue twilight, right strip deep midnight navy with twinkling small lights on the bridge, illuminating the tower and street lights below. Each strip shows its own quality of light including cast shadows on the brick building and reflections on the road. A distinct instant change in light at every cut, NO GRADIENT. Cinematic, photographic, luminous detail on oxidized steel and pavement. Powerful russet orange and warm ambient light meeting deep night blue. Preserve spaces for type to be added later at top sky and lower edge. There must not be multiple views or duplicated elements, only fragments with different lights of one full portrait photograph with a single horizon. No typography, no border. No visible shape other than photographic cut between time zones.
```
