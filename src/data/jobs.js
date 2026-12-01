// REAL JOB RECORDS — the first Contractors Cloud pull, 2026-10-20. The gallery's source.
//
// Twenty-six closed-complete jobs, 39 photographs, picked for the "Our Work" catalog pages:
// finished exteriors only — no tear-off, no damage, no before shots — and no more than three
// frames from any one house. Every field below satisfies the JOBS contract in contracts.js; the
// photo files and their real pixel sizes come from scripts/build-gallery-images.mjs, which is
// also where the five house numbers in this set are blurred.
//
// CONSENT. Craig Brown (owner) confirmed on 2026-10-20 that every job photo in Contractors Cloud
// is taken with the homeowner's permission. That is one statement covering the set, so it is
// recorded once and attached to each record rather than invented per job.
//
// WHAT IS DELIBERATELY NOT HERE. No customer names and no street addresses — this repo is public,
// and the gallery needs neither. `jobId` is the Contractors Cloud project number, which is how a
// record gets traced back to the job. `materials` and `scope` are absent: nothing in the photos
// says which shingle line or which siding product went on, and the contract's whole point is
// that those fields are what was actually specified, not what a photo suggests. Without them a
// job clears the gallery bar and NOT service-page proof, which is the correct outcome.
//
// `detail` describes what is in the frame, not the size of the job. Two of these were small
// tickets (OH2706, OH2858), and "roof replacement" would have overstated them.
//
// FILED TO THE MARKET POOL, NOT TO AREAS. Every record here lands in LOCATIONS[market].jobs, so
// it reaches the gallery and the market's locations index and no area page. Filing the ones whose
// town sits in an area (Milford, Loveland, Hamilton, Chesterfield, Affton…) is the next step and a
// GM's call; it would put these photos on the location pages too.
//
// `beyondServedAreas` marks a job in a town the market does not list in servedAreas — Franklin,
// Norwood, Florence KY, Blacklick, Wildwood, Hillsboro, Cedar Hill, St. Charles. The work
// happened; the town is not being added to the coverage list on the strength of one job, because
// servedAreas drives a town page per entry. Such a job is gallery-only and can never be filed to
// an area. See validateJob.
import PHOTOS from "./generated/gallery-photos.json" with { type: "json" };

const CONSENT = { by: "Craig Brown (owner) — all Contractors Cloud job photos are taken with homeowner permission", on: "2026-10-20" };
const ALT_SOURCE = "Drafted from the photograph for Craig Brown, 2026-10-20";

/** One photo record from the generated manifest: largest variant as `src`, the rest for srcset. */
const photo = (name, alt) => {
  const p = PHOTOS[name];
  if (!p) throw new Error(`jobs.js: no generated photo "${name}" — run npm run gallery:images`);
  const big = p.variants.at(-1);
  return { name, src: big.jpg, w: big.w, h: big.h, alt, altSource: ALT_SOURCE, variants: p.variants, redacted: p.redacted };
};

const job = (r) => ({ publishable: true, consent: CONSENT, ...r });

