# Pieter van Doorn — foto, video & web

Statische website voor Pieter van Doorn, foto- en videograaf uit Best die ook websites bouwt.
Geen build-stap, geen dependencies: pure HTML, CSS en JavaScript.

## Pagina's

| Pagina | Bestand | Inhoud |
| --- | --- | --- |
| Home | `index.html` | Grote hero met tekst eroverheen, diensten, uitgelicht werk, werkwijze, over-mij-teaser, tarieven-teaser, reviews, CTA |
| Werk | `werk.html` | Portfolio met filters per categorie en een lightbox |
| Over mij | `over-mij.html` | Verhaal, uitgangspunten, feiten, uitrusting en tijdlijn |
| Tarieven | `tarieven.html` | Pakketten per discipline (tabs), losse opties, voorwaarden en FAQ |
| Contact | `contact.html` | Contactgegevens en formulier |

## Lokaal bekijken

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Of open `index.html` gewoon in je browser.

## Structuur

```
.
├── index.html, werk.html, over-mij.html, tarieven.html, contact.html
├── css/style.css      # design tokens + alle styling
├── js/main.js         # navigatie, filters, lightbox, tabs, FAQ, formulier
└── assets/
    ├── favicon.svg
    └── img/           # tijdelijke placeholder-beelden (SVG)
```

## Design

- **Kleur** — warm off-white (`#FBFAF8`) en zand (`#F2EDE5`) als basis, inkt (`#14161A`) voor tekst,
  diep petrol (`#0F6F63`) als accent en `#0E1013` voor de donkere secties. Alle waarden staan als
  CSS-variabelen bovenin `css/style.css`.
- **Typografie** — Space Grotesk voor koppen, Archivo voor lopende tekst (Google Fonts).
- **Toegankelijkheid** — skip-link, zichtbare focus, contrast ≥ 4.5:1, tikdoelen ≥ 44px,
  `prefers-reduced-motion` wordt gerespecteerd, lightbox en tabs zijn met het toetsenbord te bedienen.
- **Responsive** — getest op 375, 768, 1024 en 1440px.

## Nog invullen (placeholders)

Alles hieronder is voorbeeldinhoud. Vervang het voordat de site live gaat:

1. **Beelden** — `assets/img/*.svg` zijn tijdelijke placeholders. Zet er eigen foto's voor in de plaats
   (bij voorkeur `.webp`, ca. 1600–2000px breed) en pas de `src`, `alt`, `width` en `height` aan.
   In `werk.html` staat per tegel ook `data-full` (het beeld in de lightbox) en `data-title`/`data-meta`.
2. **Contactgegevens** — `hallo@pietervandoorn.nl` en `06 12 34 56 78` staan in de footer van elke
   pagina, in `contact.html` en in `js/main.js`. Ook de social-links (`href="#"`) moeten nog gevuld.
3. **Reviews** — de drie citaten op de homepage zijn voorbeeldteksten met "Klantnaam" als bron.
   Vervang ze door echte reviews, of haal de sectie weg.
4. **Cijfers en tijdlijn** — de statistieken in de hero (10 jaar, 250+ reportages, 40+ websites), de
   uitrusting en de jaartallen in de tijdlijn op `over-mij.html` zijn aannames.
5. **Tarieven** — de bedragen in `tarieven.html` (en de teaser op de homepage) zijn marktconforme
   voorbeelden, geen vastgestelde prijzen.
6. **Bedrijfsgegevens** — KvK- en btw-nummer, algemene voorwaarden en een privacyverklaring staan er
   nog niet in; die horen in de footer thuis.
7. **Domein** — de `canonical`- en `og:`-tags verwijzen naar `https://www.pietervandoorn.nl/`.

## Contactformulier aansluiten

Het formulier valideert nu alleen in de browser en verstuurt nog niets. Kies één van deze opties:

- **Formspree / Formsubmit / Basin** — zet `action="https://formspree.io/f/JOUW_ID"` en `method="post"`
  op het `<form>`-element en verwijder `novalidate` als je op de browservalidatie wil leunen.
- **Eigen backend** — vervang in `js/main.js` (blok "Contactformulier") de succesmelding door een
  `fetch()` naar je eigen endpoint.
- **Mailto** — snelste tussenoplossing: `action="mailto:hallo@pietervandoorn.nl" method="post"
  enctype="text/plain"`.

## Publiceren

De site is statisch en werkt op elke host. Via GitHub Pages: repo-instellingen → *Pages* →
branch selecteren, map `/ (root)`. Bij een eigen domein: `CNAME`-bestand toevoegen met het domein.

## Design-skills

De opzet van deze site is gemaakt met twee skills uit
[`ui-ux-pro-max-skill`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) (MIT), die in
`.claude/skills/` staan:

- `ui-ux-pro-max` — doorzoekbare database met stijlen, kleurpaletten, fontcombinaties en UX-richtlijnen.
  Gebruik: `python3 .claude/skills/ui-ux-pro-max/scripts/search.py "portfolio fotografie" --design-system`
- `ui-styling` — shadcn/ui, Tailwind en visuele designpatronen.
