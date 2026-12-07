# StyleSeason

**Dress for the season you are in.** StyleSeason is a seasonal fashion lookbook: curated outfits, colour palettes, an outfit builder and an AI stylist, all in one fast, dependency-free web app.

## Features

- **Discover**: 12 curated looks you can filter by season (Spring Blossom, Summer Solstice, Autumn Palette, Winter Cashmere), gender, style and free-text search. Open any look for its palette, accessories and stylist advice.
- **Color Studio**: pick a T-shirt shade and see which garments pair well with it and which looks share the palette.
- **Outfit Builder**: layer a top, bottom, outerwear, shoes and an accessory into a flat lay, get a colour-harmony rating, then name the look and save it.
- **AI Stylist**: ask for an occasion, a season, a colour or a mood. You get looks, a suggested palette (click a swatch to copy its hex) and styling tips. When the page is hosted on the web, the built-in stylist answers instantly and needs no API key or server.
- **Saved**: a wardrobe vault for bookmarked looks, saved collections and your own designs. It is kept in your browser's local storage.
- Light and dark themes (the choice is remembered), responsive from phones to desktops, and keyboard and screen-reader friendly.

## Tech

Plain HTML, CSS and JavaScript, with no build step and no frameworks. The only external resource is Google Fonts (Fraunces and Inter), with system-font fallbacks.

```
index.html            page shell
assets/css/styles.css styles and design tokens (light and dark)
assets/js/theme.js    applies the saved theme before first paint
assets/js/app.js      data, views, builder, stylist logic
assets/favicon.svg
```

## Run locally

Any static file server works:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Deployment

The site is deployed with GitHub Pages from the `main` branch, root folder.

## Privacy

There are no accounts, no tracking and no server. Saved looks and designs stay in your own browser.
