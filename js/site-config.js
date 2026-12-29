/* =====================================================================
   CREPE & CUP: EASY SETTINGS
   ---------------------------------------------------------------------
   Change hours, phone, links and rating HERE and every page updates.

   Rules:
   - Keep the quotes and commas exactly as they are.
   - Times use the 24-hour clock:  "09:30" = 9:30 AM, "22:00" = 10:00 PM.
   - Leave a value as "" to hide it on the website.

   (Menu items and prices are edited directly in menu.html.)
   ===================================================================== */

window.SITE = {

  /* ---------- HOURS ----------
     For a closed day write:  sun: null,                                */
  hours: {
    mon: ["09:30", "22:00"],
    tue: ["09:30", "22:00"],
    wed: ["09:30", "22:00"],
    thu: ["09:30", "22:00"],
    fri: ["09:30", "22:00"],
    sat: ["09:30", "22:00"],
    sun: ["09:30", "22:00"]
  },
  timeZone: "America/Toronto",

  /* Holiday or exam-season note shown under the hours. "" = no note.    */
  hoursNote: "",

  /* ---------- CONTACT ---------- */
  phone: "343-364-5959",
  email: "",                       // e.g. "hello@crepeandcup.ca"

  /* ---------- ONLINE ORDERING ----------
     The first link is used by every "Order" button on the site.
     To add DoorDash or Skip, fill in its url.                          */
  orderLinks: [
    { name: "Uber Eats", url: "https://www.ubereats.com/ca/store/crepe-&-cup/5mIxSCQdReK3pjx8c-CZ3g" },
    { name: "DoorDash", url: "" },
    { name: "SkipTheDishes", url: "" }
  ],

  /* ---------- SOCIAL MEDIA (full web addresses) ---------- */
  social: {
    tiktok: "https://www.tiktok.com/@crepe.cup3",
    instagram: "",                 // e.g. "https://www.instagram.com/yourhandle"
    facebook: ""                   // e.g. "https://www.facebook.com/yourpage"
  },

  /* ---------- GOOGLE RATING ---------- */
  rating: { value: "4.8", count: 167 }
};
