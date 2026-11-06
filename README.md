# Rockhill

Marketing site for **Rockhill Event Center**, Homagama — weddings, homecoming
ceremonies and corporate events with in-house catering.

Static HTML, CSS and vanilla JavaScript. No build step.

## Structure

| path | contents |
| --- | --- |
| `index.html` | the whole page — hero, venue sections, gallery, enquiry form |
| `css/styles.css` | layout, type and responsive rules |
| `js/main.js` | navigation, scroll behaviour, gallery and form handling |
| `.github/workflows/pages.yml` | deploys the site to GitHub Pages |

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Any static server works; opening `index.html` directly also renders it, though
the Pages deploy serves it from the repository root.

## Deploy

Push to `main`. The Pages workflow publishes the site.

## Editing content

Copy, images and contact details live directly in `index.html`. The placeholder
text in the hero (the `____` for founding year) is intentional and needs the real
date before this is treated as final.
