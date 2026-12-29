# Crepe & Cup website

A fast, mobile-first website for Crepe & Cup, 61 Division St, Kingston.
Plain HTML, CSS and a little JavaScript: no build step, no monthly framework.

**Preview it:** download the folder and double-click `index.html`.
**Publish it:** upload the whole folder to any web host (GitHub Pages works as is).

## Check these before going live

| What | What the site says now | Why to check |
|---|---|---|
| Hours | 9:30 AM – 10:00 PM daily | The Queen's Journal reported 7:30 AM opening; Uber Eats shows a 9:45 PM close. |
| Phone | 343-364-5959 | Taken from the old site. Other listings show different numbers. |
| Shakes / smoothies | $6.49–$7.49 / $5.79–$6.79 | Uber Eats lists higher prices (shakes $6.75, smoothies $6.75). |
| "Sample" menu items | Savoury crêpes, several waffles and sweet crêpes, teas, lemonades | Made-up suggestions. Confirm, edit or delete each one. |
| Large / regular sizes | The two shake and smoothie prices are labelled Regular / Large | Assumed. |
| Hot coffee drinks | Latte, cappuccino, americano, espresso | Assumed from the iced versions on Uber Eats. |
| Review highlights | Paraphrased themes, not quotes | Paste in real quotes, word for word, if you like. |
| Delivery | Button says "Pickup / Delivery" | Uber Eats recently showed pickup only. Turn delivery on there, or rename the button. |
| Photos | Free Unsplash stock photos and two drawings | Replace with your own food, shop and portrait photos. |
| Instagram, Facebook, email | Hidden | Add them in `js/site-config.js` and they appear. |

## How to edit

| To change | Edit |
|---|---|
| Hours, phone, email, order links, social links, rating | `js/site-config.js` |
| Menu items and prices | `menu.html` (instructions are in a comment near the top) |
| Home page favourite prices | `index.html`, "SIGNATURE FAVOURITES" |
| "from $6.99" in the builder | `menu.html`, "BUILD YOUR OWN" |
| Story text | `story.html` |
| Colours and fonts | top of `css/styles.css` |

The header and footer are repeated in each `.html` file, so a change there needs making in all four.

`site-config.js` updates what visitors see. The pages also contain backup copies of the hours and
phone number (and descriptions that say "open late" or "until 10 PM"), so for a permanent change,
search the `.html` files for the old value and update it too.

## Swapping a photo

Photos live in `assets/img` in a few sizes, such as `shake-480.webp`, `shake-800.webp` and
`shake-1200.webp`. Save your photo at the same names and shape (4:3 for most; the home page banner
is 3:2 for `hero-*` and 4:5 for `hero-tall-*`). [squoosh.app](https://squoosh.app) resizes and
converts to WebP for free. Then update the image's `alt="..."` description.
`assets/img/og.jpg` is the preview picture when someone shares the site.

To use a real portrait, save it as `assets/img/owner.jpg` (square) and change `owner.svg` to
`owner.jpg` in `story.html`.

## A note on the Google rating

The rating is included in the page's business data as requested. Google does not show star ratings
in search results for a business's own site using ratings gathered elsewhere, and its guidelines
discourage marking them up. If in doubt, delete `aggregateRating` from the `business-schema` block
in `index.html` and `visit.html`, and the matching line in `js/main.js` (`syncSchema`).

## Credits

Photos: [Unsplash](https://unsplash.com/license). Fonts: Nunito, DM Sans and Dancing Script
(SIL Open Font License, see `assets/fonts`). Logo and drawings made for this site.
