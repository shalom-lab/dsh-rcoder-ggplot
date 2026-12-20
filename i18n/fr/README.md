# dsh-rcoder-ggplot

<div align="center">

<img src="../../icon.svg" alt="Rcoder" width="96" />

**Rcoder Graphiques · Transformez l’image d’un graphique en code R modifiable dans DeepSeek Harness.**

[简体中文](../../README.md) · [English](../en/README.md) · [日本語](../ja/README.md) · [Español](../es/README.md) · **Français** · [Deutsch](../de/README.md) · [Русский](../ru/README.md) · [Português](../pt/README.md)

[![npm](https://img.shields.io/npm/v/dsh-rcoder-ggplot?color=1d4ed8)](https://www.npmjs.com/package/dsh-rcoder-ggplot)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek_Harness-Plugin-17233d)](https://github.com/deepseek-ai/deepseek-harness)
[![MIT](https://img.shields.io/badge/License-MIT-16845b)](../../LICENSE)

[Galerie communautaire](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en) · [Installation](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#guide) · [Démo en anglais de 29 s](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4) · [Versions](https://github.com/shalom-lab/dsh-rcoder-ggplot/releases)

</div>

| [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/12-fe0c863698eacb96.webp" width="300" alt="Diagramme circulaire d’enrichissement GO">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-12) | [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/11-64c1f82250d3fb71.webp" width="300" alt="Courbes de densité par groupe">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-11) | [<img src="https://shalom-lab.github.io/dsh-rcoder-ggplot/data/images/9-dd4226b20ad1494b.webp" width="300" alt="Carte thermique de l’incidence">](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-9) |
| :---: | :---: | :---: |
| [Diagramme circulaire d’enrichissement GO ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-12) | [Courbes de densité par groupe ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-11) | [Carte thermique de l’incidence ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#chart-9) |

<div align="center">

Cliquez sur un graphique pour afficher son code R ou [parcourez toute la galerie →](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en).

</div>

## 🚀 Installer l’extension

Installez [DeepSeek Harness (DSH)](https://github.com/deepseek-ai/deepseek-harness) et [R](https://cran.r-project.org/). Pour reproduire un graphique à partir d’une image, configurez dans DSH un modèle qui accepte les images.

1. Dans DSH, ouvrez **Extensions → Ajouter une extension → npm**.
2. Collez le nom du paquet ci-dessous, cliquez sur **Installer** et rechargez l’application si nécessaire.

   ```text
   dsh-rcoder-ggplot
   ```

3. Dans **Paramètres → Paramètres Rcoder**, cliquez sur **Détecter**, puis sur **Tester**. Si R n’est pas détecté, sélectionnez son dossier d’installation ou l’exécutable `Rscript`.

## 💬 Reproduire votre premier graphique

Ouvrez **Rcoder Graphiques**, choisissez un modèle sous la zone de saisie et collez une image de référence. Si vous n’en avez pas, cliquez sur **Essayer un exemple**.

> Reproduis ce graphique en conservant la disposition et les couleurs. Traduis les libellés de l’axe horizontal en français.

Rcoder choisit un paquet adapté, comme ggplot2, ggpubr ou ComplexHeatmap, génère le script et l’exécute avec R sur votre ordinateur. Activez l’ajustement visuel pour que le modèle compare le résultat à la référence et le corrige. Poursuivez la conversation pour affiner le graphique.

> Place la légende sous le graphique et agrandis le texte des axes. Garde le reste tel quel.

Vous pouvez aussi tracer vos propres données à partir de fichiers CSV ou Excel. L’interface suit la langue de DSH et prend en charge huit langues.

## 🎬 Voir la démonstration

[<img src="../../promo/output/en/cover-wide.png" width="760" alt="Voir la démo en anglais de 29 s">](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4)

[▶ Voir la démo en anglais de 29 s](https://cdn.jsdelivr.net/gh/shalom-lab/dsh-rcoder-ggplot@main/promo/output/en/rcoder-wide-voice.mp4) · [Guide d’installation en anglais](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en#guide) · [Télécharger le MP4](https://github.com/shalom-lab/dsh-rcoder-ggplot/raw/refs/heads/main/promo/output/en/rcoder-wide-voice.mp4?download=1)

## 📸 De la conversation au graphique

### Espace de travail

Retrouvez vos conversations à gauche et les graphiques de la conversation en cours à droite. Le panneau central affiche les messages, le code et le résultat.

<img src="../../image/chat-workspace.png" alt="Espace de travail" width="960" />

### Détails du graphique

Passez de l’image au code R pour télécharger l’image ou copier le script. Dans cette vue, la flèche de partage permet de proposer le graphique à la galerie.

<img src="../../image/artifact-preview.png" alt="Détails du graphique" width="960" />

### [Galerie communautaire ↗](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en)

Ouvrez la galerie en ligne depuis la barre d’outils. Recherchez par catégorie, étiquette ou mot-clé. Ouvrez un graphique pour copier l’image ou le code, ou télécharger le PNG ou le script R.

[<img src="../../image/community-gallery.png" alt="Galerie communautaire" width="960" />](https://shalom-lab.github.io/dsh-rcoder-ggplot/?lang=en)

## 🔒 Exécution et partage

- **Exécution locale.** Les scripts R disposent des droits de votre compte. Vérifiez le code avant de l’exécuter. Vous pouvez désactiver l’exécution automatique et l’installation automatique des paquets dans les paramètres.
- **Données transmises au modèle.** Les fichiers restent sur votre ordinateur. Le modèle reçoit les images de référence, les chemins des fichiers, les noms des colonnes et un aperçu des données. Retirez les informations sensibles au préalable.
- **Publication.** Le bouton de partage de la barre d’outils permet de recommander l’extension. Avant de soumettre un graphique, vérifiez que l’image et le script ne contiennent ni données privées ni chemins locaux. Après validation, le graphique et son code sont publics.

---

<div align="center">

[Ajouter une étoile sur GitHub ⭐](https://github.com/shalom-lab/dsh-rcoder-ggplot) · [Signaler un problème](https://github.com/shalom-lab/dsh-rcoder-ggplot/issues) · [Licence MIT](../../LICENSE)

</div>
