# dsh-rcoder-ggplot

<div align="center">

<img src="../../icon.svg" alt="Rcoder" width="96" />

**Rcoder Diagramme · Erstelle in DeepSeek Harness aus einer Diagrammvorlage bearbeitbaren R-Code.**

[简体中文](../../README.md) · [English](../en/README.md) · [日本語](../ja/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · **Deutsch** · [Русский](../ru/README.md) · [Português](../pt/README.md)

[![npm](https://img.shields.io/npm/v/dsh-rcoder-ggplot?color=1d4ed8)](https://www.npmjs.com/package/dsh-rcoder-ggplot)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek_Harness-Plugin-17233d)](https://github.com/deepseek-ai/deepseek-harness)
[![MIT](https://img.shields.io/badge/License-MIT-16845b)](../../LICENSE)

[Community-Galerie](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en) · [Installation](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#guide) · [Englische Demo (29 s)](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4) · [Versionen](https://github.com/shalom-lab/dsh-rcoder-ggplot/releases)

</div>

| [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/12-fe0c863698eacb96.webp" width="300" alt="Ringdiagramm zur GO-Anreicherung">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-12) | [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/11-64c1f82250d3fb71.webp" width="300" alt="Gestaffelte Dichtekurven">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-11) | [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/9-dd4226b20ad1494b.webp" width="300" alt="Heatmap der Inzidenz">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-9) |
| :---: | :---: | :---: |
| [Ringdiagramm zur GO-Anreicherung ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-12) | [Gestaffelte Dichtekurven ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-11) | [Heatmap der Inzidenz ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-9) |

<div align="center">

Klicke auf ein Diagramm, um den R-Code zu sehen, oder [öffne die gesamte Galerie →](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en).

</div>

## 🚀 Plugin installieren

Installiere [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) und [R](https://cran.r-project.org/). Um ein Diagramm anhand eines Bildes nachzubilden, richte in DSH ein Modell ein, das Bilder verarbeiten kann.

1. Öffne in DSH **Plugins → Plugin hinzufügen → npm**.
2. Füge den folgenden Paketnamen ein und klicke auf **Installieren**. Lade die Anwendung neu, wenn du dazu aufgefordert wirst.

   ```text
   dsh-rcoder-ggplot
   ```

3. Gehe zu **Einstellungen → Rcoder-Einstellungen** und klicke auf **Automatisch erkennen**, dann auf **Testen**. Falls R nicht gefunden wird, wähle den Installationsordner oder die ausführbare Datei `Rscript` aus.

## 💬 Dein erstes Diagramm nachbilden

Öffne **Rcoder Diagramme**, wähle unter dem Eingabefeld ein Modell aus und füge eine Vorlage ein. Du kannst auch **Beispiel ausprobieren** wählen.

> Bilde dieses Diagramm nach. Behalte die Anordnung und die Farben bei und übersetze die Beschriftung der X-Achse ins Deutsche.

Rcoder wählt ein passendes Paket wie ggplot2, ggpubr oder ComplexHeatmap, schreibt das Skript und führt es lokal in R aus. Wenn du den visuellen Abgleich aktivierst, vergleicht das Modell das Ergebnis mit der Vorlage und passt es an. Weitere Änderungen kannst du im selben Chat anfordern.

> Verschiebe die Legende unter das Diagramm und vergrößere die Achsenbeschriftung. Lass alles andere unverändert.

Du kannst auch eigene Daten aus CSV- oder Excel-Dateien darstellen. Die Oberfläche übernimmt die Sprache von DSH und unterstützt acht Sprachen.

## 🎬 Demo ansehen

[<img src="../../promo/output/en/cover-wide.png" width="760" alt="Englische Demo ansehen (29 s)">](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4)

[▶ Englische Demo ansehen (29 s)](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4) · [Installationsanleitung auf Englisch](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#guide) · [MP4 herunterladen](https://github.com/shalom-lab/dsh-rcoder-ggplot/raw/refs/heads/main/promo/output/en/rcoder-wide-voice.mp4?download=1)

## 📸 Vom Chat zum Diagramm

### Arbeitsbereich

Links findest du frühere Unterhaltungen, rechts die Diagramme des aktuellen Chats. In der Mitte siehst du die Nachrichten, den Code und das Ergebnis.

<img src="../../image/chat-workspace.png" alt="Arbeitsbereich" width="960" />

### Diagrammdetails

Wechsle zwischen Bild und R-Code, um das Bild herunterzuladen oder das Skript zu kopieren. Über den Teilen-Pfeil in dieser Ansicht kannst du ein Diagramm für die Galerie einreichen.

<img src="../../image/artifact-preview.png" alt="Diagrammdetails" width="960" />

### [Community-Galerie ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en)

Öffne die Online-Galerie über die Symbolleiste. Suche nach Kategorien, Tags oder Stichwörtern. Wenn du ein Diagramm öffnest, kannst du Bild oder Code kopieren und die PNG-Datei oder das R-Skript herunterladen.

[<img src="../../image/community-gallery.png" alt="Community-Galerie" width="960" />](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en)

## 🔒 Code ausführen und teilen

- **Lokale Ausführung.** R-Skripte werden mit deinen Benutzerrechten ausgeführt. Prüfe den Code vor dem Ausführen. Die automatische Ausführung und die automatische Paketinstallation kannst du in den Einstellungen deaktivieren.
- **Modelleingaben.** Die Dateien bleiben auf deinem Rechner. Das Modell erhält die Vorlagenbilder, Dateipfade, Spaltennamen und eine Datenvorschau. Entferne vorher vertrauliche Informationen.
- **Veröffentlichung.** Über die Teilen-Schaltfläche in der Symbolleiste kannst du das Plugin empfehlen. Prüfe Bild und Skript vor dem Einreichen auf private Daten und lokale Pfade. Nach der Freigabe sind beide öffentlich sichtbar.

---

<div align="center">

[Auf GitHub mit einem Stern markieren ⭐](https://github.com/shalom-lab/dsh-rcoder-ggplot) · [Problem melden](https://github.com/shalom-lab/dsh-rcoder-ggplot/issues) · [MIT-Lizenz](../../LICENSE)

</div>
