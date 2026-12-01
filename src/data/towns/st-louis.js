// TOWN COPY — St. Louis market. One entry per served town, for /st-louis/locations/{slug}/.
//
// WHY THIS FILE EXISTS. The old WordPress site carried 100+ neighborhood pages that were one
// skeleton with the town name swapped, and the SEO audit found they ranked for nothing: a page
// that would still be true with another town's name dropped in has nothing to rank for. The
// owner still wants every served town to have its own indexable page, so the rule this file is
// written under is the opposite of the old one:
//
//   EVERY TOWN'S COPY SAYS THINGS ONLY THAT TOWN COULD SAY. No sentence is reused across
//   entries, even reworded. Openings, structure and FAQ questions vary on purpose.
//
// WHAT IT IS DRAFTED FROM. General local knowledge of each place — its housing eras, county,
// terrain, tree cover and how it is incorporated — and what those things do to a roof, siding,
// windows and gutters. It is NOT drafted from job data: there is none yet, so no entry says a
// job was done anywhere. Where a fact was uncertain it was left out rather than guessed. Every
// entry is `confirmed: false` until the St. Louis GM has read it; a GM correction is
// authoritative over anything here.
//
// WHAT IT MAY CLAIM ABOUT THE COMPANY. Only the approved set: licensed and insured, free
// no-obligation inspections, the 25-year workmanship warranty, that we pull the permits, that
// nothing is owed until completion, and that the quote is written after the inspection. No
// years in business, no counts, no ratings, no prices. Market facts that bind the copy: the
// St. Louis market is shingle and low-slope roofing only, with no metal and no commercial work.
//
// SHAPE.
//   slug / name / state / county / kind   identity; `kind` is city | village | CDP | neighborhood | community
//   hook                                  ≤ 70 chars, no trailing period, used in the meta description
//   intro[]                               2–4 paragraphs, 200–300 words: the town and its housing,
//                                         what local conditions do to exteriors, how a job runs here
//   watch[]                               2–3 town-specific things the inspection looks for
//   faq[]                                 exactly 3, questions unique to this town
//   confirmed / note                      GM sign-off state

