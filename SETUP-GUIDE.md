# HubSpot Module Kit: setup guide

Account: **vishwa-enterprises** (portal 248210093)
Live pages (free HubSpot address, no domain needed):
- https://248210093.hs-sites-na2.com/module-kit
- https://248210093.hs-sites-na2.com/pricing

---

## 1. Everyday commands

Run these in `C:\Users\user1\Downloads\hubspot-module-kit\hubspot-module-kit`:

| Command | What it does |
| --- | --- |
| `npm install` | Install the HubSpot CLI (once) |
| `npm run auth` | Connect an account (`hs account auth`). At the **name** prompt type a short name, never the key |
| `npm run upload` | Upload `src/` to Design Manager → `hubspot-module-kit` |
| `npm run watch` | Re-upload automatically on every save (leave it running while you edit) |
| `npm run demo` | Rebuild the local preview, then `start demo\index.html` |

After editing a file, refresh the HubSpot editor with **Ctrl+F5**.

---

## 2. Fixes already made to the theme

HubSpot rejected the original files. These were changed so the upload succeeds:

| File | Change | Why |
| --- | --- | --- |
| `src/modules/*/meta.json` (all 7) | Removed `tags` | HubSpot expects text, not objects, there |
| `pricing-table` fields + HTML | `plans.name` → `plans.plan_name` | `name` is a reserved field name |
| `testimonial-slider` fields + HTML | `testimonials.name` → `testimonials.author` | `name` is reserved |
| `hero` fields + HTML | `body` → `description` | `body` is reserved |
| `contact-form`, `pricing-table`, `testimonial-slider` fields | `textarea` → `text` with `"allow_new_line": true` | HubSpot has no `textarea` field type |
| `templates/partials/header.html` | `@hubspot/cta` → `@hubspot/button` | CTA module needs a paid plan |
| `templates/layouts/base.html` | `site_settings.favicon_src` → `brand_settings.favicon.src` | Old setting is deprecated |
| `templates/partials/footer.html`, `js/main.js` | Year set in the browser | Lets HubSpot cache the footer |
| `css/main.css` | Styles for HubSpot's Logo and Button modules | Logo was full size, button unstyled |
| `package.json` | `hs cms upload`, `hs cms watch`, `hs account auth` | New CLI removed `hs upload` and `hs init` |

**Rules to remember when adding fields:** never name a field `name`, `body`, `label` or `type`; use `text` + `allow_new_line` for multi-line text.

---

## 3. Finish the website (in HubSpot)

### a. Replace the demo content
The modules still contain sample "Lumen" text. On each page:
- **Hero:** your headline, description, two buttons and an image (the image starts empty).
- **Features, pricing, testimonials, FAQ:** your real services, prices and quotes. Delete sections you don't need.
- **Button links:** change `#demo` / `#pricing` to real pages, e.g. `/pricing` or `/contact`.

### b. Logo and favicon
- **Settings (⚙️) → Content → Brand** (or Account Defaults → Branding): upload `vishwa-logo.png` as the logo and `favicon.png` as the favicon.
- In the page editor, click the header logo → **custom logo** → `vishwa-logo.png`, alt text "Vishwa Enterprises". Use `vishwa-logo-white.png` on dark backgrounds.

### c. Menu
**Settings → Content → Navigation Menus → Default**: link only pages that exist, for example:
- Home → `/` (or `/module-kit`)
- Pricing → `/pricing`
- Contact → `/contact` (after step e)

### d. Home page
Open the `module-kit` page → **Settings** → clear the URL slug so it becomes the home page at `/`.

### e. Contact page
1. **Marketing → Forms → Create form** (name, email, company, message).
2. **Create → Website page** → template **Module Kit · Contact**, URL `/contact`.
3. In the contact form module, choose your form.

### f. SEO settings (each page)
Page editor → **Settings**: page title, meta description, featured image (used in link previews).
**Settings → Account Defaults**: set the company name so the footer reads "© 2026 Vishwa Enterprises".

### g. Theme look
Page editor → **Theme settings** (palette icon): colours, fonts, max width, section spacing, corner radius. One change updates every module.

---

## 4. No domain? That's fine

You can keep using the free address `248210093.hs-sites-na2.com`. It works, is secure (https) and can be shared anywhere: CV, LinkedIn, portfolio.

Things to know:
- The free address may not show up well in Google search. Share the link directly instead.
- You can connect a domain any time later (**Settings → Domains & URLs**) without rebuilding anything. Check whether your HubSpot plan allows custom domains first.

---

## 5. Save your work to GitHub

```powershell
git add .
git commit -m "Describe what you changed"
git push
```

Never commit `hubspot.config.yml` or any personal access key. If a key is ever pasted somewhere public, regenerate it at https://app.hubspot.com/l/personal-access-key and run `npm run auth` again.

---

## 6. Troubleshooting

| Message | Fix |
| --- | --- |
| `Did you mean hs cms upload?` | Use the `npm run` scripts in this project (already updated) |
| `You are using our new global configuration…` | Use `npm run auth` (`hs account auth`), not `hs init` |
| `field name cannot be 'X'` | Rename that field in `fields.json` **and** in `module.html` |
| `'unknown' is not a valid field type` | A field type HubSpot doesn't have; check the type in `fields.json` |
| Upload fails but doesn't say which module | Upload modules one at a time: `npx hs cms upload src/modules/hero.module hubspot-module-kit/modules/hero.module` |
| Changes don't show | Hard refresh (Ctrl+F5); check `npm run watch` is running |
