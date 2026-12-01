// Market configuration — the single source for every market-scoped value on the site.
//
// Nothing below may be repeated in a component. Phone numbers, addresses, service lists and
// served-area lists all resolve from here, which is what makes "a new city page is a data file
// plus a route" true rather than aspirational.
//
// THE PROTOTYPE'S PHONE NUMBERS WERE FAKE — (513) 717-5462, (614) 555-0188, (314) 555-0166,
// (800) 555-0147 are all placeholders from the design comp. The real numbers are below. The
// live WordPress home page also displays (888) 625-5960 while linking tel:+18444268222; that
// page is being retired, and the national number here is the one it links to, not the one it
// printed.

/**
 * A complete tel: href, derived from the displayed number so the two cannot disagree.
 *
 * Deriving rather than storing both is the whole point: the live WordPress home page prints
 * (888) 625-5960 while linking tel:+18444268222, which is exactly the class of bug that cannot
 * happen when one value is computed from the other.
 */
const tel = (display) => "tel:+1" + display.replace(/\D/g, "");

export const NATIONAL_PHONE = "(844) 426-8222";

export const SERVICES = [
  // The blurb is market-dependent: "residential and commercial" is a service claim, and it is not
  // true in a market with no commercial roofing. See copyFor and the St. Louis ruling below.
  { key: "roofing",  label: "Roofing",  icon: "▲", href: "roofing/",
    // Materials are market facts too: St. Louis is shingle and low-slope only (owner, 2026-08-27).
    blurb: (m) => `Replacement and repair, ${offers(m, "commercial-roofing") ? "residential and commercial" : "residential"} (${m?.slug === "st-louis" ? "shingle, low-slope" : "shingle, metal, low-slope"}).` },
  { key: "siding",   label: "Siding",   icon: "▤", blurb: "James Hardie and vinyl siding, installation and repair.",                     href: "siding/" },
  { key: "windows",  label: "Windows",  icon: "☐", blurb: "Energy-efficient replacement windows, professionally installed.",             href: "windows/" },
  { key: "gutters",  label: "Gutters",  icon: "〣", blurb: "Seamless gutters, guards and downspouts.",                                    href: "gutters/" },
  // Commercial roofing is the plan's own hub — "commercial buyers do not search by sub-service.
  // One strong page" — and the target the 13 folding commercial URLs are supposed to land on.
  // It is ALSO a per-market flag, for the same reason garage doors is: the audit of the live
  // pages records Columbus as keeping commercial roofing and St. Louis as having none.
  //
  // `audience` is what keeps it out of the homeowner nav and the homeowner services grid. It is
  // a different buyer arriving on a different search, and a seven-item primary nav is not a nav.
  // It is linked from the footer of every page and from the commercial section of the roofing
  // hub, so the page is reachable rather than orphaned.
  { key: "commercial-roofing", label: "Commercial Roofing", icon: "▦", audience: "commercial",
    blurb: "Flat and low-slope systems for multi-family, HOA and commercial buildings.",
    href: "commercial-roofing/" },
];

