/* ============================================================
   EDIT EVERYTHING HERE. Every page (Home, Work, Commissions, About)
   builds itself from this one file.
   ============================================================ */
var STATUS = "open";   // <-- the one word to flip: "open" or "closed"

var SITE = {
  name:  "Donovan",
  pitch: "Custom pencil portraits, digital art, and logos",
  // Optional: a picture of you (a self-portrait or a photo at your desk).
  // Put the file in the art/ folder and write its name here, e.g. photo: "artist.jpg".
  photo: "",
  bio:   "I am a self taught artist who has been sketching for years. My speciality are physical portraits done with pencil, but I also enjoy character art, digital art, as well as logos.",
  // Google Form: Send > the <> tab > copy the src="..." link from the iframe code (ends in ?embedded=true)
  formUrl: "https://docs.google.com/forms/d/e/1FAIpQLScTRkI-VNCW_jTd8Kw-rAlUD8RuvT38UtnjmmoHxGm-6Lxkow/viewform?embedded=true"
};

// The note about which projects you take on. Shown on Home, Commissions and About.
var VISION = {
  title: "Commissions that fit my vision",
  text:  "I only take on commissioned projects that align with my artistic vision. That lets me give every piece my full attention. If you're not sure your idea is a fit, send a request and I'll let you know."
};

// The menu. To add a page later (for example Prints), add a line here and make the page file.
var NAV = [
  { id: "home",        label: "Home",        href: "index.html" },
  { id: "work",        label: "Work",        href: "work.html" },
  { id: "characters",  label: "Characters",  href: "characters.html" },
  { id: "commissions", label: "Commissions", href: "commissions.html" },
  { id: "about",       label: "About",       href: "about.html" }
];

// Home page: the big pictures at the top (one or two file names from GALLERY below) and the three featured pieces.
var HOME = {
  hero: ["portrait-01.jpg", "portrait-03.jpg"],
  featured: ["portrait-04.jpg", "digital-02.jpg", "logo-04.jpg"]
};

// A few quick facts shown beside the bio on the About page.
var FACTS = [
  ["Specialty", "Pencil portraits"],
  ["Also", "Digital art, character art, logos"]
];

// Pencil portrait price grid (one person, personal use). Add a size by adding a line.
var PORTRAIT_SIZES = [
  { size: "8.5 x 11 in", price: "$150" },
  { size: "11 x 14 in",  price: "$250" }
];

// One line about each kind of work, shown on the Home page.
var GROUPS = ["Portraits", "Digital art", "Logos", "Character art"];
var CHARACTER_GROUP = "Character art";   // shown on its own Characters page, not on the Work page
var GROUP_INFO = {
  "Portraits":   { kind: "Pencil portrait", blurb: "Graphite portraits drawn from your photo." },
  "Digital art": { kind: "Digital portrait", blurb: "Head-and-shoulders portraits, drawn digitally." },
  "Logos":       { kind: "Logo design",      blurb: "A main, alternative and simplified version in every package." },
  "Character art": { kind: "Character art",    blurb: "Anime, game and other characters, drawn in pencil." }
};

