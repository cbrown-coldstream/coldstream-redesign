// TEMPLATE 1 — national home. Content only.
//
// PORTED FROM THE LIVE HOME PAGE (round 7), section by section, rewritten rather than copied. The
// live page's order is kept: hero · trust band · intro + form · services per market · why us ·
// partners · paying for it · locations · FAQ · final CTA.
//
// TWO THINGS DROPPED ON INSTRUCTION:
//   · the three "OUR SERVICE AREA" blocks that sat beside the per-market service lists
//   · the market selector block — the geo redirect, the header phone and the footer's three
//     offices carry the routing now. The utility bar's market <select> is still on every page,
//     so a misdetected or out-of-area visitor always has a control to hand.
//
// WHAT COULD NOT BE PORTED, AND WHY. Most of the live page's persuasion is unsourced claims, and
// the claims gate does not have an exception for the home page:
//
//   "BBB A+ Accredited"            gated — no accreditation record, no seal asset
//   "400+ Five-Star Reviews"       gated — the review figure three artifacts disagree about
//   "Over 25 Years" / "25+ years"  gated — nobody has sourced the founding year
//   "3,000+ satisfied customers"   gated — no source
//   "you don't pay a single dollar until…"  gated — payment terms need sign-off
//   financing terms                gated — Reg Z; the lender's own numbers or nothing
//   "This is our guarantee" ×2     BANNED outright, not gated
//
// The substance that IS portable — the services, the process, the materials, the timelines, the
// insurance handling, the areas served, the offices — is all here. What is left is a page that
// says true things rather than a page that says impressive ones.
export const national = {
  title: "Roofing, Siding, Windows & Gutters | Coldstream Exteriors",
  description:
    "Roofing, siding, windows and gutters by local crews in three metros — free inspections, no payments until completion, industry-leading warranties.",

  // 1 — HERO. The situation line LEADS and the service list supports, swapped 2026-08-24.
  //
  // The line itself is not new — it has been the eyebrow since round 1, rewritten from the live
  // site's own kicker ("STORM DAMAGE? AGING ROOF? WE'VE GOT YOU COVERED"). What changed is which
  // line gets the H1. The old H1 restated the category and all three cities, and neither earns
  // the big type: the title tag, the description and the schema already carry the category, and
  // the three city names in a home H1 bid against the market landings' own head terms — the same
  // cannibalisation round 43 removed from the national service hubs. The headline now speaks to
  // why the visitor is here; the eyebrow keeps the category so the hero still names what we do.
  hero: {
    // "Experts" cleared against voice-spec: the ban is on vague superlative PHRASES ("expert
    // solutions", "world-class"), not the word. The trades and cities left the eyebrow with this
    // edit — they still live in the description, the schema and the sub line's "three metros".
    // H1 per the owner brief of 2026-08-24, amended 2026-08-28 (owner): windows joins the list.
    // The storm line — Craig's own pick earlier the same day — moves back to the eyebrow rather
    // than being deleted; the brief specifies the H1 and is silent on the eyebrow, and the two
    // read correctly stacked. NO SUB HERE: the brief requires it composed from claims.js values
    // with formatting at the point of display, so index.astro builds it and passes it down.
    eyebrow: "Storm damage or an aging roof — either way, start here",
    // OFFER, NOT SLOGAN (owner 2026-09-01, superseding the 08-24/08-28 H1): "experts" was the
    // slogan half; what remains is the offer, plus the one-team point that is a fact, not hype.
    headline: "Roofing, siding, windows, and gutters — one local team for the whole exterior",
  },

  // 2 — TRUST BAND. Live: "Locally Owned & Operated | BBB A+ Accredited | Fully Insured".
  // BBB is gated, so the third item is one of the three pre-approved claims instead.
  //
  // HEADING CHANGED ON THE TEAM CALL (2026-08-18). It read "Local crews, in all three markets",
  // which implies a crew sourced per market — subcontracting, which we do not do. Replaced with the
  // actual differentiator: one project manager who stays on the job, not a salesperson who hands
  // off after close.
  trust: {
    heading: "One project manager on your job, start to finish",
    items: ["Locally owned and operated", "Licensed and insured", "Free, no-obligation inspections"],
  },

  // 3 — INTRO. Sits above the badge row; the estimate form is already in the hero.
  intro: {
    eyebrow: "Whole-home exterior specialists",
    heading: "Show up, do the work properly, stand behind it",
    body: [
      "Coldstream Exteriors works across Ohio, Kentucky and Missouri on roofing, siding, windows and gutters. Each market has its own office and its own crew, so the person who inspects your roof and writes your quote is on the job when the work happens. Nothing is handed to a subcontractor.",
      "Every inspection and every written quote is free and carries no obligation. If a repair is the honest answer rather than a replacement, we will say so — it is a shorter conversation than the one after a replacement you did not need.",
    ],
  },

  // 4 — SERVICES. ONE SECTION FOR THE WHOLE COMPANY (round 7 v2). The live page repeats its
  // service list three times, once per market, and the first build of this page copied that. It
  // made the page long and said nothing new on the second and third pass: the services are the
  // same in all three markets. The market-level detail belongs on the market landing pages, and
  // the routing to them is the locations section and the utility bar's market select.
  services: {
    eyebrow: "What we do",
    heading: "Everything on the outside of your house",
    intro: "Roofing is the core of the business. Siding, windows and gutters finish the house — and doing them with one crew is faster and cheaper than booking three separate trades.",
    // What each card lists. Ported from the live site's own service descriptions.
    includes: {
      roofing: ["Full tear-off and replacement", "Leak and storm repair", "Insurance claim handling", "Flat and low-slope systems"],
      siding: ["James Hardie fiber cement", "Vinyl and insulated vinyl", "Soffit, fascia and trim", "Rot repair behind the wall"],
      windows: ["Full-frame replacement", "Insert replacement", "Double-hung, slider, casement", "Bay, bow and picture"],
      gutters: ["Seamless runs rolled on site", "Gutter guards", "Downspouts and drainage", "Repairs and re-hanging"],
      "commercial-roofing": ["TPO, EPDM and modified bitumen", "Coatings and restoration", "Multi-family and HOA", "Scheduled maintenance"],
    },
  },

  // 4b — ONE TEAM, YOUR WHOLE EXTERIOR. The drawn version of the strongest plain thing we can say.
  whole: {
    eyebrow: "One team, your whole exterior",
    heading: "A house is one system, not four trades",
    intro: "Water that gets past the roof shows up in the siding. A gutter that cannot carry a downpour ends up in the basement. Doing the outside of a house as one job is the difference between fixing a symptom and fixing the cause.",
  },

  // 5b — HOW IT WORKS. The live site's own process, rewritten. Four steps, no claims in any of them.
  how: {
    heading: "From your call to a finished job",
    steps: [
      { title: "You call or send the form", body: "A person in your market's office picks up. Tell us what is going on and we will book a time that suits you." },
      { title: "Someone inspects it properly", body: "Roof or elevation, up close, usually within about a day. Photographs of what we find, explained in plain terms." },
      { title: "A written quote", body: "Scope, materials and the number, in writing. Free, no obligation, and yours to keep whatever you decide." },
      { title: "Our crew does the work", body: "The same crew, to the timeline agreed up front. We review the finished job with you at the end and take the debris and the nails with us." },
    ],
  },

  // 6b — BEFORE AND AFTER. Renders real job pairs when they exist; an honest empty state until then.
  beforeAfter: {
    eyebrow: "Our work",
    heading: "Before and after, from our own jobs",
    intro: "The most useful thing we can show you is the same house twice.",
  },

  // 8b — WHO WE ARE. Short and human. Everything about company age, size and customer counts is
  // gated, so this says the things that are true and verifiable instead.
  // REWRITTEN 2026-09-11 (owner: "make it simple. remove the bullet points. make it warm but
  // leave the reader with confidence — we care, competent"). Two short paragraphs, no list. The
  // only claims are the three always-true ones; the warmth comes from the people, not adjectives.
  who: {
    eyebrow: "Who we are",
    heading: "Local crews who treat your house like it's their own",
    body: [
      "Coldstream is three local teams, in Cincinnati, Columbus and St. Louis, each with its own office, its own crews, and a phone that rings at a desk in your metro. The person who inspects your roof writes your quote, runs the job, and picks up when you call afterwards.",
      "We are licensed and insured, every inspection is free with no obligation, and our workmanship is backed for 25 years. Mostly, though, we are the people in this photo, and we would like the work to make you glad you called.",
    ],
  },

  // ROOFING DEEP-DIVE. The market landing carries one of these under its services grid; the home
  // page now carries the same block, written nationally. Sections of the roofing page, not pages.
  // THE HEADING AND INTRO USED TO EXPLAIN THE SITE TO THE READER. They said "Everything roofing,
  // on one page" over "Sections of the roofing conversation — not thirteen separate pages saying
  // the same thing", which is the consolidation rationale — true, load-bearing for the rebuild, and
  // of no interest to a homeowner who never saw the thirteen pages and does not know a page count
  // was ever a question. Internal reasoning belongs in this comment and in DECISIONS.md, not in the
  // copy. It now answers what someone with a stained ceiling actually came to find out.
  roofing: {
    eyebrow: "Roofing",
    heading: "Not sure what your roof needs?",
    intro: "Most people call us because of a stain on a ceiling or a storm that took shingles off. We come out, inspect it up close, and tell you whether it is a repair or a replacement — free, and in writing.",
    cards: [
      { title: "Roof Replacement", body: "Full tear-off and installation, sized and priced after a real inspection rather than a look at a satellite image." },
      { title: "Roof Repair", body: "Leaks, emergency call-outs, storm, hail and wind damage — one repair conversation rather than five separate ones." },
      { title: "Storm and Insurance Claims", body: "We document the damage the way an adjuster needs it documented, then deal with them directly." },
      { title: "Commercial and Multi-Family", body: "Flat, TPO, EPDM and coatings for apartment blocks, HOA properties and commercial buildings." },
    ],
  },

  // WHERE WE WORK. The market landing lists that market's towns; nationally the equivalent is the
  // three offices, which is also the routing for anyone the geo redirect did not catch.
  areas: {
    heading: "Three offices, three local crews",
    intro: "Each market is locally owned and run, with its own crew and its own number. Pick the one nearest you.",
  },

  // 5 — WHY US. The live section is twelve items, nine of which are gated claims. What survives
  // is the part that describes how the work actually runs.
  why: {
    heading: "Why homeowners trust Coldstream",
    // REWRITTEN TO THE OWNER BRIEF, 2026-08-24. Expertise language, not risk-reversal.
    // BODIES REWRITTEN AGAIN 2026-09-18 on owner instruction: "a little too informal, sounds
    // weird". The conversational asides ("a photo from orbit", "two parties who do this for a
    // living", "the record the rest of this list has to live up to") are gone; each body now
    // states the fact in a measured register. Every claim and every substantiation is unchanged.
    //   · "Our own crews, never subcontracted" REMOVED — Craig dropped the positioning this
    //     round. It was one of the accepted true claims; the old card wording is in git and in
    //     DECISIONS if a future round wants it back.
    //   · Two titles are null and carry an id instead: the component injects them from claims.js
    //     ("Over 11,000 satisfied homeowners", "Industry-leading warranties") so the figure and
    //     the approved phrase live in exactly one place. The warranty BODY carries the
    //     substantiation — certifications extend coverage past a standard installer warranty, on
    //     top of the concrete 25-year workmanship figure — because the headline without it is
    //     bare puffery, and that condition is what the superlative exception was granted on.
    cards: [
      { id: "satisfied", title: null, match: ["recommend","happy","satisfied","again"], body: "Across all three of our markets and every service we offer, homeowners return to Coldstream for their next project because the first one was done properly. That is the standard every job is held to." },
      { title: "Free inspection within 24 hours", match: ["inspection","inspect","came out","next day","same day","quick"], body: "A Coldstream project manager conducts a thorough, in-person inspection of your property. We evaluate the condition of the roof directly rather than relying on satellite imagery, so our recommendation reflects what is actually there." },
      // Retitled on owner instruction 2026-09-01: was "Clear pricing, up front". The payment
      // term IS the differentiator, so it moved from the body's tail to the headline; the body
      // keeps the written-quote substance and drops its now-redundant final clause.
      { title: "No payments until project completion", match: ["price","pricing","quote","estimate","honest","upfront","no pressure","payment","deposit"], body: "You receive a written quote detailing the scope, materials and cost before any work begins. No deposit is required. Payment is due only when the project is complete and you are satisfied with the result." },
      { title: "Filing a claim made easy", match: ["insurance","insurer","adjuster","claim"], body: "For storm damage, we inspect, photograph and document the damage to the standard insurance adjusters require, then communicate with your insurer directly on your behalf. You are kept informed at every step without having to manage the process yourself." },
      { title: "Job-specific materials", match: ["shingle","material","hail","storm","tpo","siding"], body: "Every material is specified for your particular home: the pitch of the roof, its exposure and the local climate. That means impact-resistant shingles where hail is a recurring concern, membrane systems on low-slope sections, and fiber cement or vinyl siding matched to the existing wall." },
      { id: "warranty", title: null, match: ["warranty","stood behind","came back","fixed it"], body: "Our manufacturer certifications allow us to offer coverage that extends beyond a standard installer warranty, in addition to our own 25-year workmanship warranty. Should an issue arise, the same local office that completed your project will resolve it." },
    ],
  },

  // 6 — PARTNERS. Live heading: "ONLY THE HIGHEST QUALITY ROOFING & SIDING PRODUCTS" — rewritten
  // on instruction; the superlative was doing no work.
  partners: {
    eyebrow: "What we install",
    heading: "Materials from manufacturers who stand behind them",
    intro: "We install products with real manufacturer warranties and training behind the installation, because a warranty is only as good as the crew that fits the material.",
  },

  // 7 — PAYING FOR IT. Live heading: "Quality Roofing Shouldn't Wait for Your Savings Account" —
  // rewritten on instruction. The live body advertises financing terms and contains one of the
  // three "guarantee" uses; both are gone. FINANCING TERMS ARE GATED — the section says nothing
  // about monthly payments, APR or a lender until claims.js carries the lender's own numbers.
  paying: {
    eyebrow: "Paying for the work",
    heading: "A failing roof gets more expensive the longer it waits",
    body: [
      "Storm damage does not arrive at a convenient moment, and a small leak becomes decking, insulation and drywall if it is left through a winter. The least expensive version of most of these jobs is the one done before the damage spreads.",
      "That is the honest argument for looking at it now rather than a sales one. The inspection costs nothing, the written quote costs nothing, and if the answer is that it can safely wait a season, we will tell you that too.",
    ],
  },

  // 8 — LOCATIONS. Every value here comes from markets.js — no address or phone is typed on this
  // page. Three offices, three real addresses, three real numbers.
  locations: {
    eyebrow: "Where we are",
    heading: "Three offices across Ohio and Missouri",
    intro: "Each one is locally owned and run, with its own crew and its own phone number.",
  },

  // 9 — FAQ. All eight questions from the live page, answers rewritten. The live heading reads
  // "…Roofing Services in Blue Ash, OH" — a city-page heading leaked onto a national page — so
  // this one is national. Every gated claim has come out of the answers.
  faq: {
    heading: "Questions we get asked most",
    intro: "The same eight questions come up on nearly every call. Here they are with straight answers.",
    items: [
      { q: "Are you licensed and insured?",
        a: "Yes — fully licensed for the work we carry out in Ohio, Kentucky and Missouri, with liability cover and workers' compensation so both your property and our crew are covered. We are happy to send the certificates before you commit to anything." },
      { q: "Do I have to pay anything upfront?",
        a: "There is no deposit to book an inspection and no charge for the quote. Payment terms for the work itself are set out in your written quote before anything starts, so there is nothing to discover later." },
      { q: "How long does a typical roof replacement take?",
        a: "A straightforward ranch is usually a single day. A larger two-story with a complex roofline runs two to three. Weather moves the schedule and we tell you when it does. Emergency repairs we can often get to the same day or the next." },
      { q: "Do you work with insurance companies on storm damage claims?",
        a: "Yes, and we handle the paperwork. We inspect, photograph and document the damage the way an adjuster needs it documented, meet them on site where we can, and deal with them directly afterwards so you are not in the middle of it." },
      { q: "What roofing and siding materials do you install?",
        a: "Architectural asphalt shingles for most roofs, impact-resistant shingles where hail keeps coming back, and TPO, EPDM or modified bitumen on low-slope and flat. For siding, James Hardie fiber cement and vinyl. We only fit things we would put on our own houses." },
      { q: "How quickly can you provide a free estimate?",
        a: "Usually within about 24 hours. Call (844) 426-8222 or send the form and we will book a time that suits you. Someone will walk the property, answer your questions and leave you with clear pricing in writing before any work is agreed." },
      { q: "What areas do you serve?",
        a: "Greater Cincinnati and Northern Kentucky, Columbus and Central Ohio, and Greater St. Louis. Each market is locally owned and operated. If you are not sure whether your street is covered, call and ask — it takes a minute." },
      { q: "What makes Coldstream different from other contractors?",
        a: "One project manager who stays on your job from quote to cleanup. Local ownership in each market rather than a national brand with a local number. And a written quote up front, with an honest answer when a repair beats a replacement." },
    ],
  },

  // 10 — FINAL CTA. Live: "TAKE THE NEXT STEP" / "Call Or Schedule Your Free Estimate".
  cta: {
    eyebrow: "Take the next step",
    heading: "Book a free inspection",
    body: "Tell us what is going on and we will come and look at it. Free, no obligation, and a written quote at the end of it — wherever you are in our service area.",
  },
};