// THE THREE ADDRESSES BELOW ARE THE ONLY ADDRESSES COLDSTREAM HAS. Confirmed, one per market.
// There is no second address per market and none will be invented — a location page never gets
// an address of its own, and no template on this site can emit a PostalAddress that did not come
// from this object. See data/locations.js for the reasoning.
export const MARKETS = {
  cincinnati: {
    slug: "cincinnati",
    name: "Cincinnati",
    possessive: "Cincinnati's",
    cityState: "Cincinnati, OH",
    region: "Southwest Ohio and Northern Kentucky",
    // Meta descriptions only: the full region pushes seven Cincinnati descriptions past 160
    // characters. "Greater Cincinnati" conventionally includes Northern Kentucky.
    metaRegion: "Greater Cincinnati",
    phone: "(513) 258-0450",
    get telHref() { return tel(this.phone); },
    office: {
      label: "Cincinnati Office",
      street: "1308 US-50 Suite 100",
      city: "Milford", state: "OH", zip: "45150",
      // ── mapUrl WAS A PLACEHOLDER AND IS NOW A POINTER ──────────────────────────────────────
      // The Google Business Profile it was waiting for arrived 2026-08-24 and lives in
      // data/claims.js as MARKET_PROFILES, keyed by slug. It is NOT copied here.
      //
      // WHY NOT, GIVEN THIS FILE OWNS EVERYTHING ELSE ABOUT A MARKET. A profile URL is an
      // assertion that a particular Google listing is this particular business — a claim, and
      // claims live behind the gate, with the note recording who supplied it and when. Copying it
      // into this file would put the same URL in two places and lose the provenance from one of
      // them. `gbpFor(slug)` is the accessor.
      mapUrl: null,
    },
    // CREDENTIALS SHOWN IN THIS MARKET'S BADGE ROW — keys resolve against badges.js.
    // Per market because manufacturer programmes are: Leaf Preferred (Columbus) and Malarkey
    // (St. Louis) are real but UNCONFIRMED, so neither is listed. Adding one is a key here.
    credentials: ["gaf", "james-hardie", "owens-corning", "bbb", "google", "yelp", "angi", "homeadvisor"],

    // Cincinnati and Columbus run the SAME product set as each other and as the company-wide
    // strip; St. Louis is the variant (2026-08-21). Written out per market rather than left to
    // fall through to the default, because "these two happen to match today" and "these two have
    // no list" are different facts, and only the first one survives someone editing the default.
    partners: ["james-hardie", "gaf", "owens-corning", "certainteed", "provia", "royal", "norandex", "wincore"],    services: ["roofing", "siding", "windows", "gutters", "commercial-roofing"],
    reviews: null,          // PENDING — see REVIEWS note above
    // Replaces ~117 thin neighborhood pages. These link to the surviving location pages, which
    // is the internal linking site-plan calls "the piece doing the job those 250 pages were
    // built to do" — without it the location pages are orphans.
    // Anderson Township, Hyde Park, Mt. Lookout and Oakley joined 2026-08-31 (Rambow audit,
    // phase 4): Cincinnati named the fewest of its own neighborhoods of the three markets, and
    // it is the largest market. All four are real, core service-area communities.
    servedAreas: [
      "Amberley Village", "Amelia", "Anderson Township", "Batavia", "Bethel", "Blue Ash",
      "Cleves", "Cold Spring", "Colerain", "Fairfield", "Goshen", "Hyde Park", "Hamilton",
      "Indian Hill", "Kenwood", "Landen", "Loveland", "Madeira", "Maineville", "Mason",
      "Milford", "Montgomery", "Mt. Lookout", "Oakley", "Pleasant Ridge", "Ross",
      "Silverton", "West Chester",
    ],
  },

  columbus: {
    slug: "columbus",
    name: "Columbus",
    possessive: "Columbus's",
    cityState: "Columbus, OH",
    region: "Central Ohio",
    phone: "(614) 812-0811",
    get telHref() { return tel(this.phone); },
    office: {
      label: "Columbus Office",
      // MOVED 2026-11-23 from 5825 Fieldcrest Dr, Galloway, OH 43119. New address read off the
      // updated Google Business Profile: same listing, same phone. The live site changed that day.
      street: "747 North Wilson Rd",
      city: "Columbus", state: "OH", zip: "43204",
      mapUrl: null,
    },
    // site-plan's market-landing note for Columbus: "Keeps commercial roofing."
    // CREDENTIALS SHOWN IN THIS MARKET'S BADGE ROW — keys resolve against badges.js.
    // Per market because manufacturer programmes are: Leaf Preferred (Columbus) and Malarkey
    // (St. Louis) are real but UNCONFIRMED, so neither is listed. Adding one is a key here.
    credentials: ["gaf", "james-hardie", "owens-corning", "bbb", "google", "yelp", "angi", "homeadvisor"],

    // Cincinnati and Columbus run the SAME product set as each other and as the company-wide
    // strip; St. Louis is the variant (2026-08-21). Written out per market rather than left to
    // fall through to the default, because "these two happen to match today" and "these two have
    // no list" are different facts, and only the first one survives someone editing the default.
    partners: ["james-hardie", "gaf", "owens-corning", "certainteed", "provia", "royal", "norandex", "wincore"],    // COMMERCIAL LEFT COLUMBUS 2026-08-27 (owner: "Commercial roofing is Cincinnati markets
    // only"). Reverses the 2026-08-25 brief that kept it in both. The page retires, its
    // redirect falls back to this market's roofing hub, and every link routes to Cincinnati
    // via serviceHref's single-runner rule.
    services: ["roofing", "siding", "windows", "gutters"],
    reviews: null,          // PENDING
    servedAreas: [
      "Bexley", "Blacklick Estates", "Clintonville", "Dublin", "Eastmoor", "Easton",
      "Gahanna", "Galena", "Galloway", "German Village", "Grandview Heights", "Grove City",
      "Groveport", "Hilliard", "Lewis Center", "Lockbourne", "Marysville", "New Albany",
      "Obetz", "Polaris", "Short North Arts District", "Upper Arlington", "Valleyview",
      "Westerville", "Whitehall", "Worthington",
    ],
  },

  "st-louis": {
    slug: "st-louis",
    name: "St. Louis",
    possessive: "St. Louis'",
    cityState: "St. Louis, MO",
    region: "Greater St. Louis",
    phone: "(314) 380-8111",
    get telHref() { return tel(this.phone); },
    office: {
      label: "St. Louis Office",
      street: "3636 S Geyer Rd #100",
      city: "St. Louis", state: "MO", zip: "63127",
      mapUrl: null,
    },
    // The only market carrying garage doors — confirmed against the live site.
    //
    // REVERSED (build order, round 6). The round-5 ruling removed commercial roofing from this
    // market on the strength of a note about the live landing page. The Page System inventory has
    // /st-louis/commercial-roofing/ in it, and the Page System is authoritative — so the hub is
    // back, and with it the landing-page card and the roofing-hub section.
    //
    // GARAGE DOORS IS NOT IN THE INVENTORY and therefore generates no page. It is a real service
    // in this market and it is on the live site, so it is not deleted: it stays a section on the
    // St. Louis landing page and /st-louis/garage-doors/ 301s to that page rather than 404ing.
    // Flagged in DECISIONS.md as the one place the inventory and the live site disagree.
    // CREDENTIALS SHOWN IN THIS MARKET'S BADGE ROW — keys resolve against badges.js.
    // Per market because manufacturer programmes are: Leaf Preferred (Columbus) and Malarkey
    // (St. Louis) are real but UNCONFIRMED, so neither is listed. Adding one is a key here.
    // JAMES HARDIE OFF FOR ST. LOUIS (Ben Davis, COO, 2026-10-20): Cincinnati and Columbus are
    // Elite Preferred; "I don't believe STL has any James Hardie accreditation" and "leave it off
    // — it's extremely easy for a homeowner to verify on Hardie site". Launch question C8.
    // GAF AND OWENS CORNING OFF, MALARKEY AND CERTAINTEED ON (Greg Morse, owner, 2026-11-04):
    // "STL is not an OC Preferred nor a GAF Commercial contractor." Malarkey Certified Pro is
    // confirmed on Malarkey's own contractor finder (Coldstream Exteriors LLC, Certified Pro badge,
    // checked 2026-11-04). CertainTeed Master Craftsman rests on the owner's word; no public
    // CertainTeed profile for Coldstream was found.
    credentials: ["malarkey-certified-pro", "certainteed-master-craftsman", "bbb", "google", "yelp", "angi", "homeadvisor"],

    // ── THE MANUFACTURERS THIS MARKET INSTALLS (named 2026-08-19) ──────────────────────────
    //
    // OPTIONAL AND ST. LOUIS-ONLY TODAY. A market with no `partners` array renders no strip at
    // all, which is why Cincinnati and Columbus are unchanged — they have never carried one and
    // this does not invent a list for them. Give either market an array and its strip appears.
    //
    // NOT THE SAME SET AS THE NATIONAL STRIP, deliberately. Malarkey is this market's roofing
    // line and appears nowhere else; James Hardie, Norandex and WinCore are not in this list.
    // Note that James Hardie is no longer in this market's `credentials` (C8, 2026-10-20) — an Elite Preferred
    // CERTIFICATION and a product line we stock are different claims, and only the second one
    // is what this strip is about.
    partners: ["malarkey", "provia", "royal", "owens-corning", "certainteed", "gaf"],    // commercial-roofing REMOVED 2026-08-25 — owner brief: "Commercial and multi are Cincinnati
    // and Columbus only." This is the SECOND reversal on this flag (round 6 restored it); the
    // owner's written instruction wins. The redirect generator refolds the live St. Louis
    // commercial URLs into /st-louis/roofing/ automatically via the SLUG_MAP fallback.
    services: ["roofing", "siding", "windows", "gutters"],
    reviews: null,          // PENDING
    // 2026-11-04 (Greg Morse, owner): Berkeley, Concord, Green Park and Murphy removed; Wildwood,
    // Eureka, St. Charles, O'Fallon, Wentzville and Ballwin added. Retired town URLs 301 via
    // redirects.js EXACT.
    servedAreas: [
      "Affton", "Arnold", "Ballwin", "Chesterfield", "Clayton", "Crestwood", "Creve Coeur",
      "Des Peres", "Ellisville", "Eureka", "Fenton", "House Springs", "Kirkwood", "Lemay",
      "Maplewood", "Maryland Heights", "Mehlville", "O'Fallon", "Oakville", "Richmond Heights",
      "St. Charles", "Sunset Hills", "The Hill", "Tower Grove", "Town and Country",
      "Valley Park", "Webster Groves", "Wentzville", "Wildwood",
    ],
  },
};