export const JOBS = {
  cincinnati: [
    job({
      jobId: "OH2741", market: "cincinnati", town: "Cincinnati", service: "roofing", completedOn: "2026-09-29",
      title: "Stone Tudor, steep and low slope",
      detail: "A steep-pitched stone and stucco Tudor with a low-slope section behind the gables, finished in gray architectural shingles.",
      tags: ["Steep slope", "Low-slope section", "Drone view"],
      photos: [
        photo("cincinnati-cincinnati-roofing-03", "Large stone and stucco Tudor-style home with steep gray shingled gables above a four-car garage"),
        photo("cincinnati-cincinnati-roofing-04", "Aerial view of a Tudor-style home showing steep gray shingle roofs around a flat low-slope section"),
      ],
    }),
    job({
      jobId: "OH2697", market: "cincinnati", town: "Milford", service: "siding", completedOn: "2026-08-26",
      title: "Dark green board-and-batten re-side",
      detail: "A full re-side in deep green lap and board-and-batten, with white trim, a stacked-stone porch and a matching garage front.",
      tags: ["Lap siding", "Board and batten", "Stone porch"],
      photos: [
        photo("cincinnati-milford-siding-01", "Two-story home in dark green lap and board-and-batten siding with white-trimmed windows, seen from the side yard"),
        photo("cincinnati-milford-siding-02", "Side of a two-story home in dark green lap siding with board-and-batten gables above a wood-tone garage door"),
        photo("cincinnati-milford-siding-03", "Front porch with white columns and stacked-stone wall under dark green board-and-batten siding"),
      ],
    }),
    job({
      jobId: "COL2654", market: "cincinnati", town: "Franklin", beyondServedAreas: true, service: "siding", completedOn: "2026-10-19",
      title: "Blue-gray siding, stone and gutters",
      detail: "Blue-gray lap siding with black shutters, a stone base course and new white seamless gutters and downspouts on a raised ranch.",
      tags: ["Lap siding", "Stone base", "Seamless gutters"],
      photos: [
        photo("cincinnati-franklin-siding-gutters-01", "Gable end of a home in blue-gray lap siding with black shutters and white gutters and downspouts"),
        photo("cincinnati-franklin-siding-gutters-02", "Blue-gray siding and white seamless gutters along the side of a raised ranch with a stone base and fenced patio"),
      ],
    }),
    job({
      jobId: "OH2706", market: "cincinnati", town: "Cincinnati", service: "roofing", completedOn: "2026-09-25",
      title: "Brick colonial with front dormers",
      detail: "Roofing on a two-story brick colonial with three arched-window dormers over the garage wing.",
      tags: ["Architectural shingles", "Dormers"],
      photos: [
        photo("cincinnati-cincinnati-roofing-01", "Two-story red brick colonial with a gray shingle roof and dormers, seen across a front lawn"),
        photo("cincinnati-cincinnati-roofing-02", "Close view of gray shingles and three white dormers above arched windows on a brick home"),
      ],
    }),
    job({
      jobId: "OH2847", market: "cincinnati", town: "Florence", state: "KY", beyondServedAreas: true, service: "roofing", completedOn: "2026-09-25",
      title: "Painted-brick two-story",
      detail: "Gray shingles on a white painted-brick two-story, from the front walk and from directly above.",
      tags: ["Architectural shingles", "Drone view"],
      photos: [
        photo("cincinnati-florence-roofing-02", "White painted-brick two-story home with a gray shingle roof, black shutters and an American flag"),
        photo("cincinnati-florence-roofing-01", "Aerial view of a gray shingle roof over a garage wing beside a backyard pool"),
      ],
    }),
    job({
      jobId: "OH2836", market: "cincinnati", town: "Norwood", beyondServedAreas: true, service: "roofing", completedOn: "2026-10-07",
      title: "Norwood bungalow",
      detail: "Light gray architectural shingles on a two-story bungalow with a front dormer, on a tight city lot.",
      tags: ["Architectural shingles", "Drone view"],
      photos: [
        photo("cincinnati-norwood-roofing-01", "Aerial view of a gray-sided bungalow with a new light gray shingle roof and a front dormer"),
      ],
    }),
    job({
      jobId: "OH2866", market: "cincinnati", town: "Loveland", service: "roofing", completedOn: "2026-09-30",
      title: "Ridge and flashing, up close",
      detail: "Two details from one Loveland roof: the ridge cap along the peak, and step flashing and a gutter where the roof meets a brick wall.",
      tags: ["Ridge cap", "Step flashing", "Gutters"],
      photos: [
        photo("cincinnati-loveland-roofing-01", "Close view along a roof ridge capped with blue-gray architectural shingles"),
        photo("cincinnati-loveland-roofing-02", "Step flashing where blue-gray shingles meet a brick wall, with a white gutter at the eave"),
      ],
    }),
    job({
      jobId: "OH2858", market: "cincinnati", town: "Hamilton", service: "roofing", completedOn: "2026-10-01",
      title: "Brick ranch",
      detail: "Roofing on a long tan-brick ranch with a hipped roofline and an arched front entry.",
      tags: ["Ranch"],
      photos: [
        photo("cincinnati-hamilton-roofing-01", "Long tan-brick ranch home with a brown shingle roof and an arched entry, seen across a wide lawn"),
      ],
    }),
  ],

  columbus: [
    job({
      jobId: "COL2613", market: "columbus", town: "Grove City", service: "siding", completedOn: "2026-10-14",
      title: "Farmhouse re-side",
      detail: "Taupe lap siding on a two-story farmhouse, carried around the sunroom and up to a covered side entry.",
      tags: ["Lap siding", "Sunroom", "Covered entry"],
      photos: [
        photo("columbus-grove-city-siding-01", "Two-story farmhouse in taupe lap siding with a glass sunroom on the side"),
        photo("columbus-grove-city-siding-02", "Covered side entry with white doors under taupe lap siding and a gable"),
      ],
    }),
    job({
      jobId: "COL2636", market: "columbus", town: "Dublin", service: "siding", completedOn: "2026-10-14",
      title: "Navy gable over brick",
      detail: "Navy board-and-batten in the garage gable over navy lap siding, set into existing brick and carried along the side of the house.",
      tags: ["Board and batten", "Lap siding"],
      photos: [
        photo("columbus-dublin-siding-01", "Garage with navy board-and-batten gable and lap siding between red brick piers"),
        photo("columbus-dublin-siding-02", "Side wall of a home in navy lap siding above a landscaped flower bed"),
      ],
    }),
    job({
      jobId: "COL2643", market: "columbus", town: "Dublin", service: "siding", completedOn: "2026-08-21",
      title: "Navy board-and-batten front",
      detail: "Navy board-and-batten in the front gable over lap siding, finished with crisp white trim.",
      tags: ["Board and batten", "White trim"],
      photos: [
        photo("columbus-dublin-siding-03", "Front gable in navy board-and-batten siding with white trim behind blooming hydrangeas"),
      ],
    }),
    job({
      jobId: "COL2599", market: "columbus", town: "Lewis Center", service: "siding", completedOn: "2026-09-28",
      title: "Sage green two-story",
      detail: "Sage green vertical siding with a shake-style gable over the entry and white-trimmed windows.",
      tags: ["Vertical siding", "Shake gable"],
      photos: [
        photo("columbus-lewis-center-siding-01", "Two-story home in sage green vertical siding with a shake-style gable over the front entry"),
      ],
    }),
    job({
      jobId: "COL2695", market: "columbus", town: "Galloway", service: "roofing", completedOn: "2026-09-24",
      title: "Two-story with garage gable",
      detail: "Charcoal architectural shingles across a two-story home and its front garage gable.",
      tags: ["Architectural shingles", "Drone view"],
      photos: [
        photo("columbus-galloway-roofing-01", "Aerial view of a two-story home with a charcoal shingle roof and a front-facing garage gable"),
      ],
    }),
    job({
      jobId: "COL2652", market: "columbus", town: "Columbus", service: "roofing", completedOn: "2026-10-14",
      title: "Brown-shingle Cape Cod",
      detail: "Brown architectural shingles on a steep Cape Cod roof, from just above the ridge.",
      tags: ["Architectural shingles", "Drone view"],
      photos: [
        photo("columbus-columbus-roofing-01", "Aerial view of a steep brown shingle roof on a Cape Cod-style home with a stone chimney"),
      ],
    }),
    job({
      jobId: "COL2664", market: "columbus", town: "Columbus", service: "roofing", completedOn: "2026-10-05",
      title: "Blue-gray over the garden",
      detail: "Blue-gray architectural shingles meeting at a valley over the front walk and garden.",
      tags: ["Architectural shingles", "Valley"],
      photos: [
        photo("columbus-columbus-roofing-02", "Aerial view of blue-gray shingles meeting at a roof valley above a front garden"),
      ],
    }),
    job({
      jobId: "COL2646", market: "columbus", town: "Westerville", service: "roofing", completedOn: "2026-09-01",
      title: "Tudor-style roofline",
      detail: "Brown shingles over the steep, broken roofline of a Tudor-style home.",
      tags: ["Architectural shingles", "Drone view"],
      photos: [
        photo("columbus-westerville-roofing-01", "Aerial view of brown shingles on a Tudor-style home with dark half-timbering"),
      ],
    }),
    job({
      jobId: "COL2614", market: "columbus", town: "Columbus", service: "roofing", completedOn: "2026-09-18",
      title: "Cottage reroof",
      detail: "Charcoal shingles on a one-and-a-half-story cottage with white awnings.",
      tags: ["Architectural shingles", "Drone view"],
      photos: [
        photo("columbus-columbus-roofing-03", "Aerial view of a small white cottage with a charcoal shingle roof and white window awnings"),
      ],
    }),
    job({
      jobId: "COL2678", market: "columbus", town: "Blacklick", beyondServedAreas: true, service: "gutters", completedOn: "2026-09-02",
      title: "Timber pavilion gutters",
      detail: "Seamless gutters and a downspout on a timber-frame backyard pavilion with a metal roof.",
      tags: ["Seamless gutters", "Outbuilding"],
      photos: [
        photo("columbus-blacklick-gutters-01", "Timber-frame backyard pavilion with a dark metal roof, new gutters and a downspout"),
      ],
    }),
  ],

  "st-louis": [
    job({
      jobId: "MO21589", market: "st-louis", town: "Wildwood", beyondServedAreas: true, service: "roofing", completedOn: "2026-09-15",
      title: "Brick colonial with portico",
      detail: "Black architectural shingles on a two-story brick colonial with a columned front portico.",
      tags: ["Architectural shingles", "Colonial"],
      photos: [
        photo("st-louis-wildwood-roofing-01", "Two-story red brick colonial with a black shingle roof and white columned portico under a blue sky"),
        photo("st-louis-wildwood-roofing-02", "Close view of black shingles over a brick gable with a fan window"),
      ],
    }),
    job({
      jobId: "MO21797", market: "st-louis", town: "Affton", service: "roofing", completedOn: "2026-10-13",
      title: "Cape Cod with twin dormers",
      detail: "Gray architectural shingles on a white Cape Cod with two front dormers, from the yard and from above.",
      tags: ["Architectural shingles", "Dormers", "Drone view"],
      photos: [
        photo("st-louis-affton-roofing-01", "White Cape Cod home with a gray shingle roof and two dormers, framed by trees under a clear sky"),
        photo("st-louis-affton-roofing-02", "Aerial view of a white Cape Cod with a new gray shingle roof and two front dormers"),
      ],
    }),
    job({
      jobId: "MO21691", market: "st-louis", town: "Hillsboro", beyondServedAreas: true, service: "roofing", completedOn: "2026-09-15",
      title: "Ranch with covered porch",
      detail: "Gray shingles on a ranch home with a long covered front porch.",
      tags: ["Architectural shingles", "Porch roof"],
      photos: [
        photo("st-louis-hillsboro-roofing-01", "Ranch home with a gray shingle roof over a long covered front porch with white columns"),
      ],
    }),
    job({
      jobId: "MO21772", market: "st-louis", town: "Chesterfield", service: "roofing", completedOn: "2026-10-13",
      title: "Hip and ridge, up close",
      detail: "Where four hips meet at the peak: weathered-tone shingles capped clean.",
      tags: ["Hip and ridge", "Detail"],
      photos: [
        photo("st-louis-chesterfield-roofing-01", "Close view from the roof of a hip peak finished in weathered-tone architectural shingles"),
      ],
    }),
    job({
      jobId: "MO21799", market: "st-louis", town: "Chesterfield", service: "gutters", completedOn: "2026-10-13",
      title: "Seamless gutters with guards",
      detail: "New seamless gutters and downspouts in white, with guards over the troughs.",
      tags: ["Seamless gutters", "Gutter guards"],
      photos: [
        photo("st-louis-chesterfield-gutters-02", "White seamless gutter with a guard along the eave of a brick home"),
        photo("st-louis-chesterfield-gutters-01", "White downspout running beside a brick chimney on a two-story home"),
      ],
    }),
    job({
      jobId: "MO21557", market: "st-louis", town: "St. Louis", service: "siding", completedOn: "2026-09-29",
      title: "Red lap siding",
      detail: "Deep red lap siding with new trim and black shutters, finished down to the deck.",
      tags: ["Lap siding", "Shutters"],
      photos: [
        photo("st-louis-st-louis-siding-02", "Deep red lap siding with black shutters and a white door above a deck railing"),
        photo("st-louis-st-louis-siding-01", "One-story home in deep red lap siding behind a white deck railing"),
      ],
    }),
    job({
      jobId: "MO21767", market: "st-louis", town: "Cedar Hill", beyondServedAreas: true, service: "siding", completedOn: "2026-10-14",
      title: "White board-and-batten",
      detail: "White board-and-batten siding on a long single-story home with a deep roof overhang.",
      tags: ["Board and batten"],
      photos: [
        photo("st-louis-cedar-hill-siding-01", "Single-story home in white board-and-batten siding with a low-pitched roof overhang"),
      ],
    }),
    job({
      jobId: "MO21701", market: "st-louis", town: "St. Charles", beyondServedAreas: true, service: "siding", completedOn: "2026-09-29",
      title: "Bay window trim",
      detail: "White siding and trim wrapped around a bay window and back door, finished to the deck.",
      tags: ["Siding", "Window trim"],
      photos: [
        photo("st-louis-st-charles-siding-01", "White siding and trim around a bay window next to a back door on a wood deck"),
      ],
    }),
  ],
};
