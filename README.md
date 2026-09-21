# Pieter van Doorn Producties — onepager

Eén statische pagina (`index.html`) voor het foto- en videowerk van Pieter van Doorn.
Geen build-stap, geen dependencies: HTML, CSS en JS in één bestand, plus losse beelden.

```bash
python3 -m http.server 8000   # open http://localhost:8000
```

## Opbouw van de pagina

De volgorde volgt de vragen die een bezoeker in zijn hoofd heeft, in die volgorde:

| # | Sectie | Beantwoordt |
| --- | --- | --- |
| 1 | Hero | Wie ben je, wat doe je, wat kan ik nu doen |
| 2 | Contactsheet | Is dit het soort beeld dat ik zoek? (filter per opdrachtsoort) |
| 3 | Wat ik maak | Doe je mijn type opdracht? |
| 4 | Over Pieter | Wil ik een dag met deze persoon optrekken? |
| 5 | Hoe het gaat | Wat gebeurt er als ik ja zeg? |
| 6 | Wat het kost | Kan ik dit betalen? |
| 7 | Vragen | Mijn laatste twijfel |
| 8 | Contact | Aanvraag versturen |

De hoofd-CTA (*Plan een kennismaking*) staat in de header, in de hero, bij elk
tariefpakket en onderaan — steeds met hetzelfde label, en op elk schermformaat
(375 t/m 1440px) zichtbaar zonder te scrollen.

## Design

- **Toonverloop** — donker (hero, werk) → papier (over, werkwijze, tarieven, vragen)
  → donker (contact). Het lichte deel staat precies waar mensen lezen en beslissen.
- **Kleur** — `#14100E` warm donker, `#F4EFE7` bot, `#F2A63B` tungsten (alleen CTA's),
  `#E6E2D8` papier, `#1B1815` inkt, `#4A6361` slate. Alles als CSS-variabele bovenin `<style>`.
- **Typografie** — Fraunces (koppen, variabel met SOFT/WONK) + Schibsted Grotesk (tekst),
  beide via Google Fonts met een fallback-stack.
- **Signature** — de contactsheet: beelden op een vel met een genummerde filmrand, en een
  vetpotloodring die over een beeld heen getrokken wordt als je erover gaat. Twee beelden
  staan permanent aangekruist als "selectie".
- **Motion** — GSAP (cdnjs, vastgezet op 3.12.5). Eén georkestreerd moment: de belichting
  van de hero. Verder alleen een ingetogen stagger op de contactsheet en de tarieven.
  Alles zit in `gsap.matchMedia()`, dus bij `prefers-reduced-motion` draait er niets en
  blijft alle inhoud zichtbaar. Zonder JS werkt de pagina ook gewoon.

## Getest

Headless Chromium op 375 / 768 / 1440px: 0 errors. Gecontroleerd: geen horizontale
overflow, contrast ≥ 4.5:1, tikdoelen ≥ 44px, zichtbare focus, koppenvolgorde,
toegankelijke namen op alle knoppen en links.

Functioneel getest: filters, lightbox (openen, Escape, focus terug naar de tegel),
formuliervalidatie, mobiel menu, `prefers-reduced-motion` en de pagina zonder JavaScript.

## ⚠ Dit moet je nog vervangen voordat de site live gaat

1. **Alle beelden.** `assets/img/*.svg` zijn plaatshouders — abstracte composities in de
   juiste kleuren, geen foto's. Zet er je eigen werk voor in de plaats (`.webp`, ca.
   1600–2000px breed) en pas per tegel `src`, `alt`, `width`, `height` en `data-full` aan
   (`data-full` is het beeld dat de lightbox groot laat zien). Ook `pieter.svg` en
   `hero-frame.svg`. De `alt`-teksten beschrijven nu een bedachte foto: herschrijf ze naar
   wat er écht op staat.
2. **Titels bij de beelden.** `data-title` en `data-meta` (en de naam in de tegel) zijn
   verzonnen opdrachten — Nina & Joost, Landgoed Velder, enzovoort. Vervang door echte.
3. **Tarieven.** €295 / €1.450 / €695 zijn marktconforme voorbeelden, geen vastgestelde
   prijzen. Zet je eigen bedragen erin, ook de €895 voor film en de €0,29 per kilometer.
4. **Leveringsbeloftes.** 450–700 foto's, voorproefje binnen 48 uur, galerij binnen drie
   weken, films binnen vier, aanbetaling 25%: aannames. Zet ze gelijk aan wat je echt doet
   — ze staan zowel bij *Wat ik maak*, *Hoe het gaat*, de tarieven als in de FAQ.
5. **Contactgegevens.** `hallo@pietervandoornproducties.nl` en `06 12 34 56 78` staan in de
   contactsectie. De social-links in de footer wijzen nog naar de homepages van Instagram
   en Vimeo.
6. **"Nog drie data vrij in het najaar"** in de hero — alleen laten staan als het klopt.
7. **Reviews.** Er staan er geen op de pagina, omdat ik ze niet voor je ga verzinnen. In de
   HTML staat vlak boven de contactsectie een uitgecommentarieerd blok klaar: zet er drie
   echte citaten in (met naam en opdracht) en haal de comment-tags weg. Van alles op deze
   lijst levert dit meestal de meeste extra aanvragen op.
8. **Bedrijfsgegevens.** KvK, btw-nummer, algemene voorwaarden en privacyverklaring
   ontbreken nog; die horen in de footer.
9. **Domein.** De `canonical`- en `og:`-tags wijzen naar
   `https://www.pietervandoornproducties.nl/`.

## Het formulier aansluiten

Het formulier valideert nu alleen in de browser en verstuurt nog niets. Kies er één:

- **Formspree / Formsubmit / Basin** — zet `action="https://formspree.io/f/JOUW_ID"` en
  `method="post"` op het `<form>`-element.
- **Eigen backend** — vervang in het blok *contactformulier* de succesmelding door een
  `fetch()` naar je eigen endpoint.
- **Mailto** — snelste tussenoplossing, maar opent de mailclient van de bezoeker.

## Publiceren

Statisch, werkt op elke host. Via GitHub Pages: repo-instellingen → *Pages* → branch
kiezen, map `/ (root)`. Eigen domein: een `CNAME`-bestand met het domein erin.

## Oude pagina's

`werk.html`, `over-mij.html`, `tarieven.html` en `contact.html` zijn de vorige
meerdere-pagina-versie, met `css/style.css` en `js/main.js`. Ze staan er nog en werken op
zichzelf, maar er linkt niets meer naartoe. Weggooien kan zonder gevolgen voor de
onepager — zeg het als je dat wil, dan ruim ik ze op.
