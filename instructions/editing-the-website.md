# Editing the website

## Add or change a topic in a drop-down
Open `website/js/content.js`. Each category has `items`. Copy one item and change it:

```js
{
  id: "swimming",                 // unique, lowercase, no spaces
  title: "Swimming Plan",
  emoji: "🏊",
  html: `<p class="lead">Your text here…</p>`
}
```
It appears automatically in the top drop-down, on the home page card and in the Explore selectors.

Useful building blocks inside `html`:
- `<div class="grid-3"> <div class="card tint-green">…</div> … </div>` – coloured cards (tints: pink, orange, yellow, purple, blue, green, teal)
- `<table class="tbl">…</table>` – colourful table
- `<p class="tip">💡 …</p>` – tip box
- `<ul class="checks">…</ul>` – tick list

## Change targets or weights
Use **Tracker ▾ → Targets & Data** on the site, and the **Targets** sheet in Excel. Defaults are in `TASKS` at the top of `website/js/app.js`.

## Change colours
CSS variables at the top of `website/css/style.css` (`--pink`, `--orange`, …).

## After any change
1. Run `checker\check_site.ps1` – everything should say PASS.
2. Add a line to `changelog/CHANGELOG.md`.
