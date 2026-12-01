// WHAT WE DO — the homepage's eight service cards (owner brief 2026-08-24, §5).
//
// `benefit` is the card FRONT (name + one sentence over the photo). Owner-supplied copy, applied
// verbatim 2026-09-18 — it replaced the shorter fragments written here in August. `body` is the
// hover overlay and was not part of that edit.
//
// ORDER IS SPECIFIED AND LOAD-BEARING: James Hardie sits directly beside Siding, as requested.
// Body copy is TWO TIGHT sentences per card (~25 words — trimmed 2026-08-25 after the longer
// versions overflowed the hover overlay on screen), unique per card, written to rank on the
// service term plus
// expertise language — the substance ported from the live pages, the prose written fresh because
// the live prose leans on gated claims and the banned voice. NOT one sentence with the noun
// swapped; that is the exact failure the rebuild exists to fix.
//
// ── PHOTOS, AND WHY FIVE OF EIGHT ARE PLACEHOLDERS ───────────────────────────────────────────
//
// The brief's source order: (1) Contractors Cloud jobs — none pulled yet; (2) the live WordPress
// uploads — scraped 2026-08-24, and the live site turned out to hold only THREE real project
// photographs total (everything else is icons, partner marks and one stock office photo);
// (3) an obvious placeholder, registered in MISSING_ASSETS.md. So three cards carry real
// photos with their live filenames kept for provenance, and five carry the deliberate
// placeholder. No stock photography that could read as a Coldstream job — that rule outranks
// having a photo.
//
// `photo: null` renders /photos/placeholder-project.svg. A real photo is { base, w, h, alt } and
// resolves to /photos/live/{base}.avif|.webp|.jpg — three formats, generated at import time by
// scripts (sharp), committed like every other binary asset.

