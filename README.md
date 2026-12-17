# dsh-rcoder-ggplot

<div align="center">

<img src="icon.svg" alt="dsh-rcoder-ggplot" width="96" />

**Rcoder 作图 · DeepSeek Harness 的 R 图表复刻与科研绘图插件**

[![DSH Plugin](https://img.shields.io/badge/DeepSeek_Harness-Plugin-1d4ed8)](https://github.com/deepseek-ai/deepseek-harness)
[![MIT](https://img.shields.io/badge/License-MIT-16a34a)](LICENSE)

[浏览共创图库](https://shalom-lab.github.io/dsh-rcoder-ggplot/#gallery) · [使用说明](https://shalom-lab.github.io/dsh-rcoder-ggplot/#guide) · [查看插件安装包](https://www.npmjs.com/package/dsh-rcoder-ggplot)

</div>

在 DeepSeek Harness（DSH）中打开 **Rcoder 作图**，发一张参考图，就能生成可编辑的 R 代码，在本机用 ggplot2 等 R 包绘图。你也可以上传自己的数据，继续对话调整布局和配色，或在共创图库里查看其他图表的代码。

## 先看 39 秒演示

[![播放中文配音演示，看看如何从参考图生成 R 代码、对话换色和安装插件](https://raw.githubusercontent.com/shalom-lab/dsh-rcoder-ggplot/main/promo/output/cover-wide.png)](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/rcoder-wide-voice.mp4)

[▶ 播放中文配音版](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/rcoder-wide-voice.mp4) · [下载 MP4](https://github.com/shalom-lab/dsh-rcoder-ggplot/raw/refs/heads/main/promo/output/rcoder-wide-voice.mp4?download=1) · 最后 15 秒演示安装

## ✨ 能做什么

- **复刻图表**：模仿参考图的布局、配色和标注，支持视觉比对与微调。
- **制作图表**：描述作图需求，生成图表和完整 R 代码；支持上传 CSV、Excel 等数据用于绘图。
- **保存作品**：预览大图、复制代码、下载图片，支持多轮修改。
- **参与共创**：按分类与标签浏览图表，提交自己的作品供审核分享。

根据图形选择 ggplot2、ggpubr、ComplexHeatmap 等合适的 R 包，支持切换模型；界面跟随 DSH 的 8 种语言设置。

## 🚀 如何安装

### 1. 准备环境

安装 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 和 [R](https://cran.r-project.org/)，并在 DSH 中配置可用模型。复刻图片需要支持图片输入的模型。

### 2. 在 DSH 中添加插件

打开 **DSH 的插件管理 → 添加插件 → npm 来源**，输入以下包名并安装：

```text
dsh-rcoder-ggplot
```

按 DSH 提示重新加载，打开 **Rcoder 作图** 页面。插件由 DSH 加载使用，无需单独启动。

### 3. 检查 R 环境

进入 **设置 → Rcoder 设置**，点击自动检测并测试 R。未检测到时，手动选择 R 安装目录或 `Rscript` 可执行文件；缺少绘图包时可开启自动安装。

## 💬 开始使用

手边没有参考图？在新对话中点击 **用示例图试试**，插件会放入一张柱状图和复刻要求。选好能看图的模型，点击 **发送**。出图后可以接着说“把柱子换成蓝色和紫色，其他地方保持不变”。

使用自己的图片时，按下面三步操作。

1. 在输入框底部选择模型。
2. 上传参考图片或数据文件，输入作图要求。
3. 发送后查看生成的图片和 R 代码，继续对话修改。

例如：**“复刻这张图的布局和配色，把横轴标签改成中文。”**

满意后可下载图片，或通过作品详情中的分享按钮投稿。聊天记录保存在当前浏览器；共创页面点击刷新可同步最新作品。

想把插件推荐给同事？点击顶栏的 **分享 Rcoder 插件**，复制带安装步骤的推荐语或公开仓链接。分享插件不会上传对话和作品。

R 代码以当前用户权限运行，可在设置中关闭自动运行和自动安装。数据文件保存在本机，所选模型会收到文件路径、列名和内容预览。投稿前可以单独修改公开的 R 代码，请检查其中的路径和私人数据。

## 📸 软件截图

**对话工作台（演示数据）**：参考图、回复、R 代码与本次作品集中展示。

<img src="image/chat-workspace.png" alt="Rcoder 对话工作台" width="960" />

**作品详情**：切换图片与 R 代码，复制、分享或下载。

<img src="image/artifact-preview.png" alt="Rcoder 作品详情" width="960" />

**共创图库**：按分类、标签和关键词查找图表。

<img src="image/community-gallery.png" alt="Rcoder 共创图库" width="960" />

## 📄 许可

[MIT License](LICENSE)。R 代码在你的电脑上执行，运行前可查看和编辑；图表结果请结合实际需求核对。

<div align="center">

[在 npm 查看插件](https://www.npmjs.com/package/dsh-rcoder-ggplot)

</div>
