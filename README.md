# Crepe & Cup website

Two pages (`index.html`, `menu.html`) in plain HTML, CSS and a little JavaScript. No build step.

**Preview:** download the folder and double-click `index.html`.
**Publish:** upload the folder to any web host (GitHub Pages works as is).

## Confirm before going live

- **Hours** (9:30 am to 10 pm daily). Uber Eats shows a 9:45 pm close; a newspaper piece reported a 7:30 am opening.
- **Phone** (343-364-5959). Taken from the old site; other listings differ.
- **Drink menu and prices** were copied from crepeandcup.ca/menu. That page also lists a "New item" at $0.00,
  which is left out here. Remove it on the live site.
- **Crêpes, waffles and smoothies.** The old site still calls crêpes and waffles "coming soon". Their items, the
  smoothie flavours and the $6.99 starting price need your sign-off. Items marked "Ask in-store" need prices.
- **Delivery.** Uber Eats recently showed pickup only; the button says "pickup / delivery".
- **Photos.** The shake, crêpe, matcha and smoothie pictures came from your current site (their file names
  suggest they were AI-generated). The rest are free stock from Unsplash. Real photos of your food and counter
  would be the biggest improvement left.

## Editing

| To change | Edit |
|---|---|
| Hours, phone, email, order link, social links, rating | `js/site-config.js` |
| Menu items and prices | `menu.html` |
| Home page text and favourite prices | `index.html` |
| Colours and fonts | top of `css/styles.css` |
| TikTok videos | the "tiktok" section of `index.html`: each slide has a video number, link and cover picture (`assets/img/tiktok-*.webp`) |
| Opening animation | `js/intro.js`. Plays once per visit; add `?intro` to the address to replay it |

Each page also holds a backup copy of the hours, phone and order link, so for a permanent change,
search the `.html` files for the old value too. The header and footer appear in both pages.

The `.html` files load the CSS and scripts with a `?v=` tag. After editing one of those files, change its tag
(any new letters or numbers), or visitors may see the old version for about 10 minutes.

## Photos

Photos are in `assets/img`, each in a few sizes. To replace one, save yours under the same names and
shape, then update its `alt` text. Most are 4:5 (portrait), including the main photo `hero-*`.
`friends-*` and `cold-*` are 5:4. `og.jpg` (1200×630) is the preview shown when the site is shared.
[squoosh.app](https://squoosh.app) resizes and converts to WebP for free.

## Google rating

The rating is in the page's business data. Google doesn't show stars for ratings a business marks up
on its own site, and its guidelines discourage it. To remove it, delete `aggregateRating` in
`index.html` and the matching line in `js/main.js`.

## Credits

Stock photos: [Unsplash](https://unsplash.com/license). Fonts: Bricolage Grotesque and Instrument Sans (SIL Open Font License).
