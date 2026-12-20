# dsh-rcoder-ggplot

<div align="center">

<img src="../../icon.svg" alt="Rcoder" width="96" />

**Rcoder Графики · Превратите изображение графика в редактируемый код R в DeepSeek Harness.**

[简体中文](../../README.md) · [English](../en/README.md) · [日本語](../ja/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · **Русский** · [Português](../pt/README.md)

[![npm](https://img.shields.io/npm/v/dsh-rcoder-ggplot?color=1d4ed8)](https://www.npmjs.com/package/dsh-rcoder-ggplot)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek_Harness-Plugin-17233d)](https://github.com/deepseek-ai/deepseek-harness)
[![MIT](https://img.shields.io/badge/License-MIT-16845b)](../../LICENSE)

[Галерея сообщества](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en) · [Установка](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#guide) · [Демо на английском (29 с)](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4) · [Версии](https://github.com/shalom-lab/dsh-rcoder-ggplot/releases)

</div>

| [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/12-fe0c863698eacb96.webp" width="300" alt="Кольцевая диаграмма обогащения GO">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-12) | [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/11-64c1f82250d3fb71.webp" width="300" alt="Кривые плотности по группам">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-11) | [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/9-dd4226b20ad1494b.webp" width="300" alt="Тепловая карта заболеваемости">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-9) |
| :---: | :---: | :---: |
| [Кольцевая диаграмма обогащения GO ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-12) | [Кривые плотности по группам ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-11) | [Тепловая карта заболеваемости ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-9) |

<div align="center">

Нажмите на график, чтобы посмотреть код R, или [откройте всю галерею →](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en).

</div>

## 🚀 Установка плагина

Установите [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) и [R](https://cran.r-project.org/). Чтобы воссоздать график по изображению, настройте в DSH модель, которая принимает изображения.

1. В DSH откройте **Плагины → Добавить плагин → npm**.
2. Вставьте имя пакета, нажмите **Установить** и перезагрузите приложение, если появится запрос.

   ```text
   dsh-rcoder-ggplot
   ```

3. Откройте **Настройки → Настройки Rcoder**, нажмите **Автоопределение**, затем **Проверить**. Если R не найден, укажите папку установки или исполняемый файл `Rscript`.

## 💬 Как воссоздать первый график

Откройте **Rcoder Графики**, выберите модель под полем ввода и вставьте изображение графика. Если его нет под рукой, нажмите **Попробовать пример**.

> Воссоздай этот график. Сохрани расположение элементов и цвета, а подписи по оси X переведи на русский.

Rcoder выберет подходящий пакет, например ggplot2, ggpubr или ComplexHeatmap, напишет скрипт и запустит его в R на вашем компьютере. Включите визуальное сравнение, чтобы модель сопоставила результат с образцом и внесла правки. Продолжить можно в том же чате.

> Перенеси легенду под график и увеличь шрифт подписей осей. Остальное оставь без изменений.

Можно также строить графики по собственным данным из файлов CSV и Excel. Интерфейс использует язык DSH и поддерживает восемь языков.

## 🎬 Видеодемонстрация

[<img src="../../promo/output/en/cover-wide.png" width="760" alt="Смотреть демо на английском (29 с)">](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4)

[▶ Смотреть демо на английском (29 с)](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4) · [Инструкция по установке на английском](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#guide) · [Скачать MP4](https://github.com/shalom-lab/dsh-rcoder-ggplot/raw/refs/heads/main/promo/output/en/rcoder-wide-voice.mp4?download=1)

## 📸 От диалога к графику

### Рабочая область

Слева расположены предыдущие диалоги, справа — графики из текущего чата. В центре видны сообщения, код и результат.

<img src="../../image/chat-workspace.png" alt="Рабочая область" width="960" />

### Просмотр графика

Переключайтесь между изображением и кодом R, чтобы скачать картинку или скопировать скрипт. Чтобы предложить график для галереи, нажмите стрелку «Поделиться» в окне просмотра.

<img src="../../image/artifact-preview.png" alt="Просмотр графика" width="960" />

### [Галерея сообщества ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en)

Откройте веб-галерею с панели инструментов. Ищите графики по категории, тегу или ключевому слову. Откройте график, чтобы скопировать изображение или код, скачать PNG или скрипт R.

[<img src="../../image/community-gallery.png" alt="Галерея сообщества" width="960" />](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en)

## 🔒 Запуск кода и публикация

- **Локальный запуск.** Скрипты R выполняются с правами вашей учётной записи. Проверяйте код перед запуском. В настройках можно отключить автоматический запуск и автоматическую установку пакетов.
- **Данные для модели.** Файлы остаются на вашем компьютере. Модель получает исходные изображения, пути к файлам, названия столбцов и фрагмент данных. Заранее удалите конфиденциальную информацию.
- **Публикация.** Кнопка «Поделиться» на панели инструментов позволяет рекомендовать плагин. Перед отправкой графика проверьте изображение и код на наличие личных данных и локальных путей. После одобрения они будут доступны всем.

---

<div align="center">

[Поставить звезду на GitHub ⭐](https://github.com/shalom-lab/dsh-rcoder-ggplot) · [Сообщить о проблеме](https://github.com/shalom-lab/dsh-rcoder-ggplot/issues) · [Лицензия MIT](../../LICENSE)

</div>