/** The national variant. Not a market — it routes to one. */
export const NATIONAL = {
  slug: null,
  name: "Coldstream Exteriors",
  possessive: "Our",
  cityState: "Ohio & Missouri",
  region: "Ohio, Northern Kentucky and Missouri",
  phone: NATIONAL_PHONE,
  telHref: tel(NATIONAL_PHONE),
  office: null,
  // Commercial roofing is listed nationally because the company does it — in two of three
  // markets. The national context is the one place "residential and commercial" is true without
  // qualification, and there are no national service pages for it to link at, so this only
  // affects copy and the footer, both of which route to the market chooser.
  services: ["roofing", "siding", "windows", "gutters", "commercial-roofing"],
  // The company-wide credential set. Stated here rather than left to BadgeRow's fallback, because
  // a default living in the component is how the national pages ended up showing four badges while
  // every market page showed seven — the row is market data, and national is a market here.
  credentials: ["gaf", "james-hardie", "owens-corning", "bbb", "google", "yelp", "angi", "homeadvisor"],
  servedAreas: [],
};

export const MARKET_LIST = Object.values(MARKETS);

/**
 * GEO DETECTION for the national page's client-side redirect. Cities are matched as substrings of
 * the detected city name; the region code must also match, which is the part that matters —
 * "Columbus" is also a city in Georgia, Indiana and Mississippi, and sending those visitors to a
 * Central Ohio roofing page would be worse than doing nothing.
 *
 * Only these three metros redirect. Everyone else in the world stays on the national page.
 */
