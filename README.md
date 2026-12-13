# Ristorante Europa

A React and Vite site for the restaurant in Herbolzheim, available in German, English, Italian and French. The visual design combines the original lettering with black ink illustrations, wine-red typography, an ivory paper texture and deep green for the kitchen section, interactive accents and legal footer. The transparent pen sketch is based on the restaurant's own [photograph of the terrace in Herbolzheim](https://static.wixstatic.com/media/63cf32_14238858716a406ca97ea51bc369112b~mv2.jpg).

## Local preview

Use Node 22.20 or a compatible newer version. The development server starts with the commands below.

```sh
npm ci
npm run dev
```

Run `npm run build` to generate the static site in `dist/` and `npm run preview` to test the built version. The screenshots show the production build.

| Page | Desktop | Mobile |
| --- | --- | --- |
| Home | [Poster](preview/desktop.jpg) · [Full page](preview/home-full-desktop.jpg) | [Poster](preview/mobile.jpg) · [Full page](preview/home-full-mobile.jpg) |
| Falling spaghetti | [Heart detail](preview/heart-desktop.jpg) · [Desktop motion](preview/spaghetti-desktop.mp4) | [Heart detail](preview/heart-mobile.jpg) · [Mobile motion](preview/spaghetti-mobile.mp4) |
| Language selector | [Desktop](preview/languages-desktop.jpg) · [Hover](preview/green-hover.jpg) | [Mobile](preview/languages-mobile.jpg) |
| Translations | [English](preview/en-desktop.jpg) | [Italian](preview/it-mobile.jpg) · [French menu](preview/fr-menu.jpg) |
| Speisekarte | [Menu](preview/menu-desktop.jpg) | [Menu](preview/menu-mobile.jpg) |
| Navigation and categories | | [Navigation](preview/navigation-mobile.jpg) · [Categories](preview/categories-mobile.jpg) |
| Unsere Geschichte | [Terrace](preview/geschichte.jpg) · [Watercolor reveal](preview/watercolor-desktop.mp4) | [Terrace](preview/geschichte-mobile.jpg) · [Watercolor reveal](preview/watercolor-mobile.mp4) |
| Aus unserer Küche | [Gallery](preview/kitchen-desktop.jpg) | [Gallery](preview/kitchen-mobile.jpg) · [Scroll recording](preview/kitchen-mobile.mp4) |
| Reviews | [Desktop](preview/reviews-desktop.jpg) · [Star hover](preview/reviews-hover.jpg) | [Mobile](preview/reviews-mobile.jpg) |
| Footer | [Contact and legal links](preview/footer-desktop.jpg) | [Legal links](preview/footer-mobile.jpg) |

One end of a spaghetti strand stays attached to the pasta on the waiter’s tray. As the reader scrolls, the free end drops past his shoe and loops into a heart above the restaurant illustration. On phones, it follows the right margin beside the family story and lands on a plate at the top of La cucina. On larger screens, [Spaghetti.jsx](src/Spaghetti.jsx) guides it between the kitchen photos and the menu, then onto the plate above the reviews. Scrolling back up reverses the motion. With reduced motion enabled, the plate stays in place and the moving strand is omitted.

The terrace starts as an ink sketch. When a quarter of the illustration is visible, washes of wine red and green spread underneath the lines over 2.4 seconds. The animation resets only after the artwork leaves the viewport. With reduced motion enabled, the finished watercolor appears immediately.

The kitchen photographs fan out with scrolling in browsers that support scroll-driven animations. The full stack is visible without motion when reduced motion is enabled or the browser does not support this feature. Choosing a dish preserves the reader's scroll position.

## Languages

German is the default. The language selector in the header and mobile navigation remembers a guest's choice in browser storage under `europa.language`. An explicit language in a link takes priority over that preference. For example, `/?lang=en` opens the English homepage and `/speisekarte/?lang=fr&karte=pizza` opens the pizza section in French. Links also work when browser storage is unavailable.

All translations ship with the site. JavaScript updates the document language, title and description when the language changes.

- `src/siteCopy.js` contains the homepage, navigation, footer and shared labels.
- `src/menuCopy.js` supplies the menu controls and messages. `src/menuData.js` matches translations to the original wording in `src/menu.json` and `src/additives.json`. When changing source wording, update the matching English, Italian and French entries. Edit prices, item numbers and additive codes in the source data only.
- `src/panelCopy.js` contains the reservation information, event form, validation messages, email drafts and legal notices.

## Hosting

Serve the contents of `dist/` at the root of the domain over HTTPS. The public build contains no API credentials, remote embeds, analytics scripts or external font requests. Keep the directory structure intact. The menu lives at `/speisekarte/`, with its own `speisekarte/index.html`. Static hosts should serve directory index files and redirect `/speisekarte` to `/speisekarte/`. The previous `/#speisekarte` link also redirects to this page. Each course has a direct link, such as `/speisekarte/?karte=pizza`.

For legacy URLs including `/events` and `/impressum`, configure the host to fall back to the root `index.html` for paths that don't match a file or directory.

## Content

- The [original homepage](https://www.ristorante-europa.com/) supplied the logo, venue details, family history, guest comments and three food photographs. The House favourites gallery uses [AI-generated images based on those photos](ARTWORK.md#house-favourites).
- The [restaurant menu](https://www.ristorante-europa.com/speisekarte) supplied 147 entries in `src/menu.json`, with 138 listed prices and nine unpriced recommendations. The searchable page displays six categories, with a custom picker and search button on small screens. `src/additives.json` contains the numbered legend. Update these files when the menu changes.
- The restaurant accepts reservations and takeaway orders by phone. The [event inquiry](https://www.ristorante-europa.com/events) has been adapted to prepare a draft for the guest's email app. Guests can also copy the draft into webmail. Only the guest's email client sends messages.
- Contact links, dish image names and reviewer names live in `src/details.js`. Localised dish summaries and reviews are in `src/siteCopy.js`. The opening hours and business metadata also appear in `index.html`.

## Before publication

- Confirm the owner's surname. The existing [Impressum](https://www.ristorante-europa.com/impressum) says Jahi Emeri, while the [privacy notice](https://www.ristorante-europa.com/datenschutzerkl%C3%A4rug) says Jahi Imeri. The new legal pages follow the imprint. The family story uses Imeri.
- The source homepage's animation shows 2010. The design follows its written account of the brothers taking over in 2003.
- Confirm current prices, ingredients, additive descriptions and hours with the restaurant. The pizza photo on the homepage shows rocket and is paired here with Pizza Rucola, item 88, in place of the old photo caption.
- Review the translated privacy notices in `src/panelCopy.js` against the chosen hosting arrangements and retention practices. The previous site named Framer as its host.

No domain, public hosting or email service was changed.