// Every picture. file is in the art/ folder (a small copy named <file>-sm.jpg sits beside it).
// w and h are the picture's size, so the page can leave room for it while it loads.
var GALLERY = [
  { group: "Portraits",   file: "portrait-01.jpg", caption: "Graphite portrait, eyes closed",              w: 1200, h: 1600, sw: 600 },
  { group: "Portraits",   file: "portrait-02.jpg", caption: "Pencil portrait, long hair",                  w: 1200, h: 1600, sw: 600 },
  { group: "Portraits",   file: "portrait-03.jpg", caption: "Pencil portrait with a soda bottle",          w: 1200, h: 1600, sw: 600 },
  { group: "Portraits",   file: "portrait-04.jpg", caption: "Pencil portrait, curly hair",                 w: 1200, h: 1442, sw: 600 },
  { group: "Portraits",   file: "portrait-05.jpg", caption: "Low-angle pencil portrait",                   w: 1200, h: 1600, sw: 600 },
  { group: "Portraits",   file: "portrait-06.jpg", caption: "Close-up graphite portrait",                  w: 1200, h: 1500, sw: 600 },
  { group: "Portraits",   file: "portrait-07.jpg", caption: "Couple portrait",                             w: 1200, h: 900,  sw: 600 },
  { group: "Portraits",   file: "portrait-08.jpg", caption: "Pencil and ink portrait, cap",                w: 1200, h: 900,  sw: 600 },
  { group: "Portraits",   file: "portrait-09.jpg", caption: "Pencil portrait with watch",                  w: 1200, h: 900,  sw: 600 },
  { group: "Portraits",   file: "portrait-10.jpg", caption: "Profile portrait, hair up",                   w: 1200, h: 1600, sw: 600 },
  { group: "Portraits",   file: "portrait-11.jpg", caption: "Pencil portrait with bubbles",                w: 1200, h: 1580, sw: 600 },
  { group: "Portraits",   file: "portrait-12.jpg", caption: "Pencil portrait with flowers",                w: 1200, h: 900,  sw: 600 },
  { group: "Digital art", file: "digital-01.jpg",  caption: "Digital portrait",                            w: 1200, h: 1250, sw: 600 },
  { group: "Digital art", file: "digital-02.jpg",  caption: "Digital portrait, blue palette",              w: 1200, h: 1727, sw: 600 },
  { group: "Logos",       file: "logo-01.jpg",     caption: "Pharaoh Galactic Metals, full logo",          w: 1000, h: 1000, sw: 500 },
  { group: "Logos",       file: "logo-02.jpg",     caption: "Pharaoh Galactic Metals, separated elements", w: 1000, h: 1000, sw: 500 },
  { group: "Logos",       file: "logo-03.jpg",     caption: "Galactic Metals, stacked logo",               w: 1000, h: 1000, sw: 500 },
  { group: "Logos",       file: "logo-04.jpg",     caption: "Braids By Nauja",                             w: 1000, h: 1000, sw: 500 },
  { group: "Character art", file: "character-01.jpg", caption: "Anime swordsman, pencil",                    w: 1200, h: 1506, sw: 600 },
  { group: "Character art", file: "character-02.jpg", caption: "Anime character, back view",                 w: 1200, h: 1600, sw: 600 },
  { group: "Character art", file: "character-03.jpg", caption: "Pencil character sketch",                    w: 1184, h: 864,  sw: 592 },
  { group: "Character art", file: "character-04.jpg", caption: "Gundam Exia, pencil",                        w: 1200, h: 1698, sw: 600 }
];

// Digital art, Logos and Character art cards. The names must match the GROUPS above so the "from" price shows under each picture.
var OFFERINGS = [
  { name: "Digital art", price: "$100",  includes: ["One person, head and shoulders", "Simple background", "Anything beyond that (full body, extra people, detailed scenes) is quoted after your request"] },
  { name: "Logos",       price: "$300",  includes: ["Main logo: your full, primary design", "Alternative logo: a variation for other uses, such as a stacked or horizontal layout", "Simplified logo: a clean, minimal version for small sizes, icons and one-color use", "Final price quoted after your request, based on complexity"] },
  { name: "Character art", price: "$75", includes: ["Anime, game and other characters, drawn in pencil", "One character", "Anything beyond that (extra characters, detailed backgrounds) is quoted after your request"] }
];

// Shown in the prices section.
var REFERENCE = {
  title: "A reference photo is required",
  lines: [
    "Every commission needs a reference, so I know exactly what to draw.",
    "Pencil portraits and digital portraits need a high-quality reference: sharp, well lit and large. Send the original photo if you can, not a screenshot or a heavily compressed copy from social media.",
    "If the photo is blurry, dark or too small to show the details, I'll ask for a better one before I start."
  ]
};

var STEPS = [
  ["Request",   "Fill out the form below with what you want and a high-quality reference photo."],
  ["Quote",     "I reply by email with a price and timeline."],
  ["Deposit",   "A 50% deposit by Zelle or Cash App locks in your spot. I'll send the details once you accept the quote."],
  ["Drafts",    "You see early drafts so we're on track before the final."],
  ["Revisions", "Ask for changes. Five revisions per design are included."],
  ["Delivery",  "Final files sent after the remaining balance is paid."]
];

var TERMS = [
  "Payment: 50% up front to start, the rest when the work is complete. Zelle or Cash App.",
  "Revisions: 5 revisions per design are included. Additional revisions are $10 each.",
  "Rights: portraits, digital art and character art are for personal use. Logos include full rights to use the design, including commercial use. Commercial use of a portrait can be arranged, so ask for a quote. I keep the right to show finished work in my portfolio.",
  "Cancellations: either of us can cancel at any time. The deposit is non-refundable if you cancel after work has begun."
];
/* ============================================================ */