export const GEO = [
  { slug: "cincinnati", regions: ["oh", "ky", "ohio", "kentucky"],
    cities: ["cincinnati", "milford", "mason", "loveland", "blue ash", "west chester", "hamilton",
             "fairfield", "batavia", "montgomery", "madeira", "amelia", "sharonville", "norwood",
             "covington", "newport", "florence", "cold spring", "colerain", "cleves"] },
  { slug: "columbus", regions: ["oh", "ohio"],
    cities: ["columbus", "dublin", "hilliard", "westerville", "gahanna", "grove city", "worthington",
             "upper arlington", "new albany", "powell", "galloway", "reynoldsburg", "pickerington",
             "lewis center", "marysville", "bexley", "clintonville", "groveport", "whitehall"] },
  { slug: "st-louis", regions: ["mo", "missouri"],
    cities: ["st. louis", "st louis", "saint louis", "kirkwood", "webster groves", "chesterfield",
             "clayton", "ballwin", "oakville", "mehlville", "affton", "arnold", "fenton",
             "creve coeur", "maryland heights", "town and country", "ellisville", "sunset hills",
             "des peres", "valley park", "crestwood", "richmond heights", "maplewood"] },
];

/**
 * The stable schema.org @id for a market's business entity.
 *
 * ONE LocalBusiness node exists per market, defined on that market's landing page. Everything
 * else — service hubs, location pages — REFERENCES it by @id instead of restating the NAP.
 * There are exactly three physical addresses; a fourth cannot appear on the site by accident
 * because no template is capable of writing one.
 */
export const businessId = (market) => `https://coldstreamexteriors.com/${market.slug}/#business`;

/** The provider reference used by every non-landing page. Deliberately carries no address. */
export const providerRef = (market) => ({
  "@type": "RoofingContractor",
  "@id": businessId(market),
  name: `Coldstream Exteriors — ${market.name}`,
});

export const serviceFor = (key) => SERVICES.find((s) => s.key === key);

/** Does this market offer this service? The single question every market-aware claim asks. */
export const offers = (market, key) => Boolean(market && (market.services ?? []).includes(key));

/**
 * Resolve a copy field that may be market-dependent.
 *
 * A `blurb` or a `lead` may be a plain string or a function of the market. Round 5 is why: the
 * roofing copy said "residential and commercial" in all three markets, which is a commercial
 * service claim on a St. Louis page after that market was ruled to have no commercial roofing.
 * A claim that is true in two markets and false in the third cannot be a constant.
 */
export const copyFor = (value, market) => (typeof value === "function" ? value(market) : value);

/** The services a market actually offers, in canonical order. */
export const servicesFor = (market) =>
  SERVICES.filter((s) => (market.services ?? []).includes(s.key));