export const TOWNS = [
  {
    slug: "affton",
    name: "Affton",
    state: "MO",
    county: "St. Louis County",
    kind: "CDP",
    hook: "Post-war brick ranches under Gravois Road's grown-up oaks",
    intro: [
      "Affton grew up fast after the war, and most of it still looks the way it did when it was new: compact brick ranches and bungalows on tidy lots between Gravois Road and the city line, with Grant's Farm on its edge. It has never incorporated, so it is a census-designated place rather than a city, and the housing is remarkably consistent for that reason. Low hip roofs, short overhangs, one chimney and a detached garage out back are the usual pattern.",
      "Those hip roofs are easy roofs, which is a mixed blessing. They shed hail well, but their pitch is low enough that granule loss shows up early, and the original gutters were often a size too small for the trees that have grown over them since. Brick veneer walls hold up; the wood at the eaves and the soffit boards do not, and on a house that has had two or three roofs the fascia is where we look first. Original steel casement windows still turn up here, and they are the reason a lot of Affton front rooms are cold in January. Siding is a smaller part of the work here than elsewhere in the county, because the walls are brick, but the gables, dormers and rear additions on these ranches were finished in wood or aluminum, and that is where the paint has gone and the aluminum has dented.",
      "Because Affton is unincorporated, the permit comes from St. Louis County, and we pull it.",
    ],
    watch: [
      { h: "Undersized gutters under grown trees", p: "Gutters sized for a 1955 sapling now sit under a full oak. Overflow at the corners stains the brick and rots the fascia behind it. Larger downspouts and a guard fix more here than a new roof does." },
      { h: "Steel casements past their life", p: "Original steel windows conduct cold straight through the frame and rarely seal any more. Replacing them changes the feel of the front room more than any other single job on these houses." },
      { h: "Low-pitch hip roofs and granule loss", p: "A low pitch holds water a beat longer, and hail bruises show sooner as bald patches. Grit in the splash blocks after a storm is an early sign that the roof is wearing." },
    ],
    faq: [
      { q: "Does Affton need a building permit for a roof replacement?", a: "Yes. Affton is unincorporated, so the permit is a St. Louis County permit rather than a municipal one. We pull it as part of the job and the inspector's sign-off comes to you." },
      { q: "My Affton ranch has original steel windows. Can they be replaced without damaging the brick?", a: "Usually, yes. The steel frames sit in the masonry opening, and the new unit is sized to that opening so the brick is not disturbed. We measure every opening before ordering." },
      { q: "Which is the bigger risk on an Affton roof, hail or the trees?", a: "Hail decides when the roof gets replaced. The trees decide how long the gutters last in between. Both get checked on the same free inspection." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "arnold",
    name: "Arnold",
    state: "MO",
    county: "Jefferson County",
    kind: "city",
    hook: "Frame homes on Jefferson County hills above two rivers",
    intro: [
      "Two rivers shape Arnold. The Meramec runs along its northern edge on its way to the Mississippi, and the ground climbs steeply away from both, so most of the city sits on hills with a floodplain below. It is the largest city in Jefferson County and it was built mostly between the 1960s and the 1990s: split-foyers and ranches on the older streets, larger two-story frame homes in the newer subdivisions off Highway 141 and I-55.",
      "Frame construction means siding matters more here than in the brick suburbs closer to the city. A lot of Arnold wears its original vinyl or hardboard, and hardboard from that era swells at the bottom edge once the paint fails. The windows in those split-foyers are the builder's aluminum sliders more often than not, and they sweat through a Jefferson County winter. Gutters on the hill streets have to carry a steep roof's runoff down a slope, so a downspout that ends at the corner simply sends the water back toward the foundation. Hail comes in from the southwest with little to slow it, and the exposed ridge lots take the worst of the wind. Down in the low ground near the river the problem is different: water rather than storms, and a home that has been through a flood needs the sheathing and the bottom siding courses checked, not just the roof.",
      "Arnold issues its own building permits, separate from the Jefferson County office, and we handle that filing before the crew is scheduled.",
    ],
    watch: [
      { h: "Hardboard siding swelling at the bottom", p: "The lap siding on 1980s Arnold homes was often hardboard. Once paint fails, the lower edge drinks water and swells. It looks like a paint problem and it is a replacement problem." },
      { h: "Ridge lots take the wind", p: "Houses on the high ground get the full run of a summer gust front. Lifted tabs on the windward slope are the usual find after a storm, and they do not leak until later." },
      { h: "Low ground near the Meramec", p: "A house that has taken floodwater needs the wall sheathing and lowest siding courses opened up, not just repainted. We check for that on the inspection." },
    ],
    faq: [
      { q: "Is the permit for an Arnold roof a city permit or a Jefferson County permit?", a: "Inside the city limits it is a City of Arnold permit. Just outside, in unincorporated Jefferson County, it comes from the county. We check the address and pull the right one." },
      { q: "How does hail damage show on vinyl siding in Arnold?", a: "As cracks and half-moon breaks on the south and west walls, usually low on the wall where the stones bounce. Roof damage and siding damage often belong to the same claim, so we document both." },
      { q: "Are impact-resistant shingles worth it on Arnold's exposed hillside lots?", a: "On a ridge lot with open exposure to the southwest, often yes. They resist bruising, which is what shortens a shingle's life here. We show you the cost difference in the written quote." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "ballwin",
    name: "Ballwin",
    state: "MO",
    county: "St. Louis County",
    kind: "city",
    hook: "Split-levels and ranches under a full West County canopy",
    intro: [
      "Ballwin filled in during the 1960s and 1970s, when Manchester Road was still the way out to the country and subdivisions went up a cul-de-sac at a time. What it has now is a dense run of split-levels, ranches and early two-stories on modest lots, with the trees the developers planted grown into a canopy that covers most streets by June. It is one of the larger cities in West County by population, and its housing is more uniform in age than most of its neighbors.",
      "Fifty-year-old houses on fifty-year-old trees means the work here is often about water. Gutters fill twice a year and overflow at the inside corners, the fascia behind them softens, and the shaded north slopes hold moisture long enough to grow moss on the shingles. Split-levels carry two rooflines that meet a wall at different heights, and the step flashing where the upper roof meets the side of the second floor is a common leak that shows up as a stain in a lower-level ceiling. The siding is usually the second skin these houses have worn: aluminum or early vinyl over the original wood, and it is often loose at the corners. Windows from the 1980s replacement wave are now reaching the end of their seals.",
      "Ballwin is incorporated, and we confirm which office issues the permit for your address before the job is scheduled, then pull it.",
    ],
    watch: [
      { h: "Split-level wall flashing", p: "Where the lower roof meets the upper floor's wall, the step flashing is the leak point. Water runs down inside the wall and shows up as a stain one level below, which is why it is often blamed on the wrong roof." },
      { h: "Moss on shaded north slopes", p: "Under a full canopy the north side of the roof never dries. Moss lifts the shingle edges and holds water against the mat. We check how far it has gone before deciding between a cleaning and a replacement." },
      { h: "Fascia behind overflowing gutters", p: "Gutters under mature oaks overflow at the corners, and the board behind them rots from the top edge down. We probe it on the inspection, because a new gutter hung on soft fascia pulls loose within a season." },
    ],
    faq: [
      { q: "My Ballwin split-level has a water stain in the lower-level ceiling. Is that the roof?", a: "Often it is the flashing where the lower roof meets the upper wall rather than the shingles. We trace it from the attic and the outside wall, and the written findings say which it is." },
      { q: "Do gutter guards make sense under Ballwin's trees?", a: "On most streets, yes. A guard will not stop every leaf, but it keeps the gutter from filling twice a year. We price it as an option, not as part of the base quote." },
      { q: "Is there siding under the aluminum on my Ballwin house?", a: "Usually the original wood is still there. We check its condition at a corner before quoting, because it changes how the new siding is fastened." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-11-04 (town added by Greg Morse). GM to confirm housing and permit office.",
  },

  {
    slug: "chesterfield",
    name: "Chesterfield",
    state: "MO",
    county: "St. Louis County",
    kind: "city",
    hook: "Big rooflines on the bluffs above Chesterfield Valley",
    intro: [
      "Chesterfield is really two places. The Valley is Missouri River bottomland, flooded in 1993 and since built out as the retail and office strip along the highway. Above it, on the bluffs and rolling ground east of the river, is where people live: subdivisions from the 1970s through the 2000s, mostly large two-story homes with brick or stone fronts, siding on the other three sides, and rooflines with more hips, valleys and dormers than anything in the older suburbs. It is one of the biggest cities in the county by area and it did not incorporate until 1988.",
      "Complex roofs are where a hailstorm finds its openings. A valley collects the runoff of two slopes and it is also where an impact does the most, so the inspection here spends longer on valleys, on step flashing at the many wall-to-roof junctions, and on the boots of all the penetrations a large house carries. Summer heat on a roof that size makes attic ventilation matter more than on a ranch. All those hips and dormers also mean gutter runs that turn corners, and an inside corner with no splash guard is where the overflow shows up on the brick. Windows on these two-stories are big builder units with a lot of glass, and the seals from the earlier subdivisions are fogging in the sun-facing bays. Where the brick front meets the sided walls, the transition trim is a common leak path, and vinyl that was hung tight on a big elevation buckles in August.",
      "Chesterfield runs its own building department and most subdivisions have an HOA with color and material rules, so we pull the permit and help with the paperwork.",
    ],
    watch: [
      { h: "Valleys on a complex roof", p: "Every extra hip and dormer adds valleys, and valleys take hail and runoff both. We photograph each one on the inspection; that is where these roofs leak first." },
      { h: "Brick-to-siding transitions", p: "A brick front and sided sides meet at a vertical joint on each corner. If it was caulked rather than flashed, it opens with the seasonal swing. We reflash it when the siding comes off." },
      { h: "Ventilation on a large attic", p: "A big two-story attic under summer sun cooks a roof from below if the soffit intake is blocked. We check intake and ridge exhaust together on every Chesterfield roof." },
    ],
    faq: [
      { q: "Do you handle the HOA approval for a roof or siding color in Chesterfield?", a: "We pull the city permit and give you the product and color documentation your HOA asks for. Some associations want a form signed; we fill in our part." },
      { q: "Why does a Chesterfield roof quote take longer to prepare than a ranch quote?", a: "Because the roof has more parts. Each valley, dormer and wall junction is measured and photographed, and the quote lists them, so you can see what is being priced." },
      { q: "Was my Chesterfield roof hit by the same storm that hit the neighbors?", a: "Not necessarily. A hail cell can be a few streets wide. The inspection reads your slopes on their own, and we tell you in writing what we did and did not find." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "clayton",
    name: "Clayton",
    state: "MO",
    county: "St. Louis County",
    kind: "city",
    hook: "Century-old brick and steep slate-era rooflines in the county seat",
    intro: [
      "Clayton is the seat of St. Louis County and its residential streets are older than its skyline suggests. Away from the office towers, the housing runs from the 1910s to the 1930s: substantial brick and stucco homes on quiet blocks, with steep pitches, multiple chimneys, dormers on every side and often a slate or tile roof that has outlived its flashing. A smaller band of mid-century homes sits on the edges, and Washington University's campus spills over the city line.",
      "A steep, complicated roof from that era was built to be worked on by hand, and the details are what fail: galvanized valleys, step flashing behind brick, and built-in gutters that carry water inside the cornice instead of in a hung trough. When those built-in gutters rust through, the water goes into the wall. Hail marks read differently on an old roof than on a new one, and an adjuster will want a careful record. Windows are the other big item; original wood double-hungs are handsome and drafty, and replacement here is about matching the profile.",
      "The permit comes from the City of Clayton, which reviews closely, and pulling it is part of the job.",
    ],
    watch: [
      { h: "Built-in gutters behind the cornice", p: "Many 1920s Clayton homes carry gutters inside the cornice. Once the liner fails the leak shows on the plaster, not the ceiling. We open and line them properly or convert to a hung system." },
      { h: "Flashing behind brick and stucco", p: "Step flashing that was pointed into old mortar has usually let go. We cut new reglets and reflash rather than caulk over it." },
      { h: "Matching original window profiles", p: "A replacement window in a 1920s facade should look like it belongs. We measure the muntin pattern and sightlines so the new unit reads as original from the street." },
    ],
    faq: [
      { q: "Will a Clayton roof replacement need city review beyond a standard permit?", a: "It depends on the street and the scope. The city permits every roof; some homes sit in areas with added review. We find out before quoting and handle the paperwork either way." },
      { q: "Can you keep the look of an old Clayton roof with an architectural shingle?", a: "A heavier dimensional shingle in a slate-gray blend reads well on a steep pitch. We bring samples up the ladder so you can see them against the brick." },
      { q: "What is a built-in gutter and why does mine leak into the wall?", a: "It is a trough built into the roof edge and lined with metal. When the metal rusts through, water drops inside the cornice. The fix is a new liner or a change to hung gutters." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "crestwood",
    name: "Crestwood",
    state: "MO",
    county: "St. Louis County",
    kind: "city",
    hook: "Route 66 ranches along Watson Road",
    intro: [
      "Watson Road through Crestwood was Route 66, and the city grew up along it in the years after the war: long streets of brick-front ranches from the 1950s and 1960s, mostly single-story, with attached garages and low, wide roofs. The old mall site on Watson has been cleared and rebuilt, but the housing has changed little, and the trees planted with those first houses are now full size. Gravois Creek and Grant's Trail follow the low ground on the eastern side.",
      "A long, low ranch roof is a wide target for hail and it drains slowly, so the eaves stay wet after a storm and the first course wears out early. Brick fronts hide the fact that the sides and back are often frame, with siding that has been painted more times than it can take. Aluminum windows from the 1960s are common and they sweat in winter. Gutters matter here because the trees are big and the roofs are wide: one clogged downspout backs up a long stretch of eave.",
      "Crestwood is a city, permits its own work and inspects it closely. We pull the permit and meet the inspector.",
    ],
    watch: [
      { h: "Eaves on a low, wide roof", p: "Slow drainage on a shallow pitch keeps the first course wet. That is where the shingles on a Crestwood ranch usually go first, and where ice sits in January." },
      { h: "Frame sides behind a brick front", p: "The front is brick; the sides and back often are not. Old painted siding back there is what needs replacing, and the wrap under it is worth checking." },
      { h: "Aluminum windows that sweat", p: "Single-pane aluminum windows conduct cold and drip condensation onto the sill. It rots the stool. A replacement unit stops it." },
    ],
    faq: [
      { q: "Does Crestwood inspect roofing and siding work?", a: "Yes, the city permits and inspects it. We pull the permit and are on site for the inspection so you do not have to be." },
      { q: "My Crestwood ranch has a brick front and painted siding on the sides. Can you match the two?", a: "We can side the frame walls in fiber cement or vinyl in a color that sits well against the brick, and bring samples to the house so you see them in daylight." },
      { q: "Are the trees on my Crestwood lot the reason the gutters overflow?", a: "Usually. A wide roof drains into a few downspouts, and one blocked outlet backs up a long eave. Cleaning helps; a guard fixes it." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "creve-coeur",
    name: "Creve Coeur",
    state: "MO",
    county: "St. Louis County",
    kind: "city",
    hook: "Mid-century homes on big wooded lots along Olive",
    intro: [
      "Creve Coeur built its reputation on lot size. Along and off Olive Boulevard the city is mostly 1950s to 1970s homes set well back from the street on wooded acre and half-acre parcels, many of them long ranches and split-levels with low hip roofs and wide overhangs, and many since replaced by much larger houses on the same lots. Corporate campuses share the city with those quiet streets, and the two rarely meet.",
      "Trees are the story here. Big oaks and sweetgums over a low-pitched roof mean shade, moss, slow drying and a gutter load that would overwhelm a standard five-inch trough. Sweetgum balls in particular jam downspouts. The wide overhangs are good for the walls and hard on the soffits, which need real intake vents rather than the decorative ones a lot of these houses were built with. The walls under those overhangs are a mix of brick and cedar or hardboard siding, and the cedar has done well in the shade while the hardboard has not; a wall that looks sound from the driveway can be soft at the bottom course. The bigger newer homes have the opposite issue: complicated rooflines with more valleys than trees, and a hail inspection that takes longer. Both kinds of house sit under the same summer storms. The windows on the ranches are large: wall-width picture units and floor-to-ceiling glass facing the wooded back yards, single-glazed originals in aluminum or wood frames that have moved with the house, and replacing them at that size is a measured job rather than a catalog order.",
      "The City of Creve Coeur issues the permit, and we pull it. The inspector is met by us, not by you.",
    ],
    watch: [
      { h: "Sweetgum balls in the downspouts", p: "They are the one thing a coarse gutter guard lets through and a downspout does not. A finer mesh and a larger outlet solve it. We look for the tell-tale overflow stain first." },
      { h: "Soffit intake that does not breathe", p: "Wide overhangs look vented and often are not. A hot, sealed attic ages the shingle from underneath. We open real intake when the roof comes off." },
      { h: "Moss under the canopy", p: "Shaded low-pitch roofs grow moss along the shingle edges. It lifts them and holds water. A zinc strip at the ridge helps; a cleaned, dried roof helps more." },
    ],
    faq: [
      { q: "The trees over my Creve Coeur roof are protected. Can you still work around them?", a: "Yes. We stage from the ground and the driveway and tie back low limbs rather than cut them. If a limb is actually on the roof, we tell you and you decide." },
      { q: "Do wide overhangs on a mid-century Creve Coeur house need special soffit work?", a: "Often. The original soffit panels were frequently solid with a few token vents. Continuous vented soffit is a routine add when the roof is replaced and it helps the attic." },
      { q: "Will a large new home in Creve Coeur get the same inspection as a ranch?", a: "Yes, and a longer one. More valleys and junctions means more to photograph. The written quote lists them so you can see what was found." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "des-peres",
    name: "Des Peres",
    state: "MO",
    county: "St. Louis County",
    kind: "city",
    hook: "Hip-roofed two-stories on Manchester Road's rolling hills",
    intro: [
      "Des Peres is the small city around the shopping center at Manchester and I-270, and away from that corner it is almost entirely residential: rolling streets of 1960s through 1980s homes, a mix of ranches and two-stories, with brick fronts and sided sides, hip roofs, and attached garages facing the street. Lots are generous without being huge, and the trees planted when the streets were laid out are mature now. The city has kept the housing consistent.",
      "The hip roof is the Des Peres roof, and it has a strength and a weakness. It is stable in wind, with no gable end to catch a gust front, but every hip is a line of cap shingles and every cap is a small target for hail. Cap damage is what we find most often after a storm here. The windows on the two-stories were mostly the builder's aluminum or early vinyl units, and a fogged double-pane visible from the driveway means the seal has failed. The long, straight eaves that come with a hip roof mean long gutter runs, and a long run needs the right fall and enough downspouts or it holds water in the middle. Brick-front homes have a vertical joint where the brick returns and the siding starts; if that was never flashed, it is the leak you cannot find from inside.",
      "Des Peres issues its own permits, and we pull them as part of the job.",
    ],
    watch: [
      { h: "Hip caps after hail", p: "The ridge and hip caps on these roofs are what a stone hits square. Cracked caps let water into the ridge line. We count them on the inspection and note them for a claim." },
      { h: "Long gutter runs that pond", p: "A hip roof gives you one long eave per side. If the run sags or lacks a downspout, water sits in the middle and freezes in January. Fall and outlets are the fix." },
      { h: "Brick return to siding", p: "Where the brick front turns the corner and the siding begins, the joint moves with the seasons. Flashing, not caulk, keeps it dry." },
    ],
    faq: [
      { q: "Why did the adjuster count my Des Peres hip caps separately?", a: "Because caps take hail differently from field shingles and are replaced separately. We document them separately for the same reason, so the claim and the quote line up." },
      { q: "Is Des Peres a city permit or a county permit for siding?", a: "City. Des Peres permits its own exterior work. We pull it and arrange the inspection." },
      { q: "My gutters overflow in the middle of the run in Des Peres. Why?", a: "A long straight run on a hip roof has to fall to its outlets. If it has sagged or was hung level, it ponds midway. We rehang it with fall or add a downspout." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "ellisville",
    name: "Ellisville",
    state: "MO",
    county: "St. Louis County",
    kind: "city",
    hook: "1980s two-stories on the far end of Manchester Road",
    intro: [
      "Manchester Road runs the length of Ellisville, and the neighborhoods either side of it filled in mostly during the 1970s, 1980s and 1990s: two-story frame homes with brick or stone on the front elevation and siding elsewhere, cul-de-sac subdivisions, and a share of ranches on the earlier streets. It is one of the westernmost cities in the county, on the edge of the open country toward Wildwood, and the ground rolls hard toward the Meramec valley to the south.",
      "This is vinyl and aluminum country, hung quickly by production builders, and thirty summers of St. Louis heat have found the panels that were nailed tight. They buckle, then they crack. The first roofs on these homes were three-tab shingles that have mostly been replaced once already, and the second roof is now old enough for hail to matter. With open ground to the west, a storm arrives with nothing to break it. Windows are builder-grade double-hungs whose seals have gone, showing as fog between the panes.",
      "Ellisville is a city and permits its own roofing and siding work; we pull the permit and schedule the inspection.",
    ],
    watch: [
      { h: "Vinyl hung tight in the 1980s", p: "Panels nailed hard cannot move, so they buckle in August. Once cracked they cannot be fixed. New siding hung loose to slide is the answer." },
      { h: "Second-generation roofs", p: "Most of these homes are on their second roof and it is old enough now for hail to shorten it. Granule grit in the downspouts is the first sign." },
      { h: "Fogged double-panes", p: "Builder-grade windows from the 1980s lose their seal and fog between the panes. The glass cannot be dried out. Replacement is the fix and it cuts the draft too." },
    ],
    faq: [
      { q: "Does Ellisville's open western exposure change what shingle you recommend?", a: "Sometimes. A storm reaches these homes without much to slow it, and an impact-resistant shingle resists the bruising. We give you both options in the written quote." },
      { q: "Can you replace only the siding that has cracked on my Ellisville house?", a: "We can, but the rest of the wall is the same age and the color has usually faded. We will tell you honestly if a patch will show." },
      { q: "Are Ellisville roof permits handled by the city?", a: "Yes. The city of Ellisville issues them from its own building office. We pull the permit and the inspector deals with us, not you." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "eureka",
    name: "Eureka",
    state: "MO",
    county: "St. Louis County",
    kind: "city",
    hook: "An old river town and new hillside streets along I-44",
    intro: [
      "Eureka began as a railroad town on the Meramec, and the oldest part of it still sits close to the river on low ground. Most of the city is newer than that: subdivisions climbed the hills either side of I-44 from the 1980s on, and the newest streets are only a few years old. Six Flags is the landmark most people know, but the housing is mostly two-story frame homes with brick fronts on the slopes and smaller older houses down near the original town.",
      "The two halves of Eureka have different problems. Up on the ridges, a house takes storms with little shelter, and a long run of exposed slope is where wind lifts shingle tabs first. Hilly lots also mean downspouts have to send a lot of water a long way before it is clear of the foundation, and many were cut short at the corner. Down near the river the concern is flooding, which reached parts of Eureka in the record Meramec floods of recent years. A house that has taken water needs its lowest siding courses and the sheathing behind them looked at, not just a pressure wash. The newer subdivisions are still on their first roofs, and builder-grade shingles from the 2000s are now at the age where hail finds them. Their windows are the same vintage, and the seals on the sunny side are starting to fog.",
      "Eureka is incorporated, and we confirm whether the city or the county issues your permit, then pull it.",
    ],
    watch: [
      { h: "Exposed ridge-top slopes", p: "Homes on the high ground take a storm without trees or neighbors to break it. Creased or lifted tabs on the windward slope are the usual find, and they tend to leak a season later rather than right away." },
      { h: "Downspouts on a slope", p: "On a hillside lot a downspout that ends at the corner sends water back under the house. Extensions or buried lines carry it clear. We look at where each one discharges." },
      { h: "After a Meramec flood", p: "If water reached the walls, the bottom courses of siding and the sheathing behind them need opening up. We check that before we quote anything above it." },
    ],
    faq: [
      { q: "My Eureka subdivision is from the early 2000s. Is the roof due?", a: "It may be close. Builder-grade shingles from that period are often at the end of their life now, and a hail season can bring that forward. The free inspection gives you a straight answer either way." },
      { q: "Our Eureka house flooded. Can you replace the damaged siding only?", a: "Yes, once we know how far the water got behind it. We open the lowest courses, check the sheathing, and quote the wall that actually needs work." },
      { q: "Who issues a roof permit in Eureka?", a: "That depends on the address. We check it for your house and pull the permit ourselves, so you do not have to deal with the office." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-11-04 (town added by Greg Morse). GM to confirm flood history wording and permit office.",
  },

  {
    slug: "fenton",
    name: "Fenton",
    state: "MO",
    county: "St. Louis County",
    kind: "city",
    hook: "Meramec bluffs and river bottoms along I-44",
    intro: [
      "Fenton is a river town that became a highway town. The old part sits low along the Meramec; the newer part climbs the bluffs and spreads along I-44 and Highway 30, and it includes the retail strip at Gravois Bluffs, built where a hill used to be. The housing follows that split: small older homes in the low ground, 1960s and 1970s ranches on the middle streets, and 1990s and 2000s subdivisions of larger frame homes up high. Part of what the mail calls Fenton is actually unincorporated Jefferson County.",
      "Homes on the bluff tops face the weather first, and the west and south slopes of those roofs show hail bruising and wind creasing before anything else in town. Down in the valley the concern is the river: a home that has taken water needs siding, sheathing and insulation checked before any new exterior goes on. In between, the mid-century ranches carry undersized gutters under big trees and aluminum windows past their life. Fenton's mix means two neighboring streets can need completely different work.",
      "Inside the city limits the permit is Fenton's; in the unincorporated part it is Jefferson County's. We check the parcel and pull the right one.",
    ],
    watch: [
      { h: "Bluff-top exposure", p: "The high subdivisions take the storm first. West and south slopes are read closely after any summer hail; that is where creasing and bruising show up." },
      { h: "Homes that have seen the river", p: "A house that flooded needs its lowest siding courses opened and the sheathing checked. Covering a wet wall with new siding is a mistake we will not make." },
      { h: "City or county line", p: "Fenton addresses straddle two jurisdictions. Which one you are in decides who permits the job; we find out before we quote." },
    ],
    faq: [
      { q: "My address says Fenton but I am in Jefferson County. Who permits my roof?", a: "Jefferson County, from its office in Hillsboro. If you are inside the Fenton city limits it is the city. We check the parcel record and pull the right one." },
      { q: "After the Meramec floods, what should I have checked on the outside of my Fenton house?", a: "The bottom siding courses, the sheathing behind them, and the sill area. Water wicks up. We open a section to look before we recommend anything." },
      { q: "Do the newer subdivisions on the Fenton bluffs need a different shingle?", a: "Often an impact-resistant one is worth the difference because of the exposure. We put both options in the quote and explain the trade." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "house-springs",
    name: "House Springs",
    state: "MO",
    county: "Jefferson County",
    kind: "community",
    hook: "Wooded Jefferson County acreage along Highway 30",
    intro: [
      "House Springs is unincorporated Jefferson County along Highway 30, the road that becomes Gravois once it reaches the city. There is no municipal boundary and no city hall; it is a community of wooded hills, larger lots and homes built mostly from the 1970s onward, most of them frame with vinyl or hardboard siding, some with brick on the front, and a share of manufactured and modular homes on acreage. The Big River is not far to the south, and the ground is steep and shaded almost everywhere.",
      "Deep shade does things to an exterior. Roofs here stay damp under the canopy, moss takes hold on the north slopes, and leaf litter fills gutters in a season. Siding on the shaded side grows a green film and holds moisture against the sheathing. Windows on the manufactured and 1970s frame homes out here are often the thin single-pane sliders they left the factory with, and a wooded lot that never sees direct sun keeps their frames wet. Long private drives and steep lots make staging a job different from a subdivision street; the dumpster and the delivery need planning. Hail and wind come through as they do everywhere in the region, and a tall oak over the house is a heavier risk in a storm than the hail is.",
      "The permit is issued by Jefferson County's office in Hillsboro, and we handle the filing.",
    ],
    watch: [
      { h: "Moss and shade on wooded lots", p: "Roofs under full canopy dry slowly. Moss along the shingle edges lifts them. We clean, check the underlayment, and talk about trimming before the new roof goes on." },
      { h: "Staging on a steep drive", p: "Deliveries and dumpsters need to reach the house. We walk the drive on the inspection and plan where things go, so nothing gets stuck or scars the yard." },
      { h: "Limbs over the roof", p: "A big oak over the ridge is the storm risk that matters most here. If a limb is resting on the roof we say so; the roof will not last under it." },
    ],
    faq: [
      { q: "Will your crew come out to acreage in House Springs?", a: "Yes. Jefferson County lots are on our regular schedule. The inspection is free regardless of how far up the road you are." },
      { q: "Who issues the permit for a roof in House Springs?", a: "Jefferson County, because House Springs is unincorporated. We pull it from the Hillsboro office and arrange the inspection." },
      { q: "How do I keep moss off a shaded roof in House Springs?", a: "Trim what you can, keep the gutters clear so the eaves dry, and have the roof cleaned properly rather than pressure-washed. We tell you on the inspection whether it is moss or a failing shingle." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "kirkwood",
    name: "Kirkwood",
    state: "MO",
    county: "St. Louis County",
    kind: "city",
    hook: "Railroad-town Victorians, ranches and teardown rebuilds",
    intro: [
      "Kirkwood was laid out along the railroad before the Civil War, which makes it the oldest suburb in the county, and its housing shows every decade since. Around the downtown and the Amtrak station are frame and brick homes from the 1890s through the 1930s with steep gables and dormers; the outer streets are 1950s ranches; and on all of them the teardown has arrived, so a hundred-year-old cottage often sits beside a new two-story twice its size. The trees are as old as the town.",
      "That range means three different roofs on one street. The old houses have steep pitches that shed water well and complicated flashing that does not, plus built-in gutters and chimneys that need real flashing cut into the mortar. The ranches carry the low-pitch, big-tree problems of the rest of South County. The new builds have complex rooflines, many valleys and plenty of hail exposure on their broad slopes. Kirkwood's canopy shades a lot of roofs and the shaded slopes grow moss and age early. Windows tell the same three-house story: rope-and-weight wood sashes on the pre-war streets, aluminum sliders on the ranches, vinyl on the new builds, and the historic-district streets ask that a replacement look like what it replaces.",
      "Kirkwood permits its own work and reviews exterior changes in its historic districts, and we pull the permit and handle that review.",
    ],
    watch: [
      { h: "Historic-district review", p: "Some Kirkwood streets require review of exterior changes before the permit issues. We prepare the material and color submission and go to the meeting if needed." },
      { h: "Steep old roofs, tired flashing", p: "A 1910 gable roof sheds water easily; its chimney and valley flashing is what fails. We reflash into the mortar rather than seal over it." },
      { h: "Canopy shade on every street", p: "Old trees mean north slopes that stay wet. Moss and early aging on the shaded side are normal here and get read separately." },
    ],
    faq: [
      { q: "Does Kirkwood require approval before I replace siding on an older home?", a: "In the historic districts, yes; elsewhere it is a standard city permit. We find out which applies to your address and submit whatever is needed." },
      { q: "Can a new-build roof in Kirkwood be hail-damaged even though it is only a few years old?", a: "Yes. Age does not protect a shingle from a stone. A young roof with hail bruising is a claim, not a replacement at your cost, and we document it that way." },
      { q: "My Kirkwood house is from the 1920s. Do you replace the built-in gutters?", a: "We reline them or convert to hung gutters, depending on the cornice and what you want the house to look like. Both options go in the written quote." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "lemay",
    name: "Lemay",
    state: "MO",
    county: "St. Louis County",
    kind: "CDP",
    hook: "Tight-lot bungalows between Jefferson Barracks and the river",
    intro: [
      "Lemay runs along the Mississippi south of the city line, from the mouth of the River Des Peres down toward Jefferson Barracks. It is unincorporated, a census-designated place rather than a city, and its housing is older and denser than the rest of South County: small brick and frame bungalows from the 1920s through the 1950s on narrow lots, with side yards barely wide enough for a ladder, detached garages on the alley, and a lot of original detail still in place.",
      "Narrow lots decide how a job runs. Gutters on the side walls drain into a strip of ground shared with the neighbor, downspouts sit inches from the property line, and ladders and dumpsters have to be placed with care. The bungalow roofs are steep at the front and sometimes almost flat over a rear addition, so one house can carry a shingle roof and a low-slope roof at once. Frame bungalows still wear asbestos-cement shingle siding in places, which is handled carefully rather than torn. Brick chimneys that have not been tuckpointed are where the leaks start. Windows on these bungalows are original wood double-hungs more often than in the rest of South County, painted shut on the side walls where nobody could reach them to work the sash.",
      "Lemay has no city hall to permit the work, so the permit is St. Louis County's and we pull it.",
    ],
    watch: [
      { h: "Side yards a ladder wide", p: "Close-set houses mean shared drainage and tight access. We plan downspout discharge so it does not flood the neighbor and set ladders without touching their wall." },
      { h: "Rear additions with flat roofs", p: "A pitched bungalow front and a low-slope kitchen addition need two roof systems. The junction between them is the leak. We flash it as a real transition." },
      { h: "Chimneys past their pointing", p: "Old brick chimneys with soft mortar cannot hold new flashing. We tell you when the mason needs to go first." },
    ],
    faq: [
      { q: "Can you get a dumpster and materials in on a narrow Lemay lot?", a: "Yes. We place the dumpster in the alley or on the street with the county's permission, and stage materials on the roof or the drive. We walk it with you on the inspection." },
      { q: "My Lemay bungalow has both a pitched roof and a flat back roof. Do you do both?", a: "Yes. Shingles on the front, a membrane on the low-slope rear, and the transition between them flashed properly. One quote covers both." },
      { q: "Is Lemay a county permit?", a: "Yes. There is no municipality in Lemay, so the county building office issues the permit. We pull it." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "maplewood",
    name: "Maplewood",
    state: "MO",
    county: "St. Louis County",
    kind: "city",
    hook: "Streetcar-era brick and frame on small lots off Manchester",
    intro: [
      "Maplewood grew up around the streetcar line on Manchester Road at the turn of the last century, and most of its housing is from those first thirty years: brick and frame homes from the 1900s to the 1920s, packed onto small lots, with steep front gables, flat-roofed rear additions and porches across the front. The old downtown along Manchester has come back to life. Deer Creek crosses the southern part of the city and floods the low ground beside it in a hard rain.",
      "Steep front gables and flat backs are the Maplewood roof, and the join between them is where water gets in. The gable sheds hail; the flat section collects it. Porch roofs, usually low-pitched and tacked onto a brick front wall, fail at the wall flashing. The gutters on a Maplewood house are often two systems, a hung gutter on the steep front and a scupper or internal drain on the flat back, and it is the flat one that clogs with the leaves off the street trees. Frame homes here have been resided more than once and there is often aluminum over asbestos-cement over the original clapboard, so opening a wall is a discovery. Original wood windows are handsome and rattle. The streets are narrow and lined with parked cars, which matters for the dumpster.",
      "Maplewood is a city, issues its own permits and inspects the work. We pull the permit and are on site when the inspector arrives.",
    ],
    watch: [
      { h: "Porch roofs against brick", p: "A low porch roof meets the front wall at a flashing line that was usually caulked. It leaks into the porch ceiling. We cut a reglet and flash it." },
      { h: "Layers of old siding", p: "Aluminum over asbestos-cement over clapboard is common. We plan for what is under there before the quote, not after." },
      { h: "Low ground along Deer Creek", p: "Homes beside the creek take water in a storm. Bottom siding courses and the sheathing behind them get checked before anything new goes on." },
    ],
    faq: [
      { q: "How do you handle a dumpster on a narrow, parked-up Maplewood street?", a: "We coordinate a spot with the city and use a smaller container where needed, and we tell you and the neighbors the dates in advance." },
      { q: "My Maplewood house has aluminum siding over something older. What is under it?", a: "Often asbestos-cement shingle or the original wood clapboard. We open a small section on the inspection to see, and price the job on what is there." },
      { q: "Does the City of Maplewood inspect a completed roof?", a: "Yes. The city permits and inspects exterior work. We schedule the inspection and are there for it." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "maryland-heights",
    name: "Maryland Heights",
    state: "MO",
    county: "St. Louis County",
    kind: "city",
    hook: "Split-levels between Creve Coeur Lake and the Missouri bottoms",
    intro: [
      "Maryland Heights is bounded by the Missouri River on its north and west, and Creve Coeur Lake and its park take up a big share of the low ground. The residential streets are on the higher land: subdivisions from the 1960s through the 1990s of ranches, split-levels and modest two-stories, mostly frame with brick fronts and vinyl or aluminum siding elsewhere. Westport and the entertainment district along the highway sit at the eastern end.",
      "Split-levels dominate here more than in the older suburbs, and a split-level has a short upper roof draining onto a lower one, a wall junction between them, and a garage-under wall that takes a lot of splashback. Aluminum siding from the 1970s has chalked and dented; vinyl from the 1990s has faded on the south walls. The windows in those same split-levels are mostly the builder's aluminum or first-generation vinyl, and the big lower-level units on the garage side take the splashback along with the wall. Open bottomland to the west gives a summer storm a clear approach, and hail arrives without much to slow it. Gutters on these houses are short runs with a lot of outlets, and the outlets are what clog.",
      "Maryland Heights permits its own exterior work, and the permit is ours to pull.",
    ],
    watch: [
      { h: "Upper roof draining onto lower", p: "On a split-level, the upper roof dumps onto the lower one at a wall. The step flashing there works hard. It is the first place we look." },
      { h: "Faded south walls", p: "1990s vinyl fades unevenly; the south and west walls go first. A color match for a repair is hard. We say so before promising one." },
      { h: "Storms off the bottomland", p: "With river bottoms to the west, hail has an open approach. West-facing slopes and walls get the closest read after a storm." },
    ],
    faq: [
      { q: "Why does the south side of my Maryland Heights house look a different color from the north?", a: "Sun. Older vinyl fades on the exposed walls. It is cosmetic until it goes brittle, and then it cracks. We tell you which stage yours is at." },
      { q: "Is the wall between my upper and lower roof leaking?", a: "On a split-level, often. Water from the upper roof hits that wall constantly. The inspection checks the step flashing and the kick-out at the bottom." },
      { q: "Does Maryland Heights issue its own building permits?", a: "Yes. It is a city with its own building department. We pull the permit and arrange the inspection." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "mehlville",
    name: "Mehlville",
    state: "MO",
    county: "St. Louis County",
    kind: "CDP",
    hook: "South County's biggest run of brick-front ranches",
    intro: [
      "Mehlville is the heart of unincorporated South County, a census-designated place larger than most of the county's cities, and it is where the brick-front ranch was built street after street through the 1950s, 1960s and 1970s. Lindbergh, Lemay Ferry and Tesson Ferry run through it, South County Center sits near its middle, and the side streets are long, gently curving and lined with trees that have had sixty years to grow.",
      "So many houses of the same age and shape mean the same failures show up on the same schedule. Roofs that were replaced in the same year after the same storm are ready together. Gutters have been fighting the same oaks for decades and the fascia behind them has lost. Brick veneer holds; the wood at the eaves and the soffits does not. Aluminum siding on the rear and side walls has chalked. Windows are single-pane aluminum or an early replacement whose seal has failed. Hail comes through often enough that most of these roofs have been through at least one claim.",
      "With no municipality here, the permit is issued by St. Louis County, and we file it before the work is scheduled.",
    ],
    watch: [
      { h: "Roofs that age in step", p: "Whole streets were reroofed after the same storm. If your neighbors are getting inspections, yours is the same age. The free inspection tells you where it stands." },
      { h: "Fascia and soffit rot behind brick", p: "The brick is fine; the wood trim at the eaves is not. Replacing rotted fascia with the gutter is standard scope on these houses." },
      { h: "Early replacement windows with failed seals", p: "A 1990s replacement window whose glass has fogged is done. The second replacement is worth doing right, with a proper sill pan." },
    ],
    faq: [
      { q: "Is Mehlville a city? Who issues my permit?", a: "It is not a city; Mehlville is unincorporated St. Louis County. The county issues the permit and we pull it." },
      { q: "The whole street in Mehlville was reroofed the same year. Does that matter?", a: "It means every roof is the same age and took the same weather. When one starts shedding granules, the rest are close. It is a good time for a free inspection." },
      { q: "Can the brick on my Mehlville ranch be left alone while the siding on the back is replaced?", a: "Yes. The brick front stays. We replace the frame walls' siding and flash the joint where it meets the brick, which is often what was leaking." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "oakville",
    name: "Oakville",
    state: "MO",
    county: "St. Louis County",
    kind: "CDP",
    hook: "1970s to 1990s subdivisions on the bluffs above the Mississippi",
    intro: [
      "Oakville is the bottom corner of St. Louis County, where the Meramec meets the Mississippi, and it is unincorporated: a census-designated place strung along Telegraph Road. Its housing is newer than Mehlville's next door. Most of it went up between the 1970s and the 1990s in subdivisions of two-stories and ranches with brick fronts and vinyl siding, on ground that ends at the river in the bluffs of Cliff Cave Park. Trees are younger here, planted with the houses rather than before them.",
      "Younger trees mean less shade and more sun, so Oakville's roofs age from heat and hail rather than moss. South and west slopes on these two-stories take the full summer, the shingles lose granules faster, and a hailstorm coming up the river valley hits them square. Vinyl siding from the 1980s was often hung tight and has buckled on the long side walls. The brick fronts are fine; the joint where they meet the siding at the corners was rarely flashed. Gutters here are less about leaves and more about capacity in a hard rain. Sun does the same to the windows: the vinyl and aluminum units on the south and west walls of these two-stories have warped sashes and failed seals while the north side still opens cleanly, so a whole-house window replacement is often really a two-elevation problem.",
      "Oakville is unincorporated, which makes this a St. Louis County permit; we file it as part of the job.",
    ],
    watch: [
      { h: "Sun-side slopes", p: "With less canopy, the south and west slopes bake. Granule loss shows there first. Ventilation makes a real difference to how long these roofs last." },
      { h: "Buckled vinyl on long walls", p: "Two-story side walls are long runs of vinyl, and panels nailed tight have buckled in the heat. They cannot be flattened. New siding hung loose is the fix." },
      { h: "Capacity in a downpour", p: "Big roofs, few trees: the gutters here overflow from volume, not leaves. Larger downspouts and outlets fix it." },
    ],
    faq: [
      { q: "Is Oakville part of a city, or is it a county permit?", a: "Oakville has never incorporated, so there is no city permit office. St. Louis County issues it and we handle it." },
      { q: "Why is my Oakville roof wearing out on one side only?", a: "Sun. The south and west slopes get the heat and most of the hail. The north slope can look a decade younger. We inspect them separately and say which needs what." },
      { q: "Do you replace vinyl siding on a two-story Oakville home in one go?", a: "Yes. The whole elevation comes off, the wrap is checked and repaired, and the new siding is hung to move with the heat. The quote covers the full job." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "ofallon",
    name: "O'Fallon",
    state: "MO",
    county: "St. Charles County",
    kind: "city",
    hook: "Thirty years of fast-built subdivisions off I-70",
    intro: [
      "O'Fallon grew faster than almost anywhere in Missouri through the 1990s and 2000s, and the housing shows it. Subdivision after subdivision went up off I-70, Highway K and Highway 364, most of them two-story homes with a brick or stone front, vinyl on the other three sides and an attached two-car garage. Whole neighborhoods were built by the same few production builders in the same few years, so the houses on a street tend to age together.",
      "That shared age is the most useful thing to know about an O'Fallon exterior. The first roofs on the 1990s streets are at or past the end of their life, and the 2000s streets are not far behind. Builder-grade shingles were the norm, and the vents and pipe boots that came with them are often the first thing to fail. Open ground means hail and wind arrive at full strength, and a storm that crosses a subdivision can mark every roof on it the same afternoon. The vinyl siding was hung quickly on large walls, and long runs that were nailed tight have buckled in the heat. Builder windows from the same years are losing their seals, and the gutters were sized for a bare lot rather than the trees that have since grown up beside them. Most subdivisions have an HOA, and its color and material rules decide what the new roof or siding can look like.",
      "O'Fallon is a city in St. Charles County, and we confirm the permit office for your address and pull the permit before the crew is booked.",
    ],
    watch: [
      { h: "Builder-grade first roofs", p: "Many homes here still have the roof they were built with. The shingles were an entry-level product and the pipe boots crack before the field fails. We check both on the inspection." },
      { h: "A whole street hit at once", p: "A storm cell crossing open ground can mark every roof in a subdivision the same afternoon. We document your slopes on their own rather than assuming what a neighbor's adjuster found." },
      { h: "Long vinyl runs on big walls", p: "Large two-story side walls carry long panels, and a panel nailed tight cannot move with the heat. Waves in the siding on a sunny wall are the first sign." },
    ],
    faq: [
      { q: "Half my O'Fallon street is getting new roofs. Do I need one too?", a: "Not necessarily. Same builder and same age is a reason to look, not a verdict. The free inspection tells you what your roof shows, in writing." },
      { q: "Will you work within my O'Fallon HOA's approved colors?", a: "Yes. We give you the product and color sheets your HOA asks for, and the quote is written to their approved list." },
      { q: "Do you cross the river for O'Fallon jobs?", a: "Yes. St. Charles County is part of our regular St. Louis area." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-11-04 (town added by Greg Morse). GM to confirm housing and permit office.",
  },

  {
    slug: "richmond-heights",
    name: "Richmond Heights",
    state: "MO",
    county: "St. Louis County",
    kind: "city",
    hook: "1920s brick blocks between the Galleria and Clayton Road",
    intro: [
      "Richmond Heights is an inner-ring city known for the shopping at the Galleria and the interstate that runs through it, but its residential streets are much older and quieter than that. North of the highway and along Clayton Road the housing is 1920s and 1930s brick: two-story homes with hip and gable roofs, dormers, wood windows and detached garages. South of it are 1940s and 1950s streets of smaller brick homes. Deer Creek runs through the low ground at the southern edge.",
      "Brick two-stories of that age have flashing problems more than shingle problems. Chimneys, dormer sidewalls and the valleys between the main roof and the dormers are where water gets in, and eighty-year-old mortar does not hold a new counterflashing without pointing. Slate survives on a few of these roofs and asphalt has replaced it on most. Siding is rare on the brick streets but not absent: the dormer cheeks and the gable peaks are wood or asbestos shingle on many of these houses, and that is the exterior wood that has gone unpainted for years. Gutters are often half-round on hangers, and downspouts feed into underground drains that may no longer go anywhere. Original wood windows need their weight pockets insulated or the whole unit replaced.",
      "Richmond Heights issues its own permits and inspects the work; we pull the permit and meet the inspector.",
    ],
    watch: [
      { h: "Dormer sidewalls and valleys", p: "Every dormer adds two sidewalls and two small valleys. On a 1920s roof these were flashed with tin that has rusted. We replace them all when the roof comes off." },
      { h: "Underground drains that end nowhere", p: "Downspouts that go into the ground were once tied to a drain. Many are collapsed. We test them and, if dead, redirect the downspout above ground." },
      { h: "Chimneys before flashing", p: "A chimney with soft mortar cannot hold new flashing. We flag it for tuckpointing first rather than flash into failing brick." },
    ],
    faq: [
      { q: "Can you replace slate on my Richmond Heights roof with shingles?", a: "We install shingle and low-slope systems, and a dimensional shingle in a dark blend sits well on these roofs. We do not install slate, and we say that plainly at the inspection." },
      { q: "My downspouts in Richmond Heights go into the ground. Is that a problem?", a: "Only if the drain has collapsed, which is common. Water then backs up at the base of the wall. We run water through it on the inspection and tell you." },
      { q: "Is a Richmond Heights roof a city permit?", a: "Yes. The city issues and inspects its own building permits. We pull it and handle the inspection." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "st-charles",
    name: "St. Charles",
    state: "MO",
    county: "St. Charles County",
    kind: "city",
    hook: "Missouri's first capital, from brick Main Street to new suburbs",
    intro: [
      "St. Charles is older than almost anywhere else in the metro. It was Missouri's first state capital, and the brick buildings along Main Street and the Frenchtown neighborhood north of it are 19th-century work, with steep roofs, tall windows and a lot of original detail. Away from the river the city is newer: post-war ranches nearer the old core, then subdivisions from the 1970s onward, and newer two-story homes toward the county's growing western edge.",
      "That range means there is no typical St. Charles job. On the old brick houses, the roof meets masonry at chimneys, parapets and side walls, and the flashing there matters more than the shingles. Wood trim, soffits and porch details were built by hand and are worth repairing where they can be saved. Homes in the historic districts may need exterior changes reviewed before work starts, and that review can affect the windows and siding you choose. In the newer neighborhoods the work looks like the rest of St. Charles County: builder roofs reaching their age, vinyl that has buckled on sunny walls, and fogged double-hung windows. Being near the Missouri River also means summer humidity is heavy, which makes attic ventilation worth checking on houses of every age. On the older houses, half-round or box gutters were often replaced with whatever fit, and a gutter that does not match the roof edge sends water down the brick.",
      "St. Charles is a city and issues its own permits; we pull them, and for a house in a historic district we check what review it needs first.",
    ],
    watch: [
      { h: "Masonry flashing on older brick", p: "On a 19th-century house the leaks are at chimneys, parapets and the side walls, where the roof meets brick. We check the flashing and the mortar joints at each one." },
      { h: "Historic-district review", p: "Windows and siding on a house in a historic district may need approval before work starts. We find out what applies to your address before we quote materials." },
      { h: "Humid attics near the river", p: "Heavy summer humidity condenses on the underside of a poorly vented roof deck. Rusted nail tips in the attic are the sign we look for." },
    ],
    faq: [
      { q: "My St. Charles house is in a historic district. Can I still replace the windows?", a: "Often, yes, but the style may need approval. We check what review applies to your address and quote windows that fit it." },
      { q: "Can you work on a brick house on or near Main Street in St. Charles?", a: "Yes. Brick changes the job, since the flashing at the masonry matters more than the shingles. We inspect it before writing the quote." },
      { q: "Do you serve the newer subdivisions in St. Charles too?", a: "Yes. The newer neighborhoods are a large share of the city, and the work there is mostly roofs and siding reaching their first replacement." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-11-04 (town added by Greg Morse). GM to confirm historic-district wording and permit office.",
  },

  {
    slug: "sunset-hills",
    name: "Sunset Hills",
    state: "MO",
    county: "St. Louis County",
    kind: "city",
    hook: "Our home base, on the wooded hills where I-44 meets I-270",
    intro: [
      "Our St. Louis office is on South Geyer Road in Sunset Hills, so this is the town the crews leave from every morning. Sunset Hills is a city of wooded hills and larger lots around the I-44 and I-270 interchange, with Laumeier Sculpture Park within it and Lindbergh Boulevard as its main street. The housing is mostly 1950s to 1970s ranches and two-stories on big treed lots, with a run of larger homes from later decades, and a few streets that were rebuilt after the New Year's Eve tornado of 2010.",
      "That tornado is part of why storm work is taken seriously here. The hills and the tree cover mean roofs are shaded on one side and exposed on the other, so a single house can carry moss on its north slope and hail bruising on its south. Long driveways and mature oaks close to the house make gutter guards a near-universal recommendation. Brick-front homes with sided sides have the corner joint that opens in the seasonal swing. That siding is usually hardboard or the first vinyl on the 1970s streets and fiber cement on the houses rebuilt after the tornado, so two neighbors can be a generation apart in wall condition. Windows follow the same divide: the original aluminum units on the ranches sweat in winter, while the rebuilt streets got modern double-pane. Older ranches still have their original soffits, which rarely vent enough for a hot attic.",
      "Sunset Hills issues its own permits and we pull them, and here the permit office and our office are in the same town.",
    ],
    watch: [
      { h: "One roof, two climates", p: "Shade on the north slope, full sun on the south. We inspect them as two roofs and tell you if only one side is done." },
      { h: "Soffits that do not breathe", p: "1960s ranches here have solid soffits with a few vents. A hot attic ages a roof from below. Continuous vented soffit goes in with the new roof." },
      { h: "Oaks over the gutters", p: "Big trees close to the house fill gutters every fall. A fine-mesh guard sized to the oak load is the fix, not a lighter screen." },
    ],
    faq: [
      { q: "Where exactly is your Sunset Hills office?", a: "3636 S Geyer Rd, Suite 100, St. Louis, MO 63127. Call (314) 380-8111 before you stop by; the crews are out most of the day." },
      { q: "Was my Sunset Hills roof rebuilt after the 2010 tornado, and does that matter?", a: "If it was, it is on a shingle from that era and has taken every storm since. The free inspection tells you where it stands now." },
      { q: "Do Sunset Hills permits come from the city?", a: "Yes. Sunset Hills has its own building department. We pull the permit and are there for the inspection." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "the-hill",
    name: "The Hill",
    state: "MO",
    county: "St. Louis City",
    kind: "neighborhood",
    hook: "Narrow brick shotguns and flat backs in the Italian neighborhood",
    intro: [
      "The Hill is the city's Italian neighborhood, south of Manchester and west of Kingshighway, and its houses are as distinctive as its restaurants. They are small brick homes from the early 1900s, shotguns and bungalows on narrow lots, one and one-and-a-half stories, with gable fronts, flat or nearly flat roofs behind, and alleys behind that. The fire hydrants are painted in the colors of the Italian flag. Many families have been in the same house for generations, and the houses have been kept.",
      "Small houses do not mean small roofs. Most of The Hill carries a short steep shingle roof at the front and a long low-slope roof over the rest, and the low-slope section is the one that fails: old built-up roofing with a dozen patches, a parapet whose coping has cracked, and a drain that has slowed. Brick walls are in good order because they have been pointed; the wood at the cornice and the box gutters is where rot lives. Windows are small and often original. Access is from the alley, and the alley is narrow. Siding is not what The Hill is known for, but the rear additions and the gable peaks above the brick are often frame, wrapped in whatever was hung last, and that is where water gets behind a wall.",
      "Permits come from the City of St. Louis Building Division, which is a different system from the county's, and we pull them.",
    ],
    watch: [
      { h: "The flat roof behind the gable", p: "The pitched front is fine; the low-slope back is patched. A proper membrane with the parapet turn-up flashed right is the job most Hill houses need." },
      { h: "Cornices and box gutters", p: "The decorative wood cornice hides a built-in gutter. Rot there shows as a stained front wall. We reline or rebuild it with the roof." },
      { h: "Alley access", p: "Everything comes and goes through the alley. We plan the dumpster and deliveries around your neighbors, and clean the alley when we leave." },
    ],
    faq: [
      { q: "Do you handle City of St. Louis permits for The Hill?", a: "Yes. The city's Building Division issues the permit and we pull it. The process differs from the county's and we know both." },
      { q: "My roof on The Hill is a short gable in front and flat behind. How is that quoted?", a: "As two systems on one quote: shingles on the gable and a membrane on the low-slope section, with the transition and the parapet flashed. The written quote separates the two so you can see each." },
      { q: "Can you work from the alley without blocking it?", a: "Yes. We place the container to leave the alley passable, tell the neighbors the dates, and keep the work to the days agreed." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "tower-grove",
    name: "Tower Grove",
    state: "MO",
    county: "St. Louis City",
    kind: "neighborhood",
    hook: "Brick two-families, parapets and mansards around the park",
    intro: [
      "The neighborhoods around Tower Grove Park, Tower Grove South, Tower Grove East, Shaw and Southwest Garden, are the city's great brick district: block after block of two-story brick homes, two- and four-family flats, and larger single houses from the 1880s through the 1920s. Flat roofs behind parapet walls are the norm, with mansard fronts, corbelled cornices, and dormers on some streets. Shaw is a local historic district beside the Missouri Botanical Garden, and much of the housing here has been carefully restored.",
      "A flat roof behind a parapet is a different job from a shingle roof and the parapet is usually where it fails. Coping cracks, the membrane turn-up pulls away and water enters above the roof line. Mansard fronts are steep slate or shingle over a framed wall and their flashing at the upper and lower edges takes years of freeze and heat. Built-in box gutters along the cornice rust and dump water down the brick. The park's old trees drop onto every low roof near it. There is siding here too, though not where you would expect it: the rear walls of the flats and the framed dormers are wood or fiber cement rather than brick, and a rear wall facing the alley can go unexamined for years. Windows on these facades are tall wood double-hungs, and replacing them is about matching what the block looks like.",
      "The City of St. Louis issues the permit, and in Shaw the Cultural Resources Office reviews exterior changes first. We pull the permit and prepare the review.",
    ],
    watch: [
      { h: "Parapets and coping", p: "On these flat roofs the coping and the membrane turn-up fail before the field. We flash the parapet as part of the roof, not an afterthought." },
      { h: "Mansard edges", p: "A mansard is a steep roof standing in for a wall. Its upper and lower flashings take the weather. We check both before quoting." },
      { h: "Historic review in Shaw", p: "Shaw's exterior changes go through the city's Cultural Resources Office. We prepare the submission so the permit issues without a second trip." },
    ],
    faq: [
      { q: "Do you do flat roofs on the two-family flats around Tower Grove Park?", a: "Yes. Low-slope membrane roofs behind parapets are a large part of our city work, and the parapet flashing is quoted with them." },
      { q: "Can I replace the windows on my Shaw house without breaking the historic rules?", a: "Yes, with units that match the original profile, and with the Cultural Resources Office's review first. We prepare that submission and choose a window that passes it." },
      { q: "What is a mansard and why does mine leak at the bottom?", a: "It is a steep roof section that stands where a wall would be. The flashing at its lower edge, over the cornice, takes the most water. We reflash it with the roof." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "town-and-country",
    name: "Town and Country",
    state: "MO",
    county: "St. Louis County",
    kind: "city",
    hook: "Large homes on wooded acre lots along Clayton Road",
    intro: [
      "Town and Country is West County's estate suburb, a city where much of the zoning calls for an acre or more, and it looks the part: long private drives, deep tree cover, and large homes from the 1960s to the 2000s set well back from Clayton and Mason Roads. The older houses are sprawling ranches and two-stories; the newer ones are big custom homes with stone, stucco and brick fronts, complicated rooflines and a great deal of roof area. The deer are famous.",
      "A big roof under big trees has two problems at once. The canopy shades the rear and north slopes, so moss and slow drying age those sides early; the size and complexity of the roof gives a hailstorm many valleys, dormers and ridges to hit on the exposed sides. Gutters on these houses are long, deep and full of oak leaves every autumn, and the volume of water off a large roof in a downpour needs oversized downspouts. Stucco and stone fronts meet siding or trim at joints that were often sealed rather than flashed. Windows are many and often large, and replacement here is a planned project.",
      "The city permits its own work and protects its trees, so we plan the staging so that nothing is cut, and we pull the permit.",
    ],
    watch: [
      { h: "Tree protection and staging", p: "The city protects its trees and so do the owners. We stage from the drive, tie back limbs and do not cut without asking." },
      { h: "Volume off a large roof", p: "Big roof area means a lot of water in a hard rain. Six-inch gutters and oversized downspouts keep it off the foundation." },
      { h: "Stucco and stone to trim joints", p: "Where a stone or stucco front meets siding or trim, the joint was often caulked. It opens in the seasonal swing. Flashing is the fix." },
    ],
    faq: [
      { q: "Will a roof replacement on a large Town and Country home take longer than a day?", a: "For most of them, yes. A big, complicated roof is staged over several days and we tell you the schedule before we start." },
      { q: "Can you protect the trees and lawn on my Town and Country lot during the job?", a: "Yes. Ground protection under the dumpster and the delivery path, limbs tied back rather than cut, and a clean-up walk with you at the end." },
      { q: "Is the permit in Town and Country from the city?", a: "Yes. Town and Country issues its own building permits. We pull it and book the inspection around the crew schedule." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "valley-park",
    name: "Valley Park",
    state: "MO",
    county: "St. Louis County",
    kind: "city",
    hook: "An old Meramec river town behind its levee",
    intro: [
      "Valley Park is a river town in the true sense. The old part sits on the flat beside the Meramec along Highway 141 and Marshall Road, and it has flooded more than once; a levee now stands between the town and the river. Above the flat, the newer streets climb the hills toward Fenton and Kirkwood. The housing splits the same way: small frame houses from the 1900s to the 1950s down low, and 1970s to 2000s subdivisions of ranches and two-stories up on the hills.",
      "Down on the flat the exteriors carry the marks of the town's history: frame walls resided several times, additions at the back, and gutters that drain into ground that stays wet. Homes that took water in the years before the levee may still have damp sheathing behind the siding, and the honest job checks it. The windows in those older frame houses have been swapped piecemeal over the decades, so one wall can carry a wood sash beside a vinyl slider, and neither may seal. Up the hill it is a different town, with vinyl hung tight and hail on the exposed slopes. The Meramec valley gives a summer storm a clear path through.",
      "Valley Park is a city and permits its own work, and the permit is ours to pull.",
    ],
    watch: [
      { h: "Damp sheathing behind old siding", p: "Frame houses on the flat may have taken water before the levee. We open a section to check the sheathing before any new siding goes on." },
      { h: "Additions at the back", p: "Old houses here grew by addition, each with its own small roof. The junctions between them are the leaks. We flash each as a real transition." },
      { h: "Exposed slopes on the hill", p: "The subdivisions up the hill face the storm first. West-facing roofs and walls get the closest read after a summer hail." },
    ],
    faq: [
      { q: "My Valley Park house is behind the levee. Should I still worry about old flood damage?", a: "If the house was there before the levee, yes, the walls may hold old moisture. We check the sheathing on the inspection and tell you plainly what we find." },
      { q: "Is Valley Park a city permit?", a: "Yes. Valley Park issues its own building permits and we pull them." },
      { q: "Do the newer Valley Park subdivisions need different work from the old town?", a: "Usually. The hill streets are vinyl and hail; the flat is old frame and moisture. Same free inspection, different findings." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "webster-groves",
    name: "Webster Groves",
    state: "MO",
    county: "St. Louis County",
    kind: "city",
    hook: "Queen Annes, Craftsman bungalows and deep canopy on the inner ring",
    intro: [
      "Webster Groves is the inner ring at its most settled: a city of 1890s to 1930s homes, Queen Annes and Craftsman bungalows and brick Tudors, on generous lots under a canopy that closes over the streets in summer, with Webster University and the old shopping districts of Old Webster and Old Orchard in the middle of it. Later decades added ranches at the edges, but the character of the place is those first forty years of building.",
      "Old houses under old trees. Steep gables, dormers and porch roofs are flashed with metal that has been through eighty winters, and the leak on a Webster house is nearly always at a junction rather than in the field. Cedar shake survives under asphalt on some roofs. Built-in gutters run along the eaves of the older homes and rust through into the soffit. The tree cover keeps roofs damp, gutters full and siding green on the shaded side, and a limb across the roof in a summer storm does more damage here than the hail does. Original wood windows with weights are the rule.",
      "Webster Groves permits its own work and its Historic Preservation Commission reviews exterior changes in the designated districts; we pull the permit and prepare the review.",
    ],
    watch: [
      { h: "Junction leaks on steep gables", p: "Dormer sidewalls, porch roofs and chimney saddles are where an old Webster roof leaks. We reflash every one rather than patch the field." },
      { h: "Shake under the asphalt", p: "Some roofs carry cedar under the shingles. It has to come off. We plan for it before the quote rather than discover it on the day." },
      { h: "Preservation review", p: "In the designated districts the commission reviews exterior changes first. We prepare the submission and pick materials that pass." },
    ],
    faq: [
      { q: "Does Webster Groves' historic preservation review apply to my roof?", a: "If your house is in a designated district or is a landmark, yes. We check the address and prepare the submission before the permit is pulled." },
      { q: "There is cedar shake under my Webster Groves shingles. What does that mean for a new roof?", a: "It means a full tear-off to the decking and probably some re-sheathing. We price it in the written quote rather than as a surprise." },
      { q: "How much does the tree canopy in Webster Groves shorten a roof's life?", a: "Meaningfully on the shaded slopes, where moss and held moisture age shingles early. Keeping gutters clear and trimming what hangs over the ridge helps." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.",
  },

  {
    slug: "wentzville",
    name: "Wentzville",
    state: "MO",
    county: "St. Charles County",
    kind: "city",
    hook: "New subdivisions on open farmland at the metro's western edge",
    intro: [
      "Wentzville has been one of the fastest-growing cities in Missouri for most of the last twenty years. It was a small town around a railroad and, later, the GM assembly plant; now subdivisions spread across what was farmland on both sides of I-70 and Highway 61, and new streets are still opening. Most homes are recent two-stories and ranches, many under fifteen years old, with vinyl siding, a stone or brick accent at the front and an attached garage.",
      "New does not mean trouble-free. Former farmland is flat and open, and with few mature trees a storm arrives at full strength. Wind lifts shingle tabs along the eaves and ridges, and hail can mark a young roof long before the shingles wear out. Because these roofs are new, the question after a storm is often whether the damage is a claim or a builder issue, and the written inspection helps sort that out. Vinyl siding on the windward walls takes the same storms, and loose or cracked panels show up first on the west and south sides. Windows on those walls take blown rain, and the caulk at a builder-grade frame is often the first thing to let it in. Gutters on new construction are often sized at the minimum and downspouts left short, which washes out fresh landscaping. Most subdivisions have an HOA with rules on colors and materials.",
      "Wentzville is a city in St. Charles County; we confirm the permit office for your address and pull the permit for you.",
    ],
    watch: [
      { h: "Wind on open ground", p: "Without mature trees to slow it, wind lifts tabs along the eaves and ridge. A lifted tab may not leak yet. We photograph it so it is on record after the storm that caused it." },
      { h: "Hail on a young roof", p: "A roof only a few years old can still be marked by hail, and the damage is easy to miss from the ground. We check soft metals and shingle surfaces together." },
      { h: "Minimum-size gutters", p: "New construction often gets the smallest gutters and shortest downspouts that pass. Overflow and washed-out beds near the corners are the signs. Larger downspouts are usually the fix." },
    ],
    faq: [
      { q: "My Wentzville house is only a few years old. Why would it need an inspection?", a: "Because a storm does not care how old the roof is. If hail or wind has marked it, a written record made soon after the storm is what an adjuster asks for." },
      { q: "Is storm damage on a new Wentzville roof a builder issue or an insurance claim?", a: "It depends on what caused it. Installation problems and storm damage look different up close, and the inspection says which we found." },
      { q: "Can you match the siding color the builder used in my Wentzville subdivision?", a: "Usually, if the line is still made. We identify the product from a panel before quoting, and tell you up front if an exact match is not available." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-11-04 (town added by Greg Morse). GM to confirm housing and permit office.",
  },

  {
    slug: "wildwood",
    name: "Wildwood",
    state: "MO",
    county: "St. Louis County",
    kind: "city",
    hook: "Large wooded lots in the far western hills of the county",
    intro: [
      "Wildwood is the far western edge of St. Louis County and its largest city by area. It incorporated in 1995 partly to keep its open, wooded character, and the result is a city of big lots on rolling, forested hills, with state parks and conservation land on its borders. Most homes were built from the 1980s onward: large two-stories and ranches with walk-out basements, often set well back from the road on a long drive.",
      "Woods and hills shape the exteriors here. Tall trees close to the house drop limbs in storms and fill gutters faster than anywhere else in the county, and the debris holds water in valleys and against the shingles. Shaded roofs grow moss and algae, and the streaks show up on lighter colors first. Walk-out basements mean one side of the house is a full three stories tall, which puts the siding and gutters on that wall a long way up and makes the work there slower. Rolling ground also means each lot drains differently, and downspouts have to carry water clear of the foundation on the downhill side. Many homes are on their second roof now, and the larger, more complex roofs of the 1990s and 2000s have more valleys and penetrations to check.",
      "We confirm which office handles the permit for your Wildwood address and pull it as part of the job.",
    ],
    watch: [
      { h: "Limbs over the roof", p: "Mature trees close to the house drop branches in every storm. We look for punctures and cracked shingles under the overhanging limbs and note which trees are the risk." },
      { h: "Debris in valleys", p: "Leaves and needles collect in valleys and hold water against the shingles. Long-term, that rots the deck under the valley. We check the valleys from the roof, not the ground." },
      { h: "The walk-out wall", p: "The back of a walk-out house is a full three stories. Siding, windows and gutters on that wall are the hardest to reach and the least often checked." },
    ],
    faq: [
      { q: "Do you work on Wildwood homes with long driveways and wooded lots?", a: "Yes. We plan the dumpster and material drop around the drive and the trees, and walk you through that before the job starts." },
      { q: "Why does my Wildwood roof have black streaks?", a: "Usually algae, which grows where a roof stays shaded and damp. It is mostly cosmetic early on. We tell you whether it has gone further than that." },
      { q: "Can you reach the siding on the three-story side of my Wildwood walk-out?", a: "Yes. That wall takes more staging and is priced that way, and the quote shows it separately." },
    ],
    confirmed: false,
    note: "Drafted from general local knowledge, 2026-11-04 (town added by Greg Morse). GM to confirm housing and permit office.",
  },
];

export const TOWN_BY_SLUG = Object.fromEntries(TOWNS.map((t) => [t.slug, t]));
