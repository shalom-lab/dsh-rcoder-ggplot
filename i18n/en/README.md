# dsh-rcoder-ggplot

<div align="center">

<img src="../../icon.svg" alt="Rcoder" width="96" />

**Rcoder Charts · Turn a reference chart into editable R code in DeepSeek Harness.**

[简体中文](../../README.md) · **English** · [日本語](../ja/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Русский](../ru/README.md) · [Português](../pt/README.md)

[![npm](https://img.shields.io/npm/v/dsh-rcoder-ggplot?color=1d4ed8)](https://www.npmjs.com/package/dsh-rcoder-ggplot)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek_Harness-Plugin-17233d)](https://github.com/deepseek-ai/deepseek-harness)
[![MIT](https://img.shields.io/badge/License-MIT-16845b)](../../LICENSE)

[Community gallery](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en) · [Installation](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#guide) · [29s demo in English](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4) · [Releases](https://github.com/shalom-lab/dsh-rcoder-ggplot/releases)

</div>

| [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/12-fe0c863698eacb96.webp" width="300" alt="GO enrichment plot">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-12) | [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/11-64c1f82250d3fb71.webp" width="300" alt="Density ridgelines">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-11) | [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/9-dd4226b20ad1494b.webp" width="300" alt="Incidence heatmap">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-9) |
| :---: | :---: | :---: |
| [GO enrichment plot ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-12) | [Density ridgelines ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-11) | [Incidence heatmap ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-9) |

<div align="center">

Select a chart to see its R code, or [browse the full gallery →](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en).

</div>

## 🚀 Install the plugin

Install [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) and [R](https://cran.r-project.org/). To recreate a chart from an image, configure a model that accepts images in DSH.

1. In DSH, open **Plugins → Add plugin → npm**.
2. Paste the package name below, click **Install**, then reload if prompted.

   ```text
   dsh-rcoder-ggplot
   ```

3. Open **Settings → Rcoder settings**. Select **Auto-detect**, then **Test**. If R isn't detected, select its installation folder or the `Rscript` executable.

## 💬 Recreate your first chart

Open **Rcoder Charts**, choose a model below the message box and paste a reference chart. If you don't have one handy, select **Try a sample chart**.

> Recreate this chart. Keep the layout and colors, but translate the x-axis labels into English.

Rcoder picks a plotting package such as ggplot2, ggpubr or ComplexHeatmap, writes the script and runs it locally in R. Enable visual refinement to let the model compare the result with your reference and adjust it. To make another change, continue in the same chat.

> Move the legend below the plot and make the axis labels larger. Keep everything else the same.

You can also plot your own data from CSV or Excel files. The interface follows your DSH language setting and supports eight languages.

## 🎬 Watch the workflow

[<img src="../../promo/output/en/cover-wide.png" width="760" alt="Play the English demo of chart recreation, color changes and installation">](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4)

[▶ Watch the 29-second demo in English](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4) · [Installation guide in English](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#guide) · [Download MP4](https://github.com/shalom-lab/dsh-rcoder-ggplot/raw/refs/heads/main/promo/output/en/rcoder-wide-voice.mp4?download=1)

## 📸 From chat to chart

### Workspace

Find earlier conversations on the left and charts from the current chat on the right. The center pane shows the conversation, script and rendered output.

<img src="../../image/chat-workspace.png" alt="Rcoder workspace with a reference image, generated code and chart" width="960" />

### Chart details

Switch between the image and R code to copy the script or download the image. Use the share arrow in chart details to submit your work to the community gallery.

<img src="../../image/artifact-preview.png" alt="A nine-panel training diagnostic chart with image and R code tabs" width="960" />

### [Community gallery ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en)

Open the online gallery from the toolbar. Browse by category, tag or keyword, then open a chart to copy the image or code, or download a PNG or R script.

[<img src="../../image/community-gallery.png" alt="Browse published R charts in the online community gallery" width="960" />](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en)

## 🔒 Running and sharing code

- **Local execution.** R scripts run with your user permissions. Review scripts before running them. You can disable automatic execution and package installation in settings.
- **Model inputs.** Data files stay on your computer. The selected model receives reference images, file paths, column names and a preview of the data. Remove sensitive information first.
- **Public submissions.** The toolbar share button shares the plugin. When submitting a chart, check the image and script for private data and local paths. Approved submissions appear in the public gallery.

---

<div align="center">

Enjoy Rcoder Charts? [Star the project ⭐](https://github.com/shalom-lab/dsh-rcoder-ggplot) · [Report an issue](https://github.com/shalom-lab/dsh-rcoder-ggplot/issues) · [MIT License](../../LICENSE)

</div>