/**
 * The homeowner-facing subset — everything except the commercial hub.
 *
 * Used by the primary nav and the market landing's services grid, both of which address a
 * homeowner. Commercial roofing is a different buyer arriving on a different search; it is
 * reached from the footer (every page) and from the commercial section of the roofing hub.
 * The footer deliberately uses `servicesFor` and therefore DOES list it — a hub nothing links
 * to is an orphan, which is the failure the served-areas block was rebuilt to avoid.
 */
export const homeownerServicesFor = (market) =>
  servicesFor(market).filter((s) => s.audience !== "commercial");

/**
 * Absolute path to a service hub within a market.
 *
 * THERE ARE NO NATIONAL SERVICE PAGES, by design — "services stay under the market, not above
 * it". In a national context a service link therefore routes to the home page's unified services
 * section rather than to /roofing/, which has never existed.
 *
 * It used to point at #markets, the market-chooser block. That block was removed in round 7 and
 * the anchor went with it, which would have left every national service link pointing at nothing.
 */
/**
 * Where a service link goes from wherever you are.
 *
 * In a market it goes to that market's hub. Nationally it used to return `/#services` — an anchor
 * on the page you were already on — which made Roofing, Siding, Windows and Gutters four nav items
 * pointing at one destination and no page. The national service pages exist now, so it returns one.
 */
/**
 * NATIONAL PATH → MARKET-RELATIVE VARIANT, for the in-place market swap on national pages.
 *
 * The utility-bar selector swaps the phone and the partner logos without navigating (see
 * UtilityBar's two-behaviors note). The owner pointed out (2026-08-29) that the What We Do
 * links did not join that swap — pick Cincinnati and the cards still sent you to the national
 * pages. Links annotated with data-mhref={MARKET_VARIANTS[href]} get rewritten client-side to
 * /{slug}/{variant} when a market is chosen, and restored when "Other / not sure" is.
 *
 * ONLY paths with a REAL page in ALL THREE markets belong here — that is why stone-veneer and
 * commercial-roofing are absent (national-only and Cincinnati-only respectively). The slugs
 * differ between the national and market trees for two entries; this map is where that
 * difference is recorded once.
 */
export const MARKET_VARIANTS = {
  "/roofing/": "roofing/",
  "/roofing/replacement/": "roofing/roof-replacement/",
  "/roofing/repair/": "roofing/roof-repair/",
  "/storm-damage/": "roofing/insurance-storm-damage/",
  "/siding/": "siding/",
  "/siding/james-hardie-siding/": "siding/james-hardie-siding/",
  "/siding/vinyl-siding/": "siding/vinyl-siding/",
  "/siding/siding-replacement/": "siding/siding-replacement/",
  "/windows/": "windows/",
  "/gutters/": "gutters/",
  "/free-estimate/": "free-estimate/",
};

export const serviceHref = (market, service) => {
  // SINGLE-RUNNER RULE (2026-08-27): when exactly one market runs a service, every context that
  // is not that market links into that market's page — there is no national hub to link, because
  // [service].astro only builds a national page when more than one market runs the service.
  // Commercial roofing (Cincinnati-only, owner instruction) is the first case.
  const runners = MARKET_LIST.filter((m) => offers(m, service.key));
  if (runners.length === 1 && market.slug !== runners[0].slug)
    return `/${runners[0].slug}/${service.href}`;
  return market.slug ? `/${market.slug}/${service.href}` : `/${service.href}`;
};

/**
 * The "where do you work" link. One national page carries all three markets with a map and the
 * full town list each, so a market context deep-links to its own section rather than to a
 * per-market locations page, most of which do not exist — those are gated on real job proof.
 */
export const areasHref = (market) =>
  market?.slug ? `/service-areas/#${market.slug}` : "/service-areas/";

/**
 * The conversion page for this context. Per-market where we are in a market, national otherwise.
 *
 * Build order round 6 restored the per-market free-estimate pages, and a page that exists but is
 * never linked is a page nobody can reach — the estimate button on a Cincinnati page should land
 * on the Cincinnati form, with the Cincinnati number on it.
 */
export const estimateHref = (market) =>
  market?.slug ? `/${market.slug}/free-estimate/` : "/free-estimate/";

/** The About page for this context. Same reasoning. The company story stays on /about-us/. */
export const aboutHref = (market) =>
  market?.slug ? `/${market.slug}/about/` : "/about-us/";

/** Markets still missing sourced review figures. The build warns on these rather than guessing. */
export const REVIEWS_PENDING = MARKET_LIST.filter((m) => !m.reviews).map((m) => m.name);

// Town → location-page routing lives in data/locations.js (`areaForTown`, `unlinkedAreas`).
// It is derived from the location data itself rather than duplicated here, so a town cannot
// link to a location page that does not exist.
