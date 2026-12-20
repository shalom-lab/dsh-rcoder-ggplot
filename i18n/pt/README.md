# dsh-rcoder-ggplot

<div align="center">

<img src="../../icon.svg" alt="Rcoder" width="96" />

**Rcoder Gráficos · Transforme a imagem de um gráfico em código R editável no DeepSeek Harness.**

[简体中文](../../README.md) · [English](../en/README.md) · [日本語](../ja/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Русский](../ru/README.md) · **Português**

[![npm](https://img.shields.io/npm/v/dsh-rcoder-ggplot?color=1d4ed8)](https://www.npmjs.com/package/dsh-rcoder-ggplot)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek_Harness-Plugin-17233d)](https://github.com/deepseek-ai/deepseek-harness)
[![MIT](https://img.shields.io/badge/License-MIT-16845b)](../../LICENSE)

[Galeria da comunidade](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en) · [Instalação](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#guide) · [Demonstração em inglês de 29 s](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4) · [Versões](https://github.com/shalom-lab/dsh-rcoder-ggplot/releases)

</div>

| [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/12-fe0c863698eacb96.webp" width="300" alt="Gráfico circular de enriquecimento GO">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-12) | [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/11-64c1f82250d3fb71.webp" width="300" alt="Curvas de densidade por grupo">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-11) | [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/9-dd4226b20ad1494b.webp" width="300" alt="Mapa de calor da incidência">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-9) |
| :---: | :---: | :---: |
| [Gráfico circular de enriquecimento GO ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-12) | [Curvas de densidade por grupo ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-11) | [Mapa de calor da incidência ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-9) |

<div align="center">

Clique em um gráfico para ver o código R ou [explore a galeria completa →](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en).

</div>

## 🚀 Como instalar o plugin

Instale o [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) e o [R](https://cran.r-project.org/). Para recriar gráficos a partir de imagens, configure no DSH um modelo que aceite imagens.

1. No DSH, abra **Plugins → Adicionar plugin → npm**.
2. Cole o nome do pacote abaixo e clique em **Instalar**. Recarregue o aplicativo se for solicitado.

   ```text
   dsh-rcoder-ggplot
   ```

3. Abra **Configurações → Configurações do Rcoder**. Clique em **Detectar** e depois em **Testar**. Se o R não for encontrado, selecione a pasta de instalação ou o executável `Rscript`.

## 💬 Recrie seu primeiro gráfico

Abra **Rcoder Gráficos**, escolha um modelo abaixo da caixa de mensagem e cole uma imagem de referência. Se não tiver uma à mão, clique em **Experimentar exemplo**.

> Recrie este gráfico mantendo a disposição dos elementos e as cores. Traduza os rótulos do eixo X para o português.

O Rcoder escolhe um pacote adequado, como ggplot2, ggpubr ou ComplexHeatmap, gera o script e o executa no R do seu computador. Ative o ajuste visual para que o modelo compare o resultado com a referência e faça correções. Para pedir outras mudanças, continue na mesma conversa.

> Mova a legenda para baixo do gráfico e aumente o tamanho da fonte dos rótulos dos eixos. Mantenha o restante como está.

Também é possível criar gráficos com seus próprios dados em arquivos CSV ou Excel. A interface segue o idioma do DSH e está disponível em oito idiomas.

## 🎬 Veja como funciona

[<img src="../../promo/output/en/cover-wide.png" width="760" alt="Assistir à demonstração em inglês de 29 s">](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4)

[▶ Assistir à demonstração em inglês de 29 s](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4) · [Guia de instalação em inglês](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#guide) · [Baixar MP4](https://github.com/shalom-lab/dsh-rcoder-ggplot/raw/refs/heads/main/promo/output/en/rcoder-wide-voice.mp4?download=1)

## 📸 Da conversa ao gráfico

### Área de trabalho

À esquerda ficam as conversas anteriores e à direita, os gráficos da conversa atual. O painel central mostra as mensagens, o código e o resultado.

<img src="../../image/chat-workspace.png" alt="Área de trabalho" width="960" />

### Detalhes do gráfico

Alterne entre a imagem e o código R para baixar a imagem ou copiar o script. Use a seta de compartilhamento nos detalhes do gráfico para enviá-lo à galeria.

<img src="../../image/artifact-preview.png" alt="Detalhes do gráfico" width="960" />

### [Galeria da comunidade ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en)

Abra a galeria online pela barra de ferramentas. Pesquise por categoria, etiqueta ou palavra-chave. Abra um gráfico para copiar a imagem ou o código, ou baixar o PNG ou o script R.

[<img src="../../image/community-gallery.png" alt="Galeria da comunidade" width="960" />](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en)

## 🔒 Execução e compartilhamento

- **Execução local.** Os scripts R são executados com as permissões da sua conta. Revise o código antes de executá-lo. Você pode desativar a execução automática e a instalação automática de pacotes nas configurações.
- **Dados enviados ao modelo.** Os arquivos ficam no seu computador. O modelo recebe as imagens de referência, os caminhos dos arquivos, os nomes das colunas e uma amostra dos dados. Remova informações confidenciais antes de enviar.
- **Publicação.** O botão de compartilhamento na barra de ferramentas serve para recomendar o plugin. Antes de enviar um gráfico, verifique se a imagem e o script contêm dados privados ou caminhos locais. Após a aprovação, o gráfico e o código ficam públicos.

---

<div align="center">

[Dar uma estrela no GitHub ⭐](https://github.com/shalom-lab/dsh-rcoder-ggplot) · [Relatar um problema](https://github.com/shalom-lab/dsh-rcoder-ggplot/issues) · [Licença MIT](../../LICENSE)

</div>
