# Crepe & Cup website

Two pages (`index.html`, `menu.html`) in plain HTML, CSS and a little JavaScript. No build step.

**Preview:** download the folder and double-click `index.html`.
**Publish:** upload the folder to any web host (GitHub Pages works as is).

## Confirm before going live

- **Hours** (9:30 am to 10 pm daily). Uber Eats shows a 9:45 pm close; a newspaper piece reported a 7:30 am opening.
- **Phone** (343-364-5959). Taken from the old site; other listings differ.
- **Prices.** Uber Eats charges more for some items. The Regular / Large labels on the two prices are assumed.
- **Menu.** Names come from the Uber Eats listing and reviews. Hot coffees (latte, cappuccino, americano, espresso),
  and iced tea and lemonade, are assumed. Savoury crêpes are listed without fillings: add the real ones.
- **Delivery.** Uber Eats recently showed pickup only; the button says "pickup / delivery".
- **Photos** are free stock from Unsplash. Your own photos will matter more than any design change.

## Editing

| To change | Edit |
|---|---|
| Hours, phone, email, order link, social links, rating | `js/site-config.js` |
| Menu items and prices | `menu.html` |
| Home page text and favourite prices | `index.html` |
| Colours and fonts | top of `css/styles.css` |

Each page also holds a backup copy of the hours, phone and order link, so for a permanent change,
search the `.html` files for the old value too. The header and footer appear in both pages.

## Photos

Photos are in `assets/img`, each in a few sizes. To replace one, save yours under the same names and
shape, then update its `alt` text. Most are 4:5 (portrait). The main photo is `hero-*` (4:5, laptops)
and `hero-wide-*` (6:5, phones). `og.jpg` (1200×630) is the preview shown when the site is shared.
[squoosh.app](https://squoosh.app) resizes and converts to WebP for free.

## Google rating

The rating is in the page's business data. Google doesn't show stars for ratings a business marks up
on its own site, and its guidelines discourage it. To remove it, delete `aggregateRating` in
`index.html` and the matching line in `js/main.js`.

## Credits

Photos: [Unsplash](https://unsplash.com/license). Fonts: Instrument Serif and Instrument Sans (SIL Open Font License).
