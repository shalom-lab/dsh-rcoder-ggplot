# dsh-rcoder-ggplot

<div align="center">

<img src="icon.svg" alt="Rcoder" width="96" />

**Rcoder 作图 · 给一张参考图，在 DeepSeek Harness 中生成可编辑的 R 代码。**

**简体中文** · [English](https://github.com/shalom-lab/dsh-rcoder-ggplot/blob/main/i18n/en/README.md) · [日本語](https://github.com/shalom-lab/dsh-rcoder-ggplot/blob/main/i18n/ja/README.md) · [Español](https://github.com/shalom-lab/dsh-rcoder-ggplot/blob/main/i18n/es/README.md) · [Français](https://github.com/shalom-lab/dsh-rcoder-ggplot/blob/main/i18n/fr/README.md) · [Deutsch](https://github.com/shalom-lab/dsh-rcoder-ggplot/blob/main/i18n/de/README.md) · [Русский](https://github.com/shalom-lab/dsh-rcoder-ggplot/blob/main/i18n/ru/README.md) · [Português](https://github.com/shalom-lab/dsh-rcoder-ggplot/blob/main/i18n/pt/README.md)

[![npm](https://img.shields.io/npm/v/dsh-rcoder-ggplot?color=1d4ed8)](https://www.npmjs.com/package/dsh-rcoder-ggplot)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek_Harness-Plugin-17233d)](https://github.com/deepseek-ai/deepseek-harness)
[![MIT](https://img.shields.io/badge/License-MIT-16845b)](LICENSE)

[共创图库](https://shalom-lab.github.io/dsh-rcoder-ggplot/) · [安装说明](https://shalom-lab.github.io/dsh-rcoder-ggplot/#guide) · [39 秒中文演示](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/rcoder-wide-voice.mp4) · [更新日志](https://github.com/shalom-lab/dsh-rcoder-ggplot/releases)

</div>

| [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/12-fe0c863698eacb96.webp" width="300" alt="基因本体富集环图">](https://shalom-lab.github.io/dsh-rcoder-ggplot/#chart-12) | [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/11-64c1f82250d3fb71.webp" width="300" alt="分期标志物密度图">](https://shalom-lab.github.io/dsh-rcoder-ggplot/#chart-11) | [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/9-dd4226b20ad1494b.webp" width="300" alt="流感样病例热图">](https://shalom-lab.github.io/dsh-rcoder-ggplot/#chart-9) |
| :---: | :---: | :---: |
| [基因本体富集环图 ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/#chart-12) | [分期标志物密度图 ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/#chart-11) | [流感样病例热图 ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/#chart-9) |

<div align="center">

点击上图查看对应的 R 代码，或[浏览全部共创作品 →](https://shalom-lab.github.io/dsh-rcoder-ggplot/)

</div>

## 🚀 安装插件

先安装 [DeepSeek Harness（DSH）](https://github.com/deepseek-ai/deepseek-harness) 和 [R](https://cran.r-project.org/)。复刻图片时，请在 DSH 中配置支持图片输入的模型。

1. 在 DSH 打开 **插件管理 → 添加插件 → npm 来源**。
2. 粘贴下面的包名，点击 **安装**，按提示重新加载。

   ```text
   dsh-rcoder-ggplot
   ```

3. 进入 **设置 → Rcoder 设置**，点击 **自动检测** 和 **测试**。如果没有检测到 R，手动选择 R 安装目录或 `Rscript` 文件。

## 💬 试着复刻一张图

打开 **Rcoder 作图**，从输入框底部选择模型，粘贴一张参考图。手边没有图片时，点击 **用示例图试试**。

> 请复刻这张图，保留布局和配色，把横轴标签改成中文。

Rcoder 会根据图表选择 ggplot2、ggpubr、ComplexHeatmap 等绘图包，生成脚本并调用本机 R 出图。开启视觉微调后，模型会对照参考图调整结果。还想改细节？在同一对话里接着说。

> 把图例移到底部，放大坐标轴文字，其他部分保持不变。

也可以上传 CSV 或 Excel 表格，用自己的数据作图。插件界面跟随 DSH 的语言设置，支持 8 种语言。

## 🎬 看一遍完整操作

[<img src="https://raw.githubusercontent.com/shalom-lab/dsh-rcoder-ggplot/main/promo/output/cover-wide.png" width="760" alt="播放中文演示，了解如何复刻图表、调整配色和安装插件">](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/rcoder-wide-voice.mp4)

[▶ 播放 39 秒演示](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/rcoder-wide-voice.mp4) · 安装步骤从 00:24 开始 · [图文安装说明](https://shalom-lab.github.io/dsh-rcoder-ggplot/#guide) · [下载 MP4](https://github.com/shalom-lab/dsh-rcoder-ggplot/raw/refs/heads/main/promo/output/rcoder-wide-voice.mp4?download=1)

## 📸 从对话到作品

### 对话工作台

左侧查找历史对话，右侧回看本次生成的作品。中间可以查看代码、运行结果，继续修改同一张图。

<img src="image/chat-workspace.png" alt="Rcoder 对话工作台、参考图与生成结果" width="960" />

### 作品详情

在图片和 R 代码之间切换，复制脚本或下载图片。想把作品放进共创图库时，点击作品右上角的分享按钮投稿。

<img src="image/artifact-preview.png" alt="九宫格训练诊断图和 R 代码切换入口" width="960" />

### [共创图库 ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/)

从插件顶栏打开网页版，按分类、标签或关键词找图。打开作品即可复制图片和代码，或下载 PNG 和 R 脚本。

[<img src="image/community-gallery.png" alt="打开网页版共创图库，浏览已上架的 R 图表" width="960" />](https://shalom-lab.github.io/dsh-rcoder-ggplot/)

## 🔒 运行与分享

- **本机运行**　R 脚本使用当前用户权限。运行前请检查代码，可在设置中关闭自动运行和自动安装缺失包。
- **模型输入**　数据文件保存在本机。所选模型会收到参考图，以及数据文件的路径、列名和内容预览。请先移除敏感信息。
- **公开投稿**　顶栏分享只推荐插件。投稿作品时，请检查图片和脚本中的私密数据及本机路径。审核通过后，作品会在图库公开。

---

<div align="center">

喜欢 Rcoder 作图？[给项目一个 ⭐ Star](https://github.com/shalom-lab/dsh-rcoder-ggplot) · [反馈问题](https://github.com/shalom-lab/dsh-rcoder-ggplot/issues) · [MIT 许可](LICENSE)

</div>
