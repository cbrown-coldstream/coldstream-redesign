// PROJECT SHOWCASE PHOTOS — real completed jobs, for the rotating home carousels.
//
// THE SOURCE IS NAMED PER PHOTO because that is the whole claims argument: a photo of "our work"
// is a claim, and each entry records where it came from. Two origins so far:
//
//   · live/     — the three photos scraped from the live WordPress site (round 49 finding: the
//                 live site holds only three real project photos in total).
//   · projects/ — pulled from Contractors Cloud on owner instruction (2026-08-27, "pull in our
//                 homes… in contractors cloud"). The first set is job COL2641 — a completed
//                 James Hardie re-side in the Columbus market, photos uploaded 2026-08-17 by the
//                 crew. Filenames are anonymised to market only; no customer name, street or
//                 house number appears in any caption.
//
// ⚠ CONSENT CAVEAT, ON RECORD: the Contractors Cloud pull gives us the photos, not the
// homeowner's sign-off to publish them. The gallery contract (contracts.js) requires consent per
// photo before the GALLERY ships; the owner directed these into the showcase now. Staging is
// noindex. Before production cutover, confirm consent for COL2641 or swap these entries out —
// they are data, so that is a three-line edit.
//
// MATERIAL IS ONLY CLAIMED WHERE THE JOB RECORD NAMES IT. COL2641 is titled "Hardie" in
// Contractors Cloud, so these captions say James Hardie. The two live-site photos keep the
// round-49 rule: the caption claims the work, not the product, because nobody has verified what
// is on those walls.
//
// THE TOWN IS A FIELD, NOT PART OF THE CAPTION (Bryan's launch questions B7–B9, answered
// 2026-10-22). The same strip runs on every market's siding and Hardie pages, so a caption that
// said "Columbus area" sat under a St. Louis headline. `place` names where the job really is;
// ProjectShowcase prints it only on that market's pages and on national pages, and drops it
// elsewhere. Relabelling a Columbus house as a St. Louis one was the rejected option.
//
// Shape matches whatwedo.js: { base, dir, w, h, alt } resolves to /photos/{dir}/{base}.{ext}.

export const HARDIE_SHOWCASE = [
  { base: "hardie-columbus-front-1400x1050", dir: "projects", w: 1400, h: 1050,
    alt: "Two-story home in the Columbus area with new James Hardie fiber cement siding in slate blue",
    label: "James Hardie fiber cement", caption: "Full re-side, completed 2026", place: { market: "columbus", label: "Columbus area" } },
  { base: "hardie-columbus-angle-1400x1050", dir: "projects", w: 1400, h: 1050,
    alt: "Corner view of the same Columbus-area home showing James Hardie lap siding and white trim",
    label: "James Hardie fiber cement", caption: "Lap siding with wrapped trim", place: { market: "columbus", label: "Columbus area" } },
  { base: "hardie-columbus-rear-1400x1050", dir: "projects", w: 1400, h: 1050,
    alt: "Rear elevation with new James Hardie lap siding and new white window trim",
    label: "James Hardie fiber cement", caption: "Rear elevation, same project. Every side matters" },
];

// ROOFING SHOWCASE — six completed roofs from Coldstream's own live-site gallery
// (coldstreamexteriors.com/cincinnati/gallery/, pulled 2026-09-10; owner: "do the same for
// Roofs we've replaced"). A third origin, so it gets its own rule: the gallery is Coldstream's
// own published work, so no consent caveat applies the way it does to the CC pull — but the
// gallery carries no job record, so captions claim the WORK and nothing else: no town, no
// shingle brand, no date. Graded (exposure, warmth, contrast only) via Higgsfield gpt_image_2,
// each checked against its original before use. Source filenames, for the record:
//   roof-aerial-gables      imgi_13_2024-08-08-09-56-33-243     roof-skylight-closeup   imgi_16_33106a14…
//   roof-aerial-hip         imgi_34_414902652-848349620627015    roof-aerial-ranch       imgi_40_IMG-9799-1
//   roof-aerial-brick       imgi_43_IMG-0195-3                   roof-aerial-pool        imgi_45_414406501-848355447293099
export const ROOFING_SHOWCASE = [
  { base: "roof-aerial-gables-1024x576", dir: "projects", w: 1024, h: 576,
    alt: "Aerial view of a completed architectural shingle roof over a multi-gable home",
    label: "Roof replacement", caption: "Completed roof, multi-gable home, from our job gallery" },
  { base: "roof-skylight-closeup-1024x768", dir: "projects", w: 1024, h: 768,
    alt: "Close view of new architectural shingles around a skylight on a completed roof",
    label: "Roof replacement", caption: "New shingles and flashing around a skylight" },
  { base: "roof-aerial-hip-960x540", dir: "projects", w: 960, h: 540,
    alt: "Aerial view of a completed pitched shingle roof over a low-slope rear section",
    label: "Roof replacement", caption: "Pitched shingle roof over a low-slope rear section" },
  { base: "roof-aerial-ranch-1024x768", dir: "projects", w: 1024, h: 768,
    alt: "Aerial view of a completed roof on a single-story ranch home",
    label: "Roof replacement", caption: "Single-story ranch, full replacement" },
  { base: "roof-aerial-brick-1024x576", dir: "projects", w: 1024, h: 576,
    alt: "Aerial view of a completed roof on a two-story brick home with dormers",
    label: "Roof replacement", caption: "Two-story brick home with dormers" },
  { base: "roof-aerial-pool-1024x768", dir: "projects", w: 1024, h: 768,
    alt: "Aerial view of a completed roof on a large home with a backyard pool",
    label: "Roof replacement", caption: "Large home, complex roofline, full replacement" },
];

export const SIDING_SHOWCASE = [
  ...HARDIE_SHOWCASE,
  { base: "Cincinnati-siding-1-1024x771", dir: "live", w: 1024, h: 771,
    alt: "Completed Coldstream siding project on a Cincinnati home",
    label: "Siding", caption: "Completed siding project", place: { market: "cincinnati", label: "Cincinnati" } },
  { base: "415775438-848354917293152-631252259915544195-n-1", dir: "live", w: 900, h: 675,
    alt: "Blue two-story home with siding installed by Coldstream Exteriors",
    label: "Siding", caption: "Whole-home siding by our crew" },
  // Two more from the live-site gallery (2026-09-10, same pull and grade as ROOFING_SHOWCASE).
  // The gallery labels these "Siding-completed-job" and "Siding-work", so the caption may say
  // siding; it does not say which product, because nothing verifies that.
  //   siding-colonial-front   imgi_30_Siding-completed-job     siding-brick-two-story   imgi_32_Siding-work
  { base: "siding-colonial-front-900x867", dir: "projects", w: 900, h: 867,
    alt: "Two-story colonial home with new lap siding and white trim, completed by Coldstream Exteriors",
    label: "Siding", caption: "Completed siding job, two-story colonial" },
  { base: "siding-brick-two-story-900x677", dir: "projects", w: 900, h: 677,
    alt: "Brick-and-siding two-story home with new siding on the upper walls by Coldstream Exteriors",
    label: "Siding", caption: "New siding above brick, two-story home" },
];
