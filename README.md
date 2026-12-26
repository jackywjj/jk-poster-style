# 杰克的海报风格库 · jk-poster-style

[浏览线上 Demo](https://www.aifarmnote.com/jk-poster-style/)　｜　[关于我](https://www.aifarmnote.com/jk-poster-style/about.html)　｜　[使用指南](references/guide.md)　｜　[GitHub](https://github.com/jackywjj/jk-poster-style)

从参考图学习可复用的海报构图，按风格编号制作新海报。[静态展厅](demo/index.html) 已收录 **10 种风格、20 张原创样张**。本地打开可查看原图并另存，通过网站访问可直接下载。样张中的品牌、活动和日期是设计示例。

## 使用

项目根目录即 Skill 目录，入口为 [SKILL.md](SKILL.md)。在当前项目可让智能体读取入口文件。若需跨项目自动发现，可将整个项目目录链接到所用平台的技能目录，保持目录名为 `jk-poster-style`。查重、归档和维护展厅时应指向同一份源库。

在本项目说 **「海报工作流」**，默认[拆解参考并更新 Skill](references/workflow.md#学习与更新)。下次提供 PDF 或图片即可继续。只做成品时按[用途和构成](references/workflow.md#制作海报)选版式。方法更新和候选研究不改公开展厅。

- 学习更新　`用 $jk-poster-style 跑海报工作流，吸收这批 PDF。列出写回的做法、可改进的旧风格和新构图候选。`
- 制作单张　`用 $jk-poster-style 的 PS-04 做一张 1080 × 1440 诗会海报，主题「雨」，9 月 18 日晚七点，松林书屋。导出 JPG 和可改文字的源稿。`
- 制作系列　`用 $jk-poster-style 的 PS-10 做两张 3∶4 器物图录，一张展示六件茶具，一张放大其中的茶壶，题栏和日期位置不变。`
- 正式扩库　`用 $jk-poster-style 学习这组海报。先查重，注明拼图和单图的关系。为新方法做两张不同版式的示例，正式归档，更新指南和展厅。`
- 学习网络图　`用 $jk-poster-style 学习我给的展览官网中的主海报，记录公开出处。与库中最近的风格对比，优先复用已有编号。`
- 候选预览　`用 Google 搜索音乐海报，选出和现有库不同的方向，每种做两张，先给我看，不入库。`
- 双码海报　`为这张海报的右下角预留双码位置，左边贴报名码，右边贴地图码，保留底稿并核验成品。`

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

## 学习记录

[002 · 五组海报与 50 张单幅](references/study-002.md)　经两张不同主题样稿逐组验证并确认，五种构图收录为 PS-06 至 PS-10。[批次 2026-12-26-01](archive/2026-12-26-01/manifest.json) 记录 28 张主要参考与 3 张总览的指纹和出处。

## 扩充风格库

把附件或可保存的网络图片放到本地，用 Python 3.9+ 和 Pillow 9.1+ 运行 `python3 scripts/archive.py check 图片路径…`。人工复核近似项，区分同图、旧风格新变体和新风格，按[清单格式](references/archive.md)执行 `add`。智能体负责读图、判断风格、制图和联动更新说明与展厅，归档脚本只负责指纹比对和存档。

每批保留来源及图像指纹。Git 忽略 `archive/*/originals/`，仅复制 Git 文件时可查重，无法随库调阅本地原图。完整迁移需另外保留私有归档。公开展厅只需 `demo/`。查看展厅无需 Python、Node 或服务器。

## 自动发布与验证

每次通过本项目的 Skill 新增风格或公开变体，更新 `demo/` 并通过本地验收后，智能体自动预演、同步、验证并返回[线上展厅](https://www.aifarmnote.com/jk-poster-style/)链接。一批多个风格只发布一次。纯查重、私稿、没有修改展厅或指定「仅本地」时不发布。手动编辑文件不会触发后台上传。

维护机使用 Git 忽略的 `tools/`，依赖本地 SSH 私钥、已核对的主机指纹、rsync、Python 3 和 curl。预演会连接远端，正式同步仅增量上传展厅内容，保留服务器独有文件。同步后复查文件差异，并通过 HTTPS 逐一核对首页、关于页、样张及其余静态文件。具体步骤见[发布验收](references/guide.md#发布验收)。