export const WHAT_WE_DO = [
  {
    key: "residential-roofing",
    label: "Roof Replacement and Repair",
    benefit: "Expert roof replacement and repairs designed to protect your home for years to come",
    body: "Architectural asphalt and impact-resistant roofs, replaced and repaired. Specified after a thorough inspection (never from a photo) and backed by industry-leading warranties.",
    href: "/roofing/",
    subs: [
      { label: "Roof replacement", href: "/roofing/replacement/" },
      { label: "Roof repair", href: "/roofing/repair/" },
      { label: "Storm damage", href: "/storm-damage/" },
    ],
    photo: {
      base: "Coldstream_Exteriors_Roofing_Installer-1024x606",
      w: 900, h: 533,
      alt: "New architectural shingle roof installed by Coldstream Exteriors",
    },
  },
  {
    key: "storm-damage",
    label: "Storm Damage Restoration",
    benefit: "Complete storm damage restoration with thorough inspections, documentation, and quality repairs",
    body: "Hail and wind damage documented the way an insurance adjuster needs it, then repaired across roofing, siding and gutters. Active leaks get same-day or next-day attention.",
    href: "/storm-damage/",
    subs: [
      { label: "Roof repair", href: "/roofing/repair/" },
      { label: "Free inspection", href: "/free-estimate/" },
    ],
    // Coldstream's own gallery photo (live site, /cincinnati/gallery/, imgi_18_IMG-4463): a roof
    // mid-replacement, underlayment down. Pulled 2026-09-10; graded (exposure, warmth, contrast
    // only) via Higgsfield gpt_image_2, checked side by side before it replaced anything.
    photo: {
      base: "roof-replacement-underlayment-1024x600",
      w: 1024, h: 600,
      alt: "Coldstream crew mid-way through a roof replacement, new underlayment down before the shingles",
    },
  },
  {
    key: "siding",
    label: "Siding",
    benefit: "Professional fiber cement and vinyl siding installation to improve your home’s look and protection",
    body: "Fiber cement and vinyl siding, fitted over a drainage plane that sheds water. The old cladding comes off, so the sheathing gets inspected before anything new goes on.",
    href: "/siding/",
    subs: [
      { label: "James Hardie", href: "/siding/james-hardie-siding/" },
      { label: "Vinyl siding", href: "/siding/vinyl-siding/" },
      { label: "Stone veneer", href: "/siding/stone-veneer/" },
    ],
    photo: {
      base: "Cincinnati-siding-1-1024x771",
      w: 900, h: 678,
      alt: "Completed siding installation by Coldstream Exteriors",
    },
  },
  {
    key: "james-hardie",
    label: "James Hardie Siding",
    benefit: "James Hardie siding expertly installed to manufacturer specifications for lasting performance",
    body: "James Hardie fiber cement siding installed to Hardie's own specification: clearances, flashed joints, sealed edges. Fire-resistant, impact-tough, and it holds its finish.",
    href: "/siding/james-hardie-siding/",
    subs: [
      { label: "All siding", href: "/siding/" },
      { label: "Vinyl alternative", href: "/siding/vinyl-siding/" },
    ],
    // The Columbus James Hardie project already on the Hardie pages (data/projects.js, with its
    // consent note). Same file, graded 2026-09-10 like the rest of the grid.
    photo: {
      base: "hardie-columbus-front-1400x1050", dir: "projects",
      w: 1400, h: 1050,
      alt: "Two-story Columbus-area home with new James Hardie fiber cement siding in slate blue",
    },
  },
  {
    key: "vinyl-siding",
    label: "Vinyl Siding",
    benefit: "Quality vinyl siding installation that provides lasting protection and a clean, finished look",
    body: "Vinyl siding hung so it moves with the weather instead of buckling against it. It is the economical way to re-side a whole elevation, over an inspected water barrier.",
    href: "/siding/vinyl-siding/",
    subs: [
      { label: "All siding", href: "/siding/" },
      { label: "James Hardie", href: "/siding/james-hardie-siding/" },
    ],
    // Real Coldstream photograph from the live homepage; the siding MATERIAL in it is not
    // verified as vinyl, so the alt claims the work, not the product. Flagged in
    // MISSING_ASSETS.md for replacement by a verified vinyl job from the Contractors Cloud pull.
    photo: {
      base: "415775438-848354917293152-631252259915544195-n-1",
      w: 900, h: 675,
      alt: "Re-sided home with new lap siding by Coldstream Exteriors",
    },
  },
  {
    key: "windows",
    label: "Replacement Windows",
    benefit: "Replacement windows professionally measured and installed for a proper fit and improved efficiency",
    body: "Insert and full-frame replacement windows, measured opening by opening. Low-E glass and proper flashing decide the performance, and we go through the label with you.",
    href: "/windows/",
    subs: [
      { label: "Free estimate", href: "/free-estimate/" },
      { label: "Where we work", href: "/service-areas/" },
    ],
    // Coldstream's own gallery photo (live site, /cincinnati/gallery/, imgi_17_C6037B0F…): a new
    // white replacement window set in a stone wall. Portrait; the card crops it centre.
    photo: {
      base: "window-stone-wall-768x1024",
      w: 768, h: 1024,
      alt: "New white replacement window installed in a stone-clad wall by Coldstream Exteriors",
    },
  },
  {
    key: "gutters",
    label: "Seamless Gutters",
    benefit: "Custom seamless gutters formed on site to provide reliable drainage and protect your home",
    body: "Seamless gutters roll-formed on site and sized to the roof draining into them, with downspouts where the water needs to go. Guards fitted to what your trees drop.",
    href: "/gutters/",
    subs: [
      { label: "Free estimate", href: "/free-estimate/" },
      { label: "Storm damage", href: "/storm-damage/" },
    ],
    // Coldstream's own photo (live site, /cincinnati/, Gutter-Installation.webp): a new seamless
    // gutter and fascia run at the roof edge.
    photo: {
      base: "gutter-installation-1200x847",
      w: 1200, h: 847,
      alt: "New seamless gutter and fascia installed along a roof edge by Coldstream Exteriors",
    },
  },
  {
    key: "commercial-roofing",
    label: "Commercial Roofing",
    benefit: "Commercial roofing solutions for flat and low-slope buildings, from repairs to full replacement",
    body: "TPO, EPDM and coating systems for flat and low-slope buildings (multi-family, HOA and commercial). Restoration where the membrane has life left, replacement where it does not.",
    // Straight into Cincinnati: the one market running commercial (owner, 2026-08-27).
    href: "/cincinnati/commercial-roofing/",
    subs: [
      { label: "Free assessment", href: "/free-estimate/" },
    ],
    // Coldstream's own gallery photo (live site, /cincinnati/gallery/, imgi_41_Commmercial-1): a
    // drone view of a flat commercial roof.
    photo: {
      base: "commercial-flat-roof-aerial-1024x689",
      w: 1024, h: 689,
      alt: "Aerial view of a flat commercial roof completed by Coldstream Exteriors",
    },
  },
];
