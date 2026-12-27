# Jacky的海报设计工坊 · jk-poster-style

[浏览线上 Demo](https://www.aifarmnote.com/jk-poster-style/)　｜　[关于我](https://www.aifarmnote.com/jk-poster-style/about.html)　｜　[使用指南](references/guide.md)　｜　[GitHub](https://github.com/jackywjj/jk-poster-style)

从参考图学习可复用的海报构图，按风格编号制作新海报。[静态展厅](demo/index.html) 已收录 **31 种风格、62 张原创样张**。本地打开可查看原图并另存，通过网站访问可直接下载。样张中的品牌、活动、日期和日记是设计示例。

## 使用

项目根目录即 Skill 目录，入口为 [SKILL.md](SKILL.md)。在当前项目可让智能体读取入口文件。若需跨项目自动发现，可将整个项目目录链接到所用平台的技能目录，保持目录名为 `jk-poster-style`。查重、归档和维护展厅时应指向同一份源库。

在本项目说 **「海报工作流」**，默认[拆解参考并更新 Skill](references/workflow.md#学习与更新)。下次提供提示词、PDF 或图片即可继续。只做成品时按[用途和构成](references/workflow.md#制作海报)选版式。方法更新和候选研究不改公开展厅。

- 学习更新　`用 $jk-poster-style 跑海报工作流，吸收这批 PDF。列出写回的做法、可改进的旧风格和新构图候选。`
- 穿字入白　`用 $jk-poster-style 的 PS-16 把这张照片做成 3∶4 海报。保留原来的视角和主体比例，从画面取色。让主体穿过大字进入留白，右上角保留完整原图小窗。`
- 照片选型　`用 $jk-poster-style 看这张照片，先指出不可改动的细节，再从 PS-16 至 PS-31 选一个合适的构图。给出理由，保留原图，另做一张 3∶4 海报。`
- 局部放大　`用 $jk-poster-style 的 PS-19 把这张机械表照片做成「摆轮」海报。原位放大摆轮，镜外转成黑白，保留原有刻度，不重绘表盘。`
- 借影叙事　`用 $jk-poster-style 的 PS-23 做一张「成荫」海报。保留这株幼苗，让一棵大树的影子从茎与泥土相接的地方伸出去。允许改成俯视。`
- 撕纸藏题　`用 $jk-poster-style 的 PS-26 处理这张乐手照片。保留原照人物和乐器，只在头顶的墙面撕开斜口，露出「即兴」两个字。`
- 微缩造景　`用 $jk-poster-style 的 PS-28 处理这张咖啡照片。让一艘小艇从杯中划过，保留杯沿和杯柄，让两道涟漪从桨边散开。允许创意重绘。`
- 拼照成景　`用 $jk-poster-style 的 PS-31 把这张海边照片做成《看海》。只裁排原照，人物完整放在一张相纸上，远处的海平线能穿过相邻几张相纸。`
- 制作单张　`用 $jk-poster-style 的 PS-04 做一张 1080 × 1440 诗会海报，主题「雨」，9 月 18 日晚七点，松林书屋。导出 JPG 和可改文字的源稿。`
- 制作系列　`用 $jk-poster-style 的 PS-10 做两张 3∶4 器物图录，一张展示六件茶具，一张放大其中的茶壶，题栏和日期位置不变。`
- 随形题注　`用 $jk-poster-style 的 PS-11 做一张 3∶4 的《听潮》海报。放大一枚海螺，顺着螺壳外沿留白排题，标出螺塔和壳口，保留可编辑文字。`
- 文字构形　`用 $jk-poster-style 的 PS-12 做一张《潮汐》，用「来」和「回」沿弧线排成浪头。远看能认出浪花，近看能读字。交付 PNG 和可编辑底稿。`
- 正式扩库　`用 $jk-poster-style 学习这组海报。先查重，注明拼图和单图的关系。为新方法做两张不同版式的示例，正式归档，更新指南和展厅。`
- 学习网络图　`用 $jk-poster-style 学习我给的展览官网中的主海报，记录公开出处。与库中最近的风格对比，优先复用已有编号。`
- 候选预览　`用 Google 搜索音乐海报，选出和现有库不同的方向，每种做两张，先给我看，不入库。`
- 双码海报　`为这张海报的右下角预留双码位置，左边贴报名码，右边贴地图码，保留底稿并核验成品。`

## 照片转海报

按[八步流程](references/photo-posters.md)观察原照，用[十六种摄影构图](references/photo-posters.md#摄影构图怎么选)判断该保留哪些实拍细节，哪些部分可以重绘、拆开或重新裁排，按[十段式提示词](references/workflow.md#十段式提示词)写清保护项与验收条件。原图小窗按需加入，使用 [Node.js 工具](scripts/embed_original.cjs)从原始照片等比缩放，另存新 PNG。先排字，再嵌原照，二维码最后贴。运行环境、保护区和选位见[原图小窗](references/guide.md#原图小窗)。

```bash
node scripts/embed_original.cjs poster.png photo.jpg -o poster-proof.png --corner tr --width 16
```

## 给海报贴二维码

所有风格都支持无码、单码和双码。模型只做无二维码底稿，定稿后由 [Python 脚本](scripts/embed_qr.py) 离线贴入现成方形码图。下例中第二张码图可省略。原码和底稿会保留，输出为新 PNG。

```bash
python3 scripts/embed_qr.py poster.png signup.png map.png -o poster-final.png --verify
```

贴图需要 Pillow，`--verify` 还需要 OpenCV 与 NumPy。维护机可用 `/opt/homebrew/Caskroom/miniconda/base/bin/python3` 执行带核验的命令。详见[码图格式、布局和扫码验收](references/guide.md#二维码后期嵌入)。

## 第一辑 · 留白

| 风格 | 选用时机 | 原创样张 |
| --- | --- | --- |
| PS-01 朱砂虚影 | 有茶山、器物等可辨轮廓 | [春山初醒](demo/posters/ps-01-a.jpg) · [炉火正红](demo/posters/ps-01-b.jpg) |
| PS-02 纸上片场 | 用单幅或连续影像讲故事 | [末班渡轮](demo/posters/ps-02-a.jpg) · [风经过的三秒](demo/posters/ps-02-b.jpg) |
| PS-03 角落叠字 | 短标题、音乐与市集 | [慢慢开花](demo/posters/ps-03-a.jpg) · [午夜蓝调](demo/posters/ps-03-b.jpg) |
| PS-04 单字留白 | 以一个汉字传达主题 | [间](demo/posters/ps-04-a.jpg) · [岸](demo/posters/ps-04-b.jpg) |
| PS-05 素白压纹 | 强调纸材、光影或空间 | [叶](demo/posters/ps-05-a.jpg) · [听见潮汐](demo/posters/ps-05-b.jpg) |

[制图与维护指南](references/guide.md) ｜ [逐图拆解](references/study-001.md) ｜ [查重归档](references/archive.md) ｜ [可编辑底稿](assets/edition-01.html)

## 第二辑 · 场景、动势与陈列

| 风格 | 选用时机 | 原创样张 |
| --- | --- | --- |
| PS-06 巨景微人 | 用一个小动作衬出景物的尺度 | [听雪](demo/posters/ps-06-a.jpg) · [远灯](demo/posters/ps-06-b.jpg) |
| PS-07 展陈分区 | 主展品、日期和参观细则都要醒目 | [沿河](demo/posters/ps-07-a.jpg) · [灯具百年](demo/posters/ps-07-b.jpg) |
| PS-08 动势压字 | 运动或表演中，人物与标题前后穿插 | [沿江接力](demo/posters/ps-08-a.jpg) · [起跳](demo/posters/ps-08-b.jpg) |
| PS-09 天幕题名 | 让天空承载片名，人物动作交代故事 | [放学后](demo/posters/ps-09-a.jpg) · [岸线](demo/posters/ps-09-b.jpg) |
| PS-10 器物图录 | 固定题栏，在同系列内切换多件和单件 | [桌上的木工](demo/posters/ps-10-a.jpg) · [一把椅子](demo/posters/ps-10-b.jpg) |

[第二辑底稿](assets/edition-02.html) 中，PS-07 和 PS-10 可直接编辑文字，其余三种为整图。复做见[素材与生成提示词](references/materials-002.md)。

## 第三辑 · 随形题注

| 风格 | 选用时机 | 原创样张 |
| --- | --- | --- |
| PS-11 随形题注 | 主物的轮廓决定短标题的位置，局部细节值得标注 | [借风](demo/posters/ps-11-a.jpg) · [回声](demo/posters/ps-11-b.jpg) |

《借风》的竖题沿扇骨展开，《回声》的横题顺着号口上扬。两张都能在[第三辑底稿](assets/edition-03.html)中调整标题、短注与引线。见[制作指南](references/guide.md#第三辑--随形题注)和[素材与生成提示词](references/materials-003.md)。

## 第四辑 · 像素海报

| 风格 | 选用时机 | 原创样张 |
| --- | --- | --- |
| PS-12 文字构形 | 想让观众先看见轮廓，再读出组成它的字 | [化蝶](demo/posters/ps-12-a.jpg) · [单曲循环](demo/posters/ps-12-b.jpg) |
| PS-13 点阵日记 | 用一张近景、时间和一句手记记录具体瞬间 | [剪短以后](demo/posters/ps-13-a.jpg) · [第一炉](demo/posters/ps-13-b.jpg) |
| PS-14 浅染反白 | 在满版墨色里用纸白表现主体的明暗 | [浮游](demo/posters/ps-14-a.jpg) · [去野](demo/posters/ps-14-b.jpg) |
| PS-15 单物小签 | 一件物品占满画面，只配一句靠近边角的小字 | [半个秋天](demo/posters/ps-15-a.jpg) · [夏天开到三档](demo/posters/ps-15-b.jpg) |

[第四辑底稿](assets/edition-04.html) 可离线打开。两张文字构形由[排字脚本](scripts/typeset-04.cjs)逐字排成，其余六张保留无字底图和可编辑的文字层。见[选型与校稿](references/guide.md#第四辑--像素海报)和[素材与复做说明](references/materials-004.md)。

## 第五辑 · 穿字入白

| 风格 | 选用时机 | 原创样张 |
| --- | --- | --- |
| PS-16 穿字入白 | 主体从下方场景穿过大字，越过字顶伸入留白 | [BLOOM](demo/posters/ps-16-a.jpg) · [TIME](demo/posters/ps-16-b.jpg) |

《BLOOM》让花瓣遮住第一个 O 的部分弧线，《TIME》让塔尖从 I 与 M 之间升起。两张都能在[第五辑底稿](assets/edition-05.html)中调整短诗和小窗，《BLOOM》还可重排大字与花瓣的交点。见[选型与校稿](references/guide.md#第五辑--穿字入白)和[摄影来源与复做](references/materials-005.md)。

## 第六辑 · 照片转海报

| 风格 | 选用时机 | 原创样张 |
| --- | --- | --- |
| PS-17 字中藏景 | 一张连续的照片要从大字笔画里显现 | [潮线](demo/posters/ps-17-a.jpg) · [夜行](demo/posters/ps-17-b.jpg) |
| PS-18 越框留影 | 主体有清晰轮廓和连接点，可以越过画框 | [出水](demo/posters/ps-18-a.jpg) · [升空](demo/posters/ps-18-b.jpg) |
| PS-19 局部放大 | 想从全貌看清一处决定主题的细节 | [夜巡](demo/posters/ps-19-a.jpg) · [月末](demo/posters/ps-19-b.jpg) |
| PS-20 透视落字 | 路面、泳道或墙面有明确的纵深方向 | [漫游](demo/posters/ps-20-a.jpg) · [潜泳](demo/posters/ps-20-b.jpg) |
| PS-21 时光切片 | 同一景物在不同光线下仍有连续的轮廓 | [破晓](demo/posters/ps-21-a.jpg) · [入夜](demo/posters/ps-21-b.jpg) |

[第六辑底稿](assets/edition-06.html) 可离线改字、换图。PS-17 的大字由 SVG 轮廓构成。PS-17、PS-19、PS-20 直接排用摄影素材，PS-18 依据原照重绘，PS-21 由单张照片模拟光线变化。见[构图选择](references/guide.md#第六辑--照片转海报)和[摄影来源与复做](references/materials-006.md)。

## 第七辑 · 摄影创意

| 风格 | 选用时机 | 原创样张 |
| --- | --- | --- |
| PS-22 轮廓双曝 | 主体轮廓里能放入一个与它有关的场景 | [原野](demo/posters/ps-22-a.jpg) · [弦外](demo/posters/ps-22-b.jpg) |
| PS-23 借影叙事 | 想用另一种形象的影子表现愿望或成长 | [远行](demo/posters/ps-23-a.jpg) · [成荫](demo/posters/ps-23-b.jpg) |
| PS-24 半图半绘 | 一件物体从摄影过渡到手绘或结构图 | [翅脉](demo/posters/ps-24-a.jpg) · [车身手稿](demo/posters/ps-24-b.jpg) |
| PS-25 动作叠印 | 用位移或旋转呈现连续的动作 | [腾空](demo/posters/ps-25-a.jpg) · [振羽](demo/posters/ps-25-b.jpg) |
| PS-26 撕纸藏题 | 保留真实照片，让题名从纸张裂口里露出 | [冰隙](demo/posters/ps-26-a.jpg) · [即兴](demo/posters/ps-26-b.jpg) |

[第七辑底稿](assets/edition-07.html) 将文字和画面分开。PS-22 至 PS-25 的八张样张参考原照用 AI 重绘，河谷、剧场、投影和动作轨迹是创意演绎。PS-26 直接用原照裁排，裂口与标题可独立调整。见[选型与校稿](references/guide.md#第七辑--摄影创意)和[摄影来源与复做](references/materials-007.md)。

## 第八辑 · 摄影重构

| 风格 | 选用时机 | 原创样张 |
| --- | --- | --- |
| PS-27 异物同构 | 圆心、边线或曲面能被两件东西共用 | [酸调](demo/posters/ps-27-a.jpg) · [海底有雨](demo/posters/ps-27-b.jpg) |
| PS-28 微缩造景 | 日常物件可当作水面、道路或工地 | [晨渡](demo/posters/ps-28-a.jpg) · [休止一拍](demo/posters/ps-28-b.jpg) |
| PS-29 悬浮拆解 | 从一件成品能顺着装配方向读出层次 | [层层有味](demo/posters/ps-29-a.jpg) · [光路](demo/posters/ps-29-b.jpg) |
| PS-30 实物成字 | 毛线、泡沫等材料能直接构成短词的笔画 | [绕个圈](demo/posters/ps-30-a.jpg) · [潮汐来信](demo/posters/ps-30-b.jpg) |
| PS-31 拼照成景 | 同一张照片有一条能横跨多张相纸的线 | [望岛](demo/posters/ps-31-a.jpg) · [兜风](demo/posters/ps-31-b.jpg) |

[第八辑底稿](assets/edition-08.html) 保留可编辑题字。PS-27 至 PS-30 的八张样张参考原照用 AI 重绘，汉堡配料和镜头结构为创意示意。《绕个圈》的 loop 和《潮汐来信》的 SEA 由画面里的材料构成。PS-31 用同一张照片裁排出一幅场景，每张相纸的位置与角度都能调整。见[构图与校稿](references/guide.md#第八辑--摄影重构)和[摄影来源与复做](references/materials-008.md)。

## 学习记录

[007 · 从照片到新形状](references/study-007.md)　把两件东西接成一个形象、把物件变成微缩场景、按结构拆开、用材料写字或分块拼回原景，收录为 PS-27 至 PS-31。[批次 2026-12-27-06](archive/2026-12-27-06/manifest.json) 记录十张原照与十张确认稿。

[006 · 五种摄影创意](references/study-006.md)　用两种题材分别验证轮廓内的第二景、影子的含义、图绘接缝、动作轨迹和裂口内的题名，收录为 PS-22 至 PS-26。[批次 2026-12-27-05](archive/2026-12-27-05/manifest.json) 记录十张原照和十张确认稿。

[005 · 五种摄影构图](references/study-005.md)　用海岸与街景、鲸与航天飞机、眼睛与表盘、公路与泳池、山与桥验证 PS-17 至 PS-21。[批次 2026-12-27-04](archive/2026-12-27-04/manifest.json) 记录十张原照与十张确认稿的对应关系。

[004 · 从提示词到照片海报](references/study-004.md)　吸收图文冲突处理、取色与分层校稿。通过向日葵和钟楼两种题材验证「穿字入白」，独立收录为 PS-16。[批次 2026-12-27-03](archive/2026-12-27-03/manifest.json) 记录两张摄影原照与两张确认稿的指纹和归类。

[003 续 · 四种像素海报](references/study-003.md#第四辑入库记录)　根据同一项目的文字说明，分别做了两张不同主题的中文海报，确认后收录为 PS-12 至 PS-15。[批次 2026-12-27-02](archive/2026-12-27-02/manifest.json) 记录本项目八张原创确认稿的指纹和归类。

[003 · 从三张点阵海报学习图文关系](references/study-003.md)　经《借风》《回声》两种画法与题位对照验证，随形题注独立收录为 PS-11。[批次 2026-12-27-01](archive/2026-12-27-01/manifest.json) 记录三张参考图的指纹和出处。

[002 · 五组海报与 50 张单幅](references/study-002.md)　经两张不同主题样稿逐组验证并确认，五种构图收录为 PS-06 至 PS-10。[批次 2026-12-26-01](archive/2026-12-26-01/manifest.json) 记录 28 张主要参考与 3 张总览的指纹和出处。

## 扩充风格库

把附件或可保存的网络图片放到本地，用 Python 3.9+ 和 Pillow 9.1+ 运行 `python3 scripts/archive.py check 图片路径…`。人工复核近似项，区分同图、旧风格新变体和新风格，按[清单格式](references/archive.md)执行 `add`。智能体负责读图、判断风格、制图和联动更新说明与展厅，归档脚本只负责指纹比对和存档。

每批保留来源及图像指纹。Git 忽略 `archive/*/originals/`，仅复制 Git 文件时可查重，无法随库调阅本地原图。完整迁移需另外保留私有归档。公开展厅只需 `demo/`。查看展厅无需 Python、Node 或服务器。

## 自动发布与验证

每次通过本项目的 Skill 新增风格或公开变体，更新 `demo/` 并通过本地验收后，智能体依次执行本地检查、远端预演、同步和线上验证，返回[线上展厅](https://www.aifarmnote.com/jk-poster-style/)链接。一批多个风格只发布一次。纯查重、私稿、没有修改展厅或指定「仅本地」时不发布。手动编辑文件不会触发后台上传。

维护机使用工作区的 `../tools/sync-demo.sh jk-poster-style`，依赖本地 SSH 私钥、已核对的主机指纹、rsync、Python 3 和 curl。先用 `--check` 检查本地，再用 `--dry-run` 连接远端预演。正式同步增量上传本项目展厅和脚本生成的工作区公共首页，保留服务器独有文件。同步后复查文件差异，并通过 HTTPS 逐一核对首页、关于页、样张及其余静态文件。具体步骤见[发布验收](references/guide.md#发布验收)。
