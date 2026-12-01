# Portfolio

Site web personnel présentant mes projets et compétences, développé avec **Astro**.

## Description

Ce portfolio est une application web statique construite avec le framework Astro. Il regroupe mes réalisations, expériences et compétences en développement web.

## Technologies utilisées

- [Astro](https://astro.build/) 7 (site statique, i18n FR / EN)
- TypeScript, Sass
- Polices auto-hébergées via [Fontsource](https://fontsource.org/)
- Déploiement GitHub Pages par GitHub Actions (`.github/workflows/deploy.yml`)

## Structure

- `src/i18n/ui.ts` : tous les textes du site, en français et en anglais
- `src/layouts/Base.astro` : `<head>`, polices, thème clair / sombre
- `src/layouts/Main.astro` : page d'accueil (SEO, OpenGraph, sections)
- `src/components/` : une section par composant
- `public/cv/` : CV en PDF

> Le site est servi depuis un dépôt **public** : GitHub Pages ne publie pas les dépôts privés sur un compte gratuit.

## Lancer le projet en local

```bash
npm install
npm run dev
```

Le serveur de développement démarre sur `http://localhost:4321/portfolio/` (Node 22.23 ou plus récent).

## Contact

**Auteur :** resendecode  
**GitHub :** [github.com/resendecode](https://github.com/resendecode)