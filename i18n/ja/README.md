# dsh-rcoder-ggplot

<div align="center">

<img src="../../icon.svg" alt="Rcoder" width="96" />

**Rcoder 作図 · DeepSeek Harness で見本のグラフから編集可能な R コードを生成**

[简体中文](../../README.md) · [English](../en/README.md) · **日本語** · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Русский](../ru/README.md) · [Português](../pt/README.md)

[![npm](https://img.shields.io/npm/v/dsh-rcoder-ggplot?color=1d4ed8)](https://www.npmjs.com/package/dsh-rcoder-ggplot)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek_Harness-Plugin-17233d)](https://github.com/deepseek-ai/deepseek-harness)
[![MIT](https://img.shields.io/badge/License-MIT-16845b)](../../LICENSE)

[共有ギャラリー](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en) · [インストール方法](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#guide) · [英語のデモ（29 秒）](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4) · [リリース](https://github.com/shalom-lab/dsh-rcoder-ggplot/releases)

</div>

| [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/12-fe0c863698eacb96.webp" width="300" alt="GO 富化解析の円形図">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-12) | [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/11-64c1f82250d3fb71.webp" width="300" alt="リッジラインプロット">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-11) | [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/9-dd4226b20ad1494b.webp" width="300" alt="発生率のヒートマップ">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-9) |
| :---: | :---: | :---: |
| [GO 富化解析の円形図 ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-12) | [リッジラインプロット ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-11) | [発生率のヒートマップ ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-9) |

<div align="center">

画像をクリックすると R コードを確認できます。[すべての作品を見る →](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en)

</div>

## 🚀 プラグインのインストール

[DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) と [R](https://cran.r-project.org/) をインストールします。画像からグラフを再現する場合は、DSH で画像入力に対応したモデルを設定してください。

1. DSH で **プラグイン → プラグインを追加 → npm** を開きます。
2. 次のパッケージ名を貼り付けて **インストール** をクリックします。再読み込みを求められたら、指示に従ってください。

   ```text
   dsh-rcoder-ggplot
   ```

3. **設定 → Rcoder 設定** で **自動検出**、**テスト** の順にクリックします。R が見つからない場合は、インストール先または `Rscript` の実行ファイルを指定します。

## 💬 グラフを再現してみる

**Rcoder 作図** を開き、入力欄の下でモデルを選び、見本の画像を貼り付けます。画像がない場合は **サンプルを試す** を選んでください。

> このグラフの配置と色を保ったまま、横軸のラベルを日本語にしてください。

Rcoder が ggplot2、ggpubr、ComplexHeatmap などから適したパッケージを選び、コードを生成して手元の R で実行します。見本との自動比較を有効にすると、モデルが仕上がりを確認して調整します。同じチャットでさらに変更できます。

> 凡例をグラフの下に移動し、軸の文字を大きくしてください。それ以外は変更しないでください。

CSV や Excel のデータからも作図できます。画面は DSH の言語設定に従い、8 言語に対応しています。

## 🎬 操作の流れ

[<img src="../../promo/output/en/cover-wide.png" width="760" alt="英語のデモを見る（29 秒）">](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4)

[▶ 英語のデモを見る（29 秒）](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4) · [インストールガイド（英語）](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#guide) · [MP4 をダウンロード](https://github.com/shalom-lab/dsh-rcoder-ggplot/raw/refs/heads/main/promo/output/en/rcoder-wide-voice.mp4?download=1)

## 📸 チャットから完成まで

### 作業画面

左側には過去の会話、右側には現在の会話で作成したグラフが並びます。中央で会話、コード、実行結果を確認できます。

<img src="../../image/chat-workspace.png" alt="作業画面" width="960" />

### 作品の詳細

画像と R コードを切り替えて、コードをコピーしたり画像を保存したりできます。共有ギャラリーに投稿するには、作品詳細の共有矢印をクリックします。

<img src="../../image/artifact-preview.png" alt="作品の詳細" width="960" />

### [共有ギャラリー ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en)

ツールバーからウェブ版ギャラリーを開き、カテゴリ、タグ、キーワードで検索できます。作品を開くと、画像やコードのコピー、PNG や R スクリプトのダウンロードができます。

[<img src="../../image/community-gallery.png" alt="共有ギャラリー" width="960" />](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en)

## 🔒 コードの実行と共有

- **ローカル実行**　R は現在のユーザー権限で実行されます。実行前にコードを確認してください。自動実行とパッケージの自動インストールは設定で無効にできます。
- **モデルに送る情報**　データファイルは端末に保存されます。モデルには参考画像、ファイルパス、列名、データの一部が送られます。機密情報はあらかじめ除いてください。
- **投稿**　ツールバーの共有ボタンではプラグインを紹介できます。作品を投稿する前に、画像とコードに個人情報やローカルパスがないか確認してください。承認後はギャラリーに公開されます。

---

<div align="center">

[GitHub でスターを付ける ⭐](https://github.com/shalom-lab/dsh-rcoder-ggplot) · [問題を報告](https://github.com/shalom-lab/dsh-rcoder-ggplot/issues) · [MIT ライセンス](../../LICENSE)

</div>
