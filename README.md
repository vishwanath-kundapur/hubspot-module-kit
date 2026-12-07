# HubSpot Module Kit

A HubSpot CMS starter theme with seven ready-made, accessible HubL modules. Marketers build pages by dragging modules in the page editor; colours, fonts and spacing are set once in the theme settings.

**Live demo:** see `demo/index.html` (a static preview of the theme with its default content).

## Modules

| Module | What it does |
| --- | --- |
| **Hero banner** | Headline, rich text, two buttons, image. Split or centred layout. |
| **Feature grid** | Repeatable features with Font Awesome icons, in 2, 3 or 4 columns. |
| **Pricing table** | Up to 4 plans, highlighted plan with badge, monthly / yearly switch. |
| **Testimonial slider** | Swipeable quotes with previous / next buttons, dots, keyboard support and optional autoplay. |
| **FAQ accordion** | Native `<details>` (works without JavaScript) with optional FAQPage structured data for SEO. |
| **CTA banner** | Full-width call to action in the primary or dark colour. |
| **Contact form** | Copy and bullet points beside any HubSpot form from your portal, styled to match the theme. |

Every module has a **Section background** choice (page, light or dark) and uses the theme's CSS variables, so a colour change in theme settings updates the whole site.

## What's in the theme

```
src/
  theme.json                 theme name, author, preview template
  fields.json                theme settings: colours, fonts, max width, section padding, corner radius
  css/main.css               base styles, buttons, header/footer, drag-and-drop grid
  css/theme-overrides.css    HubL: turns theme settings into CSS variables
  js/main.js                 mobile menu
  templates/
    layouts/base.html        shared page shell (skip link, header, footer, standard includes)
    partials/header.html     global header: logo, menu, CTA
    partials/footer.html     global footer
    home.html                drag-and-drop page pre-filled with the modules
    landing-page.html        focused landing page (no main menu) with the contact form
  modules/*.module           meta.json, fields.json, module.html, module.css, module.js
demo/                        static preview + template
scripts/build-demo.mjs       rebuilds demo/index.html from the theme's real CSS and JS
```

## Install in your HubSpot portal

You need a HubSpot account with CMS access (a free developer test account works) and Node.js 18+.

```bash
npm install
npm run auth      # hs init: connect the CLI to your portal with a personal access key
npm run upload    # uploads src/ to Design Manager as "hubspot-module-kit"
npm run watch     # optional: re-upload on every save while you work
```

Then in HubSpot: **Content > Website Pages > Create**, choose the **Module Kit · Home** template, and edit modules in the drag-and-drop editor. Change colours and fonts under **Theme settings**.

## Accessibility

- Skip link, visible focus styles and semantic landmarks
- Keyboard-operable slider, menu (Escape closes it) and pricing switch with `aria-pressed`
- FAQ built on native `<details>` / `<summary>`
- Autoplay is turned off for people who prefer reduced motion

## Rebuild the demo

```bash
npm run demo
```

## Licence

MIT. "Lumen" in the demo content is a made-up brand.
