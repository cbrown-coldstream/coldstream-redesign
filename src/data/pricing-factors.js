// CALCULATOR COST FACTORS — supplied by the owner, never invented. Everything here is null.
//
// WHY A SEPARATE FILE. The Rambow SEO review (2026-09-09) asked for one reusable calculator
// across siding, James Hardie, windows and gutters, with its multipliers in their own module so
// the owner can fill every number in one pass. This replaces `PRICING` in data/leads.js, which
// held the same idea for roofing only. ServiceCalculator.astro reads this and nothing else.
//
// THE RULE IS THE CLAIMS RULE. A calculator that outputs a dollar figure is making a price claim,
// and the live WordPress site's "$8,500–$18,000" and "$12,000–$15,000" are exactly the unsourced
// numbers the claims gate exists to stop (they are on verify-build's banned list). So: a service
// with a null entry renders a labelled pending card and no number, anywhere. The moment its
// entry is filled the same component becomes the working calculator — no template change.
//
// OUTPUT IS ALWAYS A RANGE. `low` and `high` are per-unit rates; the component multiplies both by
// the size and the tier and prints "typically $X–$Y". Never a single figure.
//
// ── THE SHAPE, PER SERVICE ───────────────────────────────────────────────────────────────────
//
//   siding: {
//     unit: "sqft",                       // what the homeowner enters
//     unitLabel: "Home square footage",   // the input's label
//     min: 800, max: 6000, step: 50, default: 1800,
//     low: 0, high: 0,                    // $ per unit, before the tier multiplier
//     tiers: { good: 1.0, better: 1.25, best: 1.6 },     // keys are the labels shown
//     tierLabel: "Material tier",
//     sizes: [1200, 1800, 2400, 3200],    // rows of the no-JS fallback table
//     basis: "closed jobs, Cincinnati/Columbus/St. Louis, Jan–Dec 2025",   // where the rates came from
//     approvedBy: "Craig", date: "2026-__-__",
//   }
//
//   windows uses unit "openings" (count of windows), gutters uses "linearFeet". `hardie` is the
//   James Hardie sub-page's own entry, because fiber cement prices apart from vinyl.
//
// ⚠ NO FINANCING HERE. Rates only. A monthly payment or APR belongs to a lender's disclosure,
// not to a calculator (Regulation Z — see offers.js).
export const PRICING_FACTORS = {
  roofing: null,   // ⚠ owner to supply — per sqft of roof or of home footprint; say which in `unitLabel`
  siding: null,    // ⚠ owner to supply
  hardie: null,    // ⚠ owner to supply — James Hardie fiber cement, separate from vinyl
  windows: null,   // ⚠ owner to supply — per opening
  gutters: null,   // ⚠ owner to supply — per linear foot
};

export const factorsFor = (service) => PRICING_FACTORS[service] ?? null;

/** Named on every build until the owner fills them. */
export const PRICING_FACTORS_PENDING = Object.entries(PRICING_FACTORS)
  .filter(([, v]) => !v)
  .map(([k]) => [`pricingFactors.${k}`, "per-unit low/high rates and tier multipliers from closed jobs — calculator renders its pending card until then"]);
