# dsh-rcoder-ggplot

<div align="center">

<img src="../../icon.svg" alt="Rcoder" width="96" />

**Rcoder Gráficos · Convierte la imagen de un gráfico en código R editable con DeepSeek Harness.**

[简体中文](../../README.md) · [English](../en/README.md) · [日本語](../ja/README.md) · **Español** · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Русский](../ru/README.md) · [Português](../pt/README.md)

[![npm](https://img.shields.io/npm/v/dsh-rcoder-ggplot?color=1d4ed8)](https://www.npmjs.com/package/dsh-rcoder-ggplot)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek_Harness-Plugin-17233d)](https://github.com/deepseek-ai/deepseek-harness)
[![MIT](https://img.shields.io/badge/License-MIT-16845b)](../../LICENSE)

[Galería de la comunidad](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en) · [Instalación](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#guide) · [Demo en inglés de 29 s](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4) · [Versiones](https://github.com/shalom-lab/dsh-rcoder-ggplot/releases)

</div>

| [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/12-fe0c863698eacb96.webp" width="300" alt="Gráfico circular de enriquecimiento GO">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-12) | [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/11-64c1f82250d3fb71.webp" width="300" alt="Curvas de densidad por grupo">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-11) | [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/9-dd4226b20ad1494b.webp" width="300" alt="Mapa de calor de incidencia">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-9) |
| :---: | :---: | :---: |
| [Gráfico circular de enriquecimiento GO ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-12) | [Curvas de densidad por grupo ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-11) | [Mapa de calor de incidencia ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-9) |

<div align="center">

Selecciona un gráfico para ver su código R o [explora toda la galería →](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en).

</div>

## 🚀 Instala el complemento

Instala [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) y [R](https://cran.r-project.org/). Para recrear gráficos a partir de imágenes, configura en DSH un modelo que admita imágenes.

1. Abre **Plugins → Añadir plugin → npm** en DSH.
2. Pega el nombre del paquete, pulsa **Instalar** y recarga la aplicación si se te indica.

   ```text
   dsh-rcoder-ggplot
   ```

3. En **Ajustes → Ajustes de Rcoder**, pulsa **Detectar** y luego **Probar**. Si no se detecta R, selecciona la carpeta de instalación o el ejecutable `Rscript`.

## 💬 Recrea tu primer gráfico

Abre **Rcoder Gráficos**, elige un modelo debajo del cuadro de mensaje y pega una imagen de referencia. Si no tienes una a mano, pulsa **Probar ejemplo**.

> Recrea este gráfico con la misma distribución y los mismos colores. Traduce las etiquetas del eje X al español.

Rcoder elige un paquete como ggplot2, ggpubr o ComplexHeatmap, genera el código y lo ejecuta en tu instalación de R. Activa el ajuste visual para que el modelo compare el resultado con la referencia y lo refine. Puedes pedir más cambios en el mismo chat.

> Mueve la leyenda debajo del gráfico y aumenta el tamaño de las etiquetas de los ejes. Conserva el resto.

También puedes crear gráficos con tus archivos CSV o Excel. La interfaz sigue el idioma de DSH y está disponible en ocho idiomas.

## 🎬 Cómo funciona

[<img src="../../promo/output/en/cover-wide.png" width="760" alt="Ver la demo en inglés de 29 s">](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4)

[▶ Ver la demo en inglés de 29 s](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4) · [Guía de instalación en inglés](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#guide) · [Descargar MP4](https://github.com/shalom-lab/dsh-rcoder-ggplot/raw/refs/heads/main/promo/output/en/rcoder-wide-voice.mp4?download=1)

## 📸 Del chat al gráfico

### Espacio de trabajo

A la izquierda están las conversaciones anteriores y a la derecha, los gráficos del chat actual. En el centro puedes ver los mensajes, el código y el resultado.

<img src="../../image/chat-workspace.png" alt="Espacio de trabajo" width="960" />

### Detalles del gráfico

Alterna entre la imagen y el código R para descargar la imagen o copiar el script. La flecha de compartir en esta vista permite enviar la obra a la galería.

<img src="../../image/artifact-preview.png" alt="Detalles del gráfico" width="960" />

### [Galería de la comunidad ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en)

Abre la galería web desde la barra de herramientas. Busca por categoría, etiqueta o palabra clave. Abre un gráfico para copiar la imagen o el código, o descargar el PNG o el script de R.

[<img src="../../image/community-gallery.png" alt="Galería de la comunidad" width="960" />](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en)

## 🔒 Ejecución y uso compartido

- **Ejecución local.** Los scripts de R se ejecutan con tus permisos. Revisa el código antes de ejecutarlo. Puedes desactivar la ejecución automática y la instalación automática de paquetes en los ajustes.
- **Datos enviados al modelo.** Los archivos quedan en tu equipo. El modelo recibe las imágenes de referencia, las rutas de archivo, los nombres de columna y una muestra de los datos. Elimina antes cualquier información confidencial.
- **Publicación.** El botón de compartir de la barra sirve para recomendar el complemento. Antes de enviar un gráfico, comprueba que la imagen y el código no contengan datos privados ni rutas locales. Una vez aprobado, será público.

---

<div align="center">

[Dar una estrella al proyecto ⭐](https://github.com/shalom-lab/dsh-rcoder-ggplot) · [Informar de un problema](https://github.com/shalom-lab/dsh-rcoder-ggplot/issues) · [Licencia MIT](../../LICENSE)

</div>
