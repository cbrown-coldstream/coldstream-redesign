// Town copy for the Columbus market — one indexable page per served town at
// /columbus/locations/{slug}/.
//
// WHY THIS FILE EXISTS. The old WordPress site carried 100+ neighbourhood pages that were one
// skeleton with the town name swapped, and the audit found they ranked for nothing. The owner
// still wants every served town to have its own page, so the rule that makes that defensible is:
// EACH TOWN'S COPY SAYS THINGS ONLY THAT TOWN COULD SAY. If a paragraph would still be true with
// another town's name dropped in, it is wrong and should be cut. No sentence is reused across
// towns, reworded or otherwise. Structure and opening lines vary on purpose.
//
// WHAT THIS IS NOT. It is drafted from general local knowledge of central Ohio housing, terrain
// and permitting — not from Coldstream job data, which does not exist yet — and it has not been
// confirmed by the GM. Every entry carries `confirmed: false` and a dated note. Nothing here
// states a job done in the town, a count, a date in Coldstream's history, or a drive time.
// Where a fact was uncertain (which desk issues a village permit, whether a block carries
// design review) the copy says less rather than guesses, and the FAQ answer says "we confirm".
//
// CLAIMS. Only the approved set appears: licensed and insured, free no-obligation inspection,
// 25-year workmanship warranty, we pull the permits, no payments until completion, a written
// quote after the inspection. Everything gated in claims.js stays gated here too.

const NOTE = "Drafted from general local knowledge, 2026-09-09. GM to confirm housing and county details.";

export const TOWNS = [
  {
    slug: "bexley",
    name: "Bexley",
    state: "OH",
    county: "Franklin County",
    kind: "city",
    hook: "Slate and tile on 1920s streets under a heavy old canopy",
    intro: [
      "Bexley is its own city, wrapped on every side by Columbus, and it has stayed close to what it was in the 1920s. The blocks between Broad Street and Main Street are brick and stone: Tudor revivals, colonials and the big houses along the older avenues, with a scatter of 1950s ranches at the edges. Capital University sits in the middle of it. The street trees are as old as the houses and in many places older, so the whole city sits under a canopy that closes over the road in summer.",
      "That canopy is the story for gutters here. Bexley roofs collect maple seed and leaf litter all season, and many of the larger houses still run built-in box gutters behind the cornice, which fail quietly and rot the fascia before anyone sees water. The roofs themselves are often slate or clay tile on pitches steep enough that a shingle swap is not a straight trade. Where slate has already been replaced with asphalt, the flashing at the chimneys is usually the weak point, because it was cut for the original roof and never redone.",
      "Bexley issues its own permits, and exterior work on a fair number of streets goes past an architectural review before it starts. We handle both, and the written quote after the inspection spells out what has to go back on and what the board will want to see. Our crews reach Bexley from the Galloway office by crossing the whole city, which is only worth saying because the review calendar, not the drive, sets the timeline.",
    ],
    watch: [
      { h: "Box gutters behind the cornice", p: "A built-in gutter lined decades ago with metal that has since pinholed pours water into the soffit, not off the roof. The signs are peeling paint on the cornice and a damp stripe on the brick below. It is fixable, but it is not a hanging-gutter job." },
      { h: "Slate that is past patching", p: "Individual slates can be swapped for years. When the fasteners are the problem rather than the slate, the whole field starts to slide, and that is the moment to talk about a full roof rather than another patch." },
      { h: "Chimney flashing cut for a different roof", p: "Many Bexley chimneys have been through two or three roofs, and each one reused the step flashing. Reglet cuts in old brick need a mason's touch, and we say so when they do." },
    ],
    faq: [
      { q: "Does Bexley review exterior changes before a permit is issued?", a: "On some streets, yes. The city has an architectural review step for certain districts, and it can affect roofing material, siding profile and window style. We check whether your address falls under it before quoting, so the quote reflects what will actually be approved." },
      { q: "Can a slate roof in Bexley be replaced with shingles?", a: "Often, but not always, and the review board may have a view. Where it is allowed, the pitch and the old decking still decide how the job runs. The inspection tells you which case your house is, and the quote is written for that case, not a generic one." },
      { q: "What do the big trees mean for my gutters?", a: "More cleaning, more weight when wet, and a real case for guards on the runs under the canopy. On built-in gutters the answer is different, because guards do not solve a rusted liner. We look before we recommend." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "blacklick-estates",
    name: "Blacklick Estates",
    state: "OH",
    county: "Franklin County",
    kind: "community",
    hook: "Sixties and seventies ranches on flat ground off Blacklick Creek",
    intro: [
      "Most of Blacklick Estates went up in one push in the 1960s and early 1970s, which makes it unusual for the southeast side. It is an unincorporated community in Madison Township rather than a city, laid out on flat ground between Reynoldsburg and Groveport with Blacklick Creek running nearby. The houses are single-storey ranches and split-levels on similar lots, many still wearing the aluminum or early vinyl siding that replaced the original wood.",
      "When a whole community is built in a few years, the roofs come due together. Streets here have often been re-roofed once already, and the second roof is now aging on the same schedule the first one did. Low-pitch ranch roofs hold snow longer than a steep gable, so ice at the eaves is a regular winter problem. The gutters on these ranches are short runs on low fascia, easy to hang and easy to hang wrong, and the ones the ice pulls loose are the ones a quick re-roof never re-set. The siding tells a similar story: aluminum dents and chalks, first-generation vinyl goes brittle, and the two are frequently side by side on one house.",
      "Township land means Franklin County, not a city building department, issues the permit. That is a different form and a different inspector, and we file it. Our Columbus crew is based in Galloway, and looking at a Blacklick Estates ranch costs you nothing and commits you to nothing.",
    ],
    watch: [
      { h: "Second-generation roofs coming due", p: "A ranch re-roofed in the 1990s is not new any more. We check whether the last roof went over the original or replaced it, because two layers hide a deck that may need attention before anything goes on top." },
      { h: "Aluminum siding that has chalked out", p: "Rub a hand across it and it comes away white. Aluminum can be repainted, but the dents do not come out, and the panels under a window are usually the worst. Replacement is often the honest answer." },
      { h: "Low-pitch eaves and ice", p: "Shallow roofs shed snow slowly. Ice-and-water membrane at the eaves and a working soffit vent matter more here than on a steep new-build roof." },
    ],
    faq: [
      { q: "Who issues the building permit for a roof in Blacklick Estates?", a: "Franklin County. The community sits in Madison Township, not inside Columbus or Reynoldsburg, so the county handles the application and the inspection. We pull it before the job starts." },
      { q: "My neighbours all seem to be re-roofing at once. Is that a coincidence?", a: "Usually not. Houses built in the same few years wear on the same clock, and one hailstorm will mark a whole street. We can look at yours for free and tell you whether it is on the same schedule or has a few years left." },
      { q: "Can you match siding on a split-level where only one wall is bad?", a: "Sometimes. Matching a faded panel is the hard part, and a north wall rarely matches a south wall after decades of sun. We quote it both ways, one wall and the whole house, and you choose." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "clintonville",
    name: "Clintonville",
    state: "OH",
    county: "Franklin County",
    kind: "neighborhood",
    hook: "Bungalows and foursquares along the Olentangy ravines",
    intro: [
      "Clintonville runs up High Street between the university and Worthington, and it is the neighbourhood most people picture when they think of an older Columbus house. Bungalows, American foursquares, Cape Cods and brick colonials from the 1910s through the 1940s sit close together on narrow lots. Three ravines cut through it toward the Olentangy River, and the streets that follow them are the shadiest and most crooked in the city.",
      "Shade is the working condition here. Roofs under the big oaks and sycamores stay damp on the north side, grow moss, and age unevenly from one slope to the next. Gutters fill fast, and the half-round originals on the older houses were never sized for it. Many of these homes have had a dormer or an attic conversion added, and the flashing where a newer dormer meets a 1920s roof is a common leak. Original wood windows are everywhere, some worth restoring, some past it. The walls are mostly brick or original wood siding, and on the ravine streets the wood stays damp enough that a bungalow's lower clapboards need replacing long before the upper ones do.",
      "Clintonville is inside the City of Columbus, so the permit is a Columbus permit, and we file it. The lots are tight and the driveways are narrow, so the plan for where the dumpster and the material go is part of the quote, not an afterthought. Everything is staged from our Galloway office and brought in on the day.",
    ],
    watch: [
      { h: "Moss on the shaded north slope", p: "A slope that never dries under the canopy grows moss, and moss lifts shingle edges. Cleaning buys time. If the granules are already gone underneath, it is a replacement conversation." },
      { h: "Dormers added to old roofs", p: "Attic conversions from the 1950s onward met the original roof with whatever flashing the carpenter had. Where the dormer cheek meets the slope is the first place we look for staining inside." },
      { h: "Ravine-lot drainage", p: "Houses on the ravine streets send roof water downhill toward the neighbour or the foundation. Downspout extensions and where they discharge get looked at with the gutters, not after." },
    ],
    faq: [
      { q: "Are Clintonville houses subject to historic review?", a: "Some blocks sit within listed historic districts, and what that means varies by street. We do not assume. Before quoting we ask the city what applies to your block, so the material and window choices on the quote are ones you can actually use." },
      { q: "Can the original wood windows be kept?", a: "Often, if the frames are sound. Where the sash is rotted or the single glazing is letting the winter in, a replacement unit sized to the original opening keeps the look from the street. The inspection covers each window individually, not the house as a block." },
      { q: "How do you get a roof done on a lot this tight?", a: "Carefully. Material is staged where it will not block the neighbour's drive, tear-off goes straight into a covered dumpster, and the yard is magnet-swept for nails at the end of each day. It is written into the plan before we start." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "dublin",
    name: "Dublin",
    state: "OH",
    county: "Franklin County",
    kind: "city",
    hook: "Muirfield-era shake roofs and 1990s subdivisions along the Scioto",
    intro: [
      "Dublin grew from a stone village on the Scioto into a city in about thirty years, and the housing tells that story in rings. Historic Dublin along Bridge and High Streets is limestone and 19th-century frame. Muirfield Village, built around the golf course from the 1970s on, was cedar shake and cedar siding by design. Everything beyond it is largely 1990s and 2000s two-storey subdivisions that reach across the Franklin line into Delaware and Union counties.",
      "Cedar shake is the Dublin question. Muirfield's original shake roofs and siding have mostly aged out, and the neighbourhoods around it that copied the look are in the same place. Replacing shake with a dimensional shingle or fibre cement means a different deck and a different edge detail, and the homeowners' association has views on what the street should look like. Out in the newer subdivisions the roofs are steep, cut with valleys and dormers, and sit on open lots where wind has a clear run from the west. Those same houses came with the builder's vinyl windows, and the seals on the west-facing ones fail first, showing as fog between the panes. Under Muirfield's canopy the gutters carry cedar debris as well as leaves, and the downspouts clog at the elbow more often than anywhere else in the city.",
      "The city issues permits through its own building standards department, and Historic Dublin work goes to an architectural review board first. Muirfield and several other associations run their own approvals on top. We pull the permit, prepare what the review needs, and send the crew from our Galloway office.",
    ],
    watch: [
      { h: "Shake replaced without the deck being fixed", p: "Cedar shake was often laid on spaced boards, not solid sheathing. Shingles need a solid deck. If a previous roofer skipped that step, the shingles will telegraph the gaps and fail early." },
      { h: "Valleys on the steep new-build roofs", p: "More valleys mean more water concentrated in fewer places. Open metal valleys last longer than woven ones on the 2000s pitches, and we say when a roof would benefit." },
      { h: "Association colour and profile rules", p: "Many Dublin neighbourhoods approve shingle colour and siding profile before a permit is even filed. Knowing that on day one saves a rejected application." },
    ],
    faq: [
      { q: "Do you handle the Muirfield Association approval as well as the city permit?", a: "Yes. The two are separate. The association looks at appearance, the city looks at the build. We prepare the material and colour submission for the first and pull the second, and the quote is written to satisfy both." },
      { q: "Does Historic Dublin have a different process?", a: "It does. Exterior changes visible from the street go through the city's architectural review board before a permit is issued, and the materials it accepts are narrower. We work within that from the first visit." },
      { q: "My Dublin house is across the Delaware County line. Does that change anything?", a: "Only if the address is outside the city. Dublin's building standards office covers city addresses in all three counties, so the process is the same. If your parcel is in an unincorporated part of Delaware or Union County instead, the county handles it, and we sort out which before quoting." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "eastmoor",
    name: "Eastmoor",
    state: "OH",
    county: "Franklin County",
    kind: "neighborhood",
    hook: "Brick Tudors and Cape Cods between Bexley and Whitehall",
    intro: [
      "Eastmoor sits along East Broad Street where Columbus meets Bexley on one side and Whitehall on the other, and it reads like a slightly younger, slightly more modest Bexley. The houses date from the late 1920s through the early 1950s: brick Tudors, Cape Cods and small colonials on tidy lots, with detached garages down long drives. Eastmoor Academy anchors the neighbourhood. The trees are mature but not the giants next door, and there is more open sky over the roofs than in Bexley.",
      "A brick house from 1935 has a roof that has probably been replaced twice, and the second replacement is now the one wearing out. Original slate is rare here; most Eastmoor roofs went to asphalt decades ago, sometimes over the top of the first layer. Chimneys are brick and often need tuckpointing before flashing will seal to them. The Cape Cods have shed dormers that collect snow on a shallow pitch behind a steep front, which is where ice dams form. Windows are frequently steel casements or wood double-hungs from the original build, and both are drafty by now. Siding is a minor question on a brick Tudor, but the Cape Cods carry wood or aluminum on the dormers and gable ends, and that is where paint fails and panels dent. With more sky over the roofs, the gutters here suffer less from leaves than from sun: the older aluminum runs have expanded and pulled their seams open at the corners.",
      "This is Columbus, so the permit is a city permit and we pull it. There is no historic review layer on most Eastmoor streets, which keeps the process shorter than in Bexley. Our Galloway office is where the Eastmoor work is scheduled and supplied from.",
    ],
    watch: [
      { h: "Two layers of asphalt", p: "Roofs here often carry a 1970s layer under a 1990s one. Building code caps the layers, so the next roof is a full tear-off, and the quote says so up front." },
      { h: "Steel casement windows", p: "Original steel casements rust at the hinges and never sealed well. Replacing them means a new opening detail in brick, which we plan rather than improvise." },
      { h: "Shed-dormer ice dams", p: "The shallow roof over a Cape Cod's rear dormer is the first place ice backs up. Membrane across the full width of that section, not just the eave, is the fix." },
    ],
    faq: [
      { q: "Is Eastmoor inside Columbus or Bexley for permits?", a: "Columbus. The city line with Bexley runs close, and some homeowners are surprised which side they are on. We confirm the address against the city map before filing so the permit goes to the right desk." },
      { q: "Can flashing be sealed to an old brick chimney that is crumbling?", a: "Not well. Loose mortar will not hold a reglet or a sealant line. If the chimney needs tuckpointing we say so on the inspection, and we would rather you fix it first than have the new roof leak at the chimney." },
      { q: "Do the original wood double-hungs in a 1940s Eastmoor house need replacing?", a: "Not always. If the frames and sills are solid, weight-and-pulley sash can be tuned up. If the sills are soft or the glass is single pane and you are heating the street, replacement units that keep the divided-light look are worth pricing." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "easton",
    name: "Easton",
    state: "OH",
    county: "Franklin County",
    kind: "district",
    hook: "Newer townhomes and older tracts around the Town Center",
    intro: [
      "Easton is a district rather than a neighbourhood with a single character, and the housing around Easton Town Center reflects that. Closest to the shops and offices, most of the residential stock is 2000s and later: townhomes, condominiums and small subdivisions built on what was farmland and open ground near the airport. West and south of the district, the older northeast Columbus tracts date from the 1960s and 1970s and are ranches and split-levels on larger lots. The ground is flat, and tree cover is young where it exists.",
      "Open ground and a young canopy mean wind hits these roofs without much in the way. The 2000s two-storeys have the steep, many-valleyed roofs common to that era, with builder-grade shingles now at the age where a hail season shows. The vinyl that went on with those roofs has faded and turned brittle, south and west walls first. Gutters on the 2000s houses were sized to the builder's budget rather than to the roof, and a steep, many-valleyed roof dumps more water at each corner than a five-inch run can take. Townhome rows bring a wrinkle: a shared roof means shared decisions, and the association usually owns the roof while you own the windows.",
      "The district is inside Columbus city limits, so permits come from the city and we pull them. Where an association owns the roof or the exterior, we work with the board's contact and quote the way their bylaws need. The Easton crew is dispatched from Galloway.",
    ],
    watch: [
      { h: "Who owns the roof on a townhome", p: "Before we quote, we ask for the association documents. If the association owns the roof and you own the windows, the quote is split, and the association's approval process is part of the timeline." },
      { h: "Builder shingles from the 2000s", p: "The first roof on a 2000s subdivision house was usually the lightest shingle the builder could specify. Twenty years in, it is due, and hail hastens it." },
      { h: "Faded south-wall vinyl", p: "Sun ages vinyl unevenly. A house with one chalked wall and three good ones is a candidate for a full re-side, because the new panel will never match the faded ones." },
    ],
    faq: [
      { q: "Do you work on condominium and townhome exteriors around Easton?", a: "Yes, with the association's involvement. Many boards need a quote in a particular form and a certificate of insurance before work starts. We provide both, and we have no problem waiting for a board vote before scheduling." },
      { q: "The 1970s ranches west of Easton have very low roofs. Is that a problem?", a: "Not a problem, but a different job. Shallow pitches hold water and snow longer, so the underlayment and the ice-and-water membrane are specified heavier than on a steep roof. The inspection records the pitch and the quote follows from it." },
      { q: "How much does the open ground around Easton matter for wind?", a: "More than most people expect. Without mature trees to break it, wind hits the windward slope and lifts tabs along the ridge. On the inspection we check the ridge and rakes first, because that is where a wind-damaged roof shows it." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "gahanna",
    name: "Gahanna",
    state: "OH",
    county: "Franklin County",
    kind: "city",
    hook: "Olde Gahanna frame houses and Big Walnut Creek tree lots",
    intro: [
      "Big Walnut Creek is the reason Gahanna looks the way it does. The old village core along Mill Street grew up beside it, and the ranches and two-storeys of the 1960s through the 1980s that make up most of the city spread out from there, with the 1990s and 2000s subdivisions furthest out toward the airport and New Albany. Gahanna is a city in Franklin County on the northeast side, and it is greener than most of the ring suburbs because the creek corridor and its ravines kept the older trees.",
      "The tree cover splits the city's roofing problems in two. Along the creek and in Olde Gahanna, shaded slopes hold moisture and gutters fill with sycamore and cottonwood litter for months of the year. On the open subdivisions toward the east, the issue is wind and hail on roofs that have little shelter. The 1970s and 1980s houses sit in between: their second roofs are aging, their aluminum and early vinyl siding is chalking, and their original windows are single-pane or early double-pane units that have lost their seal.",
      "Gahanna's building department issues the permit, and we get that filed before anything is ordered. Homes in the older core may sit within an area that gets a closer look, and we confirm that early. Gahanna jobs are supplied and scheduled out of Galloway, on the opposite side of the ring.",
    ],
    watch: [
      { h: "Creek-corridor shade and moss", p: "Roofs backing onto the Big Walnut corridor age faster on the shaded slope. We photograph both slopes so you can see the difference rather than take our word for it." },
      { h: "Failed seals on 1980s double-pane windows", p: "A fogged pane means the seal has gone and the insulating gas is out. The window still keeps the rain out, but it is doing about half its job." },
      { h: "Aluminum and vinyl on one house", p: "A lot of 1970s Gahanna homes had aluminum siding replaced piecemeal with vinyl. The two age differently and it shows. A full re-side ends the patchwork." },
    ],
    faq: [
      { q: "Is there any special review for houses in Olde Gahanna?", a: "Some properties near the historic core are looked at more closely for exterior changes. When we confirm the permit requirements we also confirm whether your address is in that zone, and the quote is drawn up inside those rules." },
      { q: "Do gutter guards make sense on a creek-side lot in Gahanna?", a: "Usually yes, and more than on an open lot. The volume of litter from the corridor trees is the deciding factor. The inspection includes a look at what the trees are dropping into the gutters, and the guard we suggest follows from that." },
      { q: "My Gahanna house has fogged windows. Does the whole window need replacing?", a: "Not necessarily. A failed glass unit can sometimes be swapped inside an intact frame. Where the frame has warped or the hardware has failed too, a full replacement is the better spend. We assess each window and quote both ways where both apply." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "galena",
    name: "Galena",
    state: "OH",
    county: "Delaware County",
    kind: "village",
    hook: "Historic village blocks and big-lot builds at the head of Hoover",
    intro: [
      "Galena is a village in Delaware County at the north end of Hoover Reservoir, where Big Walnut Creek widens into the lake. The village itself is small and old, with 19th-century frame houses and a few brick ones clustered near the square. Around it, Berkshire and Genoa Townships have filled with large-lot homes from the 1990s onward, and many of those carry a Galena address without being inside the village at all. The result is a place with two housing types and very little in between.",
      "The lake and the creek bring wind across open water onto the homes along the shore, and the newer houses there have big, complicated roofs to catch it. Their siding is often fibre cement or a heavier vinyl already, but the roofs are builder shingles now reaching the age where hail damage stops being cosmetic. In the village, the story is older: steep pitches built for wood shingle or slate, narrow eaves, and gutters that were added later and rarely sized right. Windows split the same way the housing does: the shoreline houses have double-pane vinyl units losing their seals to lake-facing wind, and the village houses have tall wood sashes that have been painted shut.",
      "Permits for the townships around Galena go through Delaware County's building department, and village addresses may go the same way. We confirm which applies before filing anything. Galena is the northern reach of what our Galloway office covers, and the inspection costs nothing and asks nothing of you.",
    ],
    watch: [
      { h: "Shoreline exposure", p: "Homes facing the reservoir take wind with no windbreak. On the inspection the windward slope and the rake edges get the closest look, because that is where the damage starts." },
      { h: "Big roofs, long runs", p: "The large-lot builds have long eave runs. Gutters on those need proper fall and enough downspouts, and builders often skimped on the second part." },
      { h: "Village houses with narrow eaves", p: "Nineteenth-century houses were built with almost no overhang. Ice dams form fast at that edge, and membrane up the slope matters more than usual." },
    ],
    faq: [
      { q: "My Galena address is in Berkshire Township. Who handles the permit?", a: "Delaware County. Most of the homes with a Galena mailing address are outside the village line, and those fall to the county's building department. We check the parcel and file with the right authority." },
      { q: "Do lakefront homes near Hoover need different shingles?", a: "They benefit from a shingle with a higher wind rating and from fastening to the manufacturer's high-wind pattern. It is a small difference on a roof that faces open water, and we say so when it applies." },
      { q: "Can a 19th-century village house get modern gutters without looking wrong?", a: "Yes. Half-round gutters and round downspouts suit the older profiles and are made in modern materials. On the inspection we measure the eave and quote a style that fits the house rather than the default K-style." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "galloway",
    name: "Galloway",
    state: "OH",
    county: "Franklin County",
    kind: "community",
    hook: "Where our Columbus office is, on the flat farm ground by the Darby",
    intro: [
      "Our Columbus office is in Galloway, so this is the one town on this list we can describe from the window. Galloway is an unincorporated community in Prairie Township on the far west side, with parts annexed into Columbus over the years. It sits on flat former farmland that runs out toward Big Darby Creek and the metro park along it. The housing is a mix: 1960s and 1970s ranches on the older streets, then 1990s and 2000s subdivisions that filled in the fields between them.",
      "Flat and open is the working condition. There is little mature canopy, so wind crosses the subdivisions without a break, and the newer two-storeys with their tall gables take it on the windward side. The builder shingles from those years are aging out now, and the vinyl siding that went on at the same time has faded on the sun walls. The older ranches have simpler roofs but shallower pitches, and their aluminum siding and original windows are past due. The gutters we see from the office window give the game away: on the newer two-storeys they overflow at the inside corners where two roof planes meet, and on the ranches they sag where the spike-and-ferrule hangers have worked loose.",
      "Being in Galloway ourselves does not change the process, but it does make the inspection easy to schedule. Permits depend on which side of the line the house is on: Franklin County for the township, Columbus for the annexed streets. We check the parcel, pull the right one, and put the written quote in your hands after the inspection.",
    ],
    watch: [
      { h: "Township or city parcel", p: "Galloway addresses split between Prairie Township and annexed Columbus land. The permit desk is different for each. Getting it wrong costs a week." },
      { h: "Gable ends facing the wind", p: "Tall two-storey gables on open lots catch straight-line wind. We check the siding fastening on the windward gable as closely as the roof." },
      { h: "Ranch roofs with a shallow pitch", p: "The older streets have low-slope roofs that hold snow. Eave membrane and working soffit vents are the difference between a roof that lasts and one that ice-dams every February." },
    ],
    faq: [
      { q: "Is your Galloway office somewhere I can stop by?", a: "The office on Fieldcrest Drive is where the Columbus crews are based, and you are welcome to call ahead on (614) 812-0811. The inspection itself happens at your house, and the written quote follows it." },
      { q: "Which building department covers my Galloway address?", a: "Either Franklin County or the City of Columbus, depending on the parcel. Many neighbours are on opposite sides of that line without knowing it. We look it up before filing, and the permit is our job." },
      { q: "How does open farm ground affect a Galloway roof?", a: "Wind is the main effect. Without trees to break it, gusts lift shingle tabs at the ridge and rakes first. The inspection starts there, and if the roof is due, we quote a shingle and a fastening pattern rated for it." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "german-village",
    name: "German Village",
    state: "OH",
    county: "Franklin County",
    kind: "district",
    hook: "1840s brick cottages, slate roofs and commission review",
    intro: [
      "German Village is a Columbus historic district south of downtown, and almost nothing built here since 1900 counts as old. The brick cottages and two-storey houses date from the 1840s through the 1890s, set tight to the sidewalk on brick streets, many sharing a wall with the neighbour. Roofs are steep and were built for slate. Lots are small, yards are walled, and Schiller Park is the only open ground of any size in the district.",
      "Every exterior change here goes before the German Village Commission before a permit can be issued, and the commission cares about material, colour, profile and how the work looks from the street. That governs everything we do. Slate is repaired or replaced with slate or an approved alternative, not swapped for whatever is on the truck. Half-round gutters and round downspouts are standard because the box gutters the houses came with are often rusted through. Windows are wood and expected to stay looking that way. Working on a lot with no side access, over a neighbour's roof, is normal.",
      "We prepare the commission submission, attend the hearing if it is needed, and pull the Columbus permit once the certificate is issued. Crew, slate and scaffold all come in from Galloway. The timeline is longer than on a suburban job and the quote says so honestly.",
    ],
    watch: [
      { h: "Certificate of appropriateness first", p: "No permit is issued without the commission's certificate. Applications are reviewed on a schedule, so a rejected submission costs a month. We build the application to what the guidelines say." },
      { h: "Party walls and shared parapets", p: "Where two roofs meet at a shared wall, the flashing belongs to both owners. Coordinating with the neighbour is part of the job and we raise it early." },
      { h: "Box gutters lined a century ago", p: "Built-in gutters behind the cornice were lined with tin or copper long ago. When the liner pinholes, water enters the wall. Relining or converting to half-round is the choice, and the commission will have a view." },
    ],
    faq: [
      { q: "Will the German Village Commission let me put asphalt shingles on a slate roof?", a: "Sometimes, on a rear slope or where the roof is not visible from the street, and sometimes not. The guidelines are the authority and they are detailed. We read them for your house before quoting and put forward only what has a real chance of approval." },
      { q: "How long does the review process add to a roof job here?", a: "It depends on the commission's calendar and whether the first submission is accepted. A clean application can be through in one cycle. We prepare it, file it, and do not schedule the crew until the certificate is in hand." },
      { q: "Can you replace wood windows in German Village with vinyl?", a: "Not on the street face, as a rule. The commission expects wood or a product that reads as wood, with the original proportions kept. We quote what is likely to be approved rather than what is quickest to install." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "grandview-heights",
    name: "Grandview Heights",
    state: "OH",
    county: "Franklin County",
    kind: "city",
    hook: "Bungalows on small lots between the river and the railway",
    intro: [
      "Grandview Heights is a small city wedged between Columbus and Upper Arlington, west of the Olentangy and south of Fifth Avenue. It was built out mostly between 1910 and 1940, and it has stayed dense: bungalows, foursquares and brick colonials on narrow lots with alleys behind. Grandview Yard, on the old industrial land at the east end, is new construction and a different world. The mature street trees are one of the reasons people move here and one of the reasons gutters here work hard.",
      "The bungalows have low, wide roofs with deep eaves, and those eaves are where ice dams form when the attic is under-insulated, which on a 1920s house it usually is. Many have been re-roofed more than once and the older layers are still there. Brick foursquares carry hipped roofs with a small footprint per slope and a lot of flashing per square foot at the chimney and the dormers. Original wood windows are common and often worth keeping. The alley-fed lots mean the dumpster and the material staging need a plan.",
      "The city runs its own permit desk and looks carefully at exterior work on the older blocks. We handle the paperwork, stage the job to suit the alley, and bring the crew over from Galloway.",
    ],
    watch: [
      { h: "Deep bungalow eaves", p: "A wide overhang with a cold attic above is an ice-dam machine. Membrane needs to run past the interior wall line, not stop at the drip edge." },
      { h: "Hip roofs with lots of flashing", p: "A foursquare hip has short slopes and a lot of edges. The failure points are the hips, the chimney and the dormer cheeks, not the field." },
      { h: "Alley access for the crew", p: "Most Grandview lots are reached from the alley. We plan the staging so the alley stays passable for your neighbours." },
    ],
    faq: [
      { q: "Does Grandview Heights have design review for exterior work?", a: "The city looks at exterior changes on the older streets more closely than most suburbs, and the rules vary by block. We confirm what applies to your address with the city before quoting rather than assume." },
      { q: "Is it worth keeping the original wood windows on a Grandview bungalow?", a: "Often, yes. Sound frames with weight-and-pulley sash can be restored and weather-stripped. Where sills are rotted or the sash is beyond repair, a replacement that keeps the divided-light pattern is the alternative. We look at each opening." },
      { q: "How do you handle material delivery on a narrow Grandview lot?", a: "Roofing goes up by boom onto the roof where the street allows it. Siding and windows stage in the alley or the drive, and we agree the plan with you before the delivery is booked so nobody's car is blocked." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "grove-city",
    name: "Grove City",
    state: "OH",
    county: "Franklin County",
    kind: "city",
    hook: "Sixties ranches near Broadway and open-field subdivisions beyond",
    intro: [
      "Grove City is the big suburb of the southwest, a Franklin County city that grew from a farm town around Broadway into a spread of subdivisions across former fields. The older streets near the Town Center carry 1950s through 1970s ranches and split-levels on generous lots. Beyond them, and this is most of the city now, the 1990s through 2010s two-storeys run out toward the Scioto and toward the interstate. The ground is flat everywhere, and the canopy is thin outside the old core.",
      "Flat farmland gives wind a clean run, and the newer subdivisions in Grove City get hit on the windward gables and the ridges before anything else. Hail seasons show on those roofs in the granule wash at the downspouts. Streets built in the same year age together, so when one house on a cul-de-sac needs a roof, most of them are close. The older ranches carry shallower pitches and aluminum or early vinyl siding that has dented and faded. Their windows are usually original.",
      "Grove City permits its own work, and the application is ours to file. Many of the newer neighbourhoods have associations with exterior colour rules, and we check before ordering material. Galloway, where our office is, sits on the same side of Columbus, which keeps scheduling simple.",
    ],
    watch: [
      { h: "Wind-lifted tabs on the ridge", p: "Straight-line wind creases shingles along the ridge and rake before it tears anything off. From the driveway the roof looks fine. From the roof it does not." },
      { h: "Whole streets on one clock", p: "A subdivision built in 1998 is due together. If a neighbour has replaced, ask what they found; then let us look at yours for free." },
      { h: "Granules in the downspouts", p: "Coarse grit at the downspout outlet after a storm is the roof shedding its protective layer. It is the earliest sign of hail damage most homeowners can check themselves." },
    ],
    faq: [
      { q: "Do the subdivision associations in Grove City restrict roof or siding colour?", a: "Many do, and some approve the product line too. We ask for the association's exterior rules before writing the quote, propose only products that will pass, and supply whatever the board needs to sign off." },
      { q: "The ranches near Broadway have very shallow roofs. Can they take a normal shingle?", a: "Down to a certain pitch, yes, with the underlayment upgraded. Below that, a low-slope membrane is the honest product. We measure the pitch on the inspection and quote the right system rather than force a shingle onto a roof that will not shed water." },
      { q: "How do I know if a hailstorm actually damaged my Grove City roof?", a: "You mostly cannot from the ground. Hail bruises rather than punctures, and the bruise sheds granules over the next seasons. A free inspection documents the roof slope by slope with photographs so you can see what is there, and if it is nothing, we say so." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "groveport",
    name: "Groveport",
    state: "OH",
    county: "Franklin County",
    kind: "city",
    hook: "Canal-era Main Street and 2000s subdivisions by Rickenbacker",
    intro: [
      "Groveport started as a canal town, and its Main Street still has the brick and frame houses of the 1840s through the 1890s that the Ohio and Erie Canal paid for. The city stayed small for a century. Then the 1990s and 2000s subdivisions arrived on the farmland to the north and west, and today most Groveport homeowners live in a two-storey built after 1995 on a flat lot with a young tree. Rickenbacker's warehouses and the airport define the southern horizon.",
      "The two Groveports have different roofs. On Main Street and the streets behind it, the old houses carry steep pitches built for wood or slate, narrow eaves, brick chimneys that have moved over a century, and later additions with lower roofs that meet the original awkwardly. On the subdivisions, the roofs are steep and cut with valleys, the shingles are builder grade, and there is nothing to slow the wind coming across the fields. The vinyl that came with those houses has chalked on the sunny elevations. Windows on Main Street are tall wood double-hungs on weights and pulleys, and on the subdivisions they are the builder's vinyl units, now fogging where the seals have given up.",
      "Groveport handles its own permits and we file with the city before the crew comes. Older Main Street properties can get a closer look from the city on exterior changes, and we check. A Groveport job is booked and supplied through our Galloway office.",
    ],
    watch: [
      { h: "Additions on old Main Street houses", p: "A 1950s kitchen addition on an 1860s house meets the original roof with a low-pitch section. That junction is where water sits and where we look first." },
      { h: "Open-field wind on the subdivisions", p: "No canopy, no windbreak. Ridge caps and rake edges on the windward side get lifted first, and the siding on the gable end takes the same load." },
      { h: "Brick chimneys that have leaned", p: "A century-old chimney rarely stands perfectly plumb. Flashing has to follow the chimney as it is, not as the drawing says." },
    ],
    faq: [
      { q: "Are the historic houses on Groveport's Main Street subject to review?", a: "Some of the older properties get closer scrutiny from the city on exterior changes. We confirm with Groveport's building department whether your address is one of them before the quote, so nothing on it will be turned down later." },
      { q: "Why do the 2000s subdivision roofs in Groveport seem to need replacing early?", a: "Builder-grade shingles on an open lot with no windbreak age faster than the label suggests. Wind and hail across the fields do the rest. Many are due now. We will look at yours for nothing and tell you honestly where it stands." },
      { q: "Does the warehouse traffic near Rickenbacker affect anything on my house?", a: "Not the roof. It can mean more dust on siding and in gutters than a quieter street gets, which is a cleaning matter. On the inspection we check the gutters for what is really collecting before recommending a guard." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "hilliard",
    name: "Hilliard",
    state: "OH",
    county: "Franklin County",
    kind: "city",
    hook: "1980s to 2000s subdivisions on flat ground west of the Scioto",
    intro: [
      "Hilliard was a railroad crossroads with a few blocks of old frame houses until the subdivisions came, and they came fast. The city in northwest Franklin County is now overwhelmingly houses built between about 1985 and 2010, two-storeys and big ranches on flat former farmland between the Scioto on the east and the Darby on the west. Old Hilliard around Main Street keeps a small core of 19th-century and early 20th-century homes, and the streets around it have some 1960s ranches.",
      "With that much housing from one era, Hilliard's roofs and siding are aging in waves. The late 1980s and 1990s builds have been through one roof already, and the second is now due; the 2000s builds are on their first, and it is showing. Flat open lots give wind nothing to push against but the house, and the tall gables of the newer two-storeys take it on the siding as well as the roof. The canopy is young. Hail seasons write themselves into the gutters as granule wash. Builder-grade windows went in with those houses in the same wave, so the vinyl double-hungs of the 1990s subdivisions are fogging between the panes a street at a time; the old frame houses around Main Street are a different job, with wood sashes that want restoring or replacing in kind.",
      "Hilliard's building department is the permit authority, and the application goes in before the crew is scheduled. A good number of the subdivisions have associations with exterior standards, which we confirm before the material order. Hilliard is one of the closest towns to our Galloway office, on the same side of the city.",
    ],
    watch: [
      { h: "Second roofs on 1990s houses", p: "If the last roof was laid over the original, this one is a tear-off by code. We check the layer count from the edge and the attic, and the quote reflects what is really there." },
      { h: "Siding on tall windward gables", p: "Two-storey gable ends facing west take the wind. Loose or under-fastened vinyl shows first there, and the fix is a heavier panel fastened to the wind rating, not more nails in the same panel." },
      { h: "Granule wash after hail", p: "Grit collecting where the downspout empties is the roof telling you something. It is worth a free look before the next season." },
    ],
    faq: [
      { q: "Is my Hilliard house's second roof going to be more complicated than the first?", a: "If the first replacement went over the original layer, yes, because the next one must come off to the deck. The deck may need repair after decades under two layers. The inspection checks the layer count, and if code calls for a full tear-off, that is what we quote." },
      { q: "Which side of Hilliard gets the most wind damage?", a: "The open western and northern edges toward the farmland, where subdivisions have nothing between them and the weather. Inside the older core there are trees to break it. On the inspection we read the windward slope and gable first." },
      { q: "Do Hilliard associations approve siding colour before a permit?", a: "Many do, and the rules differ between neighbourhoods. We ask for your association's exterior standards before the quote and propose a product and colour within them." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "lewis-center",
    name: "Lewis Center",
    state: "OH",
    county: "Delaware County",
    kind: "community",
    hook: "Orange Township's 2000s subdivisions between the river and Alum Creek",
    intro: [
      "Lewis Center is not a city. It is an unincorporated community in Orange Township, Delaware County, north of the Polaris area, and it grew from a crossroads into one of the fastest-filling places in Ohio during the 2000s. Almost every house here was built after 1995. The subdivisions sit on flat ground between the Olentangy River on the west and Alum Creek Reservoir on the east, and they were built with young trees that are only now beginning to shade anything.",
      "A community built in one push ages in one push. Lewis Center's first roofs are reaching the end together, and the builder shingles that went on in 2003 are no longer a match for a hail season. Wind has open ground on every side. The subdivision vinyl is faded where it faces south and west and brittle where the sun has cooked it. Windows are mostly first-generation vinyl double-pane units, and the seals on those are starting to go, which shows as fogging between the panes. Gutters on these houses were hung with the roof, and after twenty seasons the hangers have loosened enough that the runs hold water at the low corners instead of draining them.",
      "Orange Township has no building department of its own, so Delaware County issues the permit, and most subdivisions layer an association's exterior standards on top of that. We pull the one and prepare for the other. Lewis Center is served by the crews based at our Galloway office.",
    ],
    watch: [
      { h: "First roofs coming due together", p: "A 2000s subdivision does not have one house that needs a roof. It has a street. If three neighbours have replaced this year, yours is worth a look, and the look is free." },
      { h: "Fogged first-generation vinyl windows", p: "A cloudy pane between the glass means the seal has failed. The frame may be fine. We quote a glass-unit swap where that is enough and a full replacement where it is not." },
      { h: "Reservoir-side wind", p: "Homes toward Alum Creek face open water with nothing to slow the wind. The windward slope and rake get read first." },
    ],
    faq: [
      { q: "My Lewis Center house is in Orange Township. Which office issues the permit?", a: "Delaware County. Lewis Center has no city government, so the county's building department is the desk. We file with the county and book its inspection around the crew's schedule." },
      { q: "Is the builder shingle on a 2000s Lewis Center house really that different from a new one?", a: "Usually, yes. Builders specified the lightest shingle that met code. A current architectural shingle is heavier, has a higher wind rating and a longer manufacturer term. We explain what is on the roof now and what the quote proposes so you can compare them honestly." },
      { q: "Can you re-side one wall of a Lewis Center house that has faded?", a: "You can, but the new panel will not match the three that have been in the sun for twenty years. The quote will show a one-wall price and a whole-house price, and we will tell you plainly what each will look like." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "lockbourne",
    name: "Lockbourne",
    state: "OH",
    county: "Franklin County",
    kind: "village",
    hook: "A canal-lock village on the Scioto floodplain south of the city",
    intro: [
      "Lockbourne takes its name from the Ohio and Erie Canal locks that were built where the canal met the Scioto, and the village has stayed small ever since. It is a Franklin County village on the flat floodplain south of Columbus, with Rickenbacker's runways and the logistics parks to the east. The housing is a few streets of 19th-century and early 20th-century frame houses, a scatter of mid-century ranches, and rural properties on the roads out of town with outbuildings and long driveways.",
      "Low ground and a river nearby mean wet. Lockbourne homes see high water tables, long-standing damp under decks and porches, and siding that stays wet near the ground far longer than a hillside house would. The old frame houses carry steep roofs and narrow eaves, so ice at the edge is a recurring winter problem, and gutters on many of them were added later and never drained anywhere useful. The frame houses still carry wood windows that have swollen with the damp, and the ranches have aluminum sliders that let the river-bottom cold straight through. The rural properties have barns and outbuildings with roofs of their own, often metal, that homeowners ask about while we are there.",
      "Village permits here run through the county building department, and we confirm the desk before filing. Lockbourne is at the southern edge of what our Galloway office serves, and looking at the house does not commit you to anything.",
    ],
    watch: [
      { h: "Siding near wet ground", p: "The bottom courses of siding on a floodplain lot stay damp. We check the sill and the first course for rot before quoting a re-side, because new siding over a rotted sill is wasted money." },
      { h: "Downspouts that drain nowhere", p: "Gutters added to old houses often dump at the foundation. On flat ground the water has nowhere to go. Extensions or a drain line get written into the gutter quote." },
      { h: "Outbuilding roofs", p: "Metal roofs on barns and sheds rust at the fasteners first. We can look at those on the same visit if you want us to." },
    ],
    faq: [
      { q: "Who issues a building permit for a Lockbourne house?", a: "For most village and township addresses here, the county building department is the authority. We confirm which desk covers your parcel and pull the permit before scheduling the crew." },
      { q: "Does living on the floodplain change what siding you recommend?", a: "It changes how we detail it. Fibre cement and a good vinyl both tolerate damp, but the clearance from grade and the flashing at the bottom course matter more here than on a dry lot. We say so in the quote." },
      { q: "Can you do the barn roof at the same time as the house?", a: "Often. Outbuilding roofs are a different product, usually metal, and are quoted separately so you can decide on each. Tell us when you book and we will look at both." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "marysville",
    name: "Marysville",
    state: "OH",
    county: "Union County",
    kind: "city",
    hook: "Uptown brick around the courthouse and subdivisions on open farmland",
    intro: [
      "Marysville is the seat of Union County and the largest town in it, and the housing runs from the brick uptown blocks around the courthouse to the subdivisions that followed the Honda plant and the industrial growth of the 1980s and after. The older streets carry Italianate and Queen Anne frame houses and 1920s bungalows. The newer ones, which are most of the city, are 1990s through 2010s two-storeys on flat ground with young trees. Mill Creek runs through the middle of it all.",
      "Union County is flat and open even by central Ohio standards, and Marysville roofs take weather with almost nothing between them and the western sky. Straight-line wind gets under the ridge caps on the subdivisions. Hail comes most springs. The uptown houses carry steep Victorian pitches with turrets, cross gables and a great deal of flashing, and their gutters were often hung on fascia that has since rotted. Siding on the older houses is wood under aluminum under vinyl in places, and nobody has seen the wall in decades. Windows on the uptown houses are tall wood sashes with wavy glass and rotten sills on the weather side, while the subdivision houses have first-generation vinyl units whose seals have failed to the open western sky.",
      "The City of Marysville issues its own permits, and older uptown properties can involve a closer look at exterior changes. We pull the permit and confirm the review before quoting. Marysville is the furthest northwest of the towns our Galloway office serves, and the crew comes out from there.",
    ],
    watch: [
      { h: "Victorian roofs with turrets and cross gables", p: "Every valley and every turret is a flashing detail. On the uptown houses the field shingles are rarely the leak. The intersections are." },
      { h: "Layered siding on old houses", p: "Aluminum over wood, vinyl over that. Three layers can hide rot for years. Before quoting a re-side we open a spot and look at the wall." },
      { h: "Nothing between the roof and the sky", p: "Open farmland on every side. The windward slope and gable end on a Marysville subdivision house get inspected first every time." },
    ],
    faq: [
      { q: "Does Marysville have a historic review for uptown houses?", a: "Some uptown properties are looked at more closely on exterior changes. We check with the city for your address before the quote so that what we propose is something the city will approve." },
      { q: "Do you come out to Marysville for a free inspection even though it is Union County?", a: "Yes. Marysville is on the list our Columbus crew covers, and the county line makes no difference to the free, no-obligation inspection." },
      { q: "What should I do about wind-lifted shingles on a Marysville subdivision house?", a: "Get them looked at before the next front. A lifted tab that resealed is creased and will lift again. If it is a handful, a repair may do. If it is the whole windward slope, the inspection will say so and the quote will be for the roof." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "new-albany",
    name: "New Albany",
    state: "OH",
    county: "Franklin County",
    kind: "city",
    hook: "Planned Georgian brick with an architectural review board",
    intro: [
      "New Albany was a village of a few hundred people until it was planned, from the late 1980s on, into a city of white fences, brick Georgian houses and a country club at the centre. Almost everything residential dates from 1990 onward and was built to a design code: red or painted brick, symmetrical fronts, black shutters, standing-seam or dimensional-shingle roofs on a steep pitch. It spans Franklin County with a piece in Licking County, and the ground is flat with the planned tree lines and Rose Run's wooded corridor as the main canopy.",
      "Design code is what makes New Albany different. A roof here is not simply a roof; it is a roof the architectural review board will approve, in a colour and profile that fits the street. Many of the 1990s houses were roofed with cedar shake or an early dimensional shingle, and those are now at the end. The brick walls do not need siding, but the trim, the dormers and the rear elevations are often wood or fibre cement that needs paint or replacement. Windows are wood or clad wood, with divided-light patterns the code expects to stay. Gutters are part of the look too: the code favours half-round copper or a painted profile that reads correctly from the street, and a mismatched replacement run on a Georgian front is the kind of thing the board notices.",
      "Exterior changes go through New Albany's architectural review board before the city permit, and many neighbourhoods add an association approval too. We prepare the submission, pull the permit once it is approved, and schedule the crew out of Galloway around the board's calendar.",
    ],
    watch: [
      { h: "Review board before permit", p: "The board reviews material, colour and profile. A shingle that is fine anywhere else may not pass here. We propose products from what has already been approved on your street." },
      { h: "Shake roofs at the end of their life", p: "Cedar on a 1990s New Albany house is done. Replacing it means a solid deck under the new roof and a shingle profile the board accepts as a match." },
      { h: "Divided-light windows", p: "The code expects the muntin pattern to stay. Replacement units come with true or simulated divided lights, and the review board will want to know which." },
    ],
    faq: [
      { q: "What does New Albany's architectural review board actually look at?", a: "Anything visible from the street: roof material and colour, siding and trim, window style and grille pattern, and how the work fits the house and the neighbours. We prepare a submission with the product data the board expects, and we do not schedule until it is approved." },
      { q: "My New Albany house has a cedar shake roof. What can replace it?", a: "A dimensional shingle in a profile and colour the board accepts, or standing-seam metal where the street already has it. Either needs a solid deck under it, which shake often did not have. The inspection checks the deck first, and the quote prices what it finds." },
      { q: "Is the Licking County part of New Albany handled differently?", a: "The review and the city permit are the same regardless of county. The county line only matters for the tax parcel, not for how the job runs." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "obetz",
    name: "Obetz",
    state: "OH",
    county: "Franklin County",
    kind: "village",
    hook: "South-side village between Alum Creek and the Rickenbacker warehouses",
    intro: [
      "Obetz is a village on the south side, between Alum Creek and the logistics parks that have grown up around Rickenbacker. It has a long history as a farming and railroad community and a more recent one as a place that hosts festivals and a stadium. The housing is 1950s through 1970s ranches and modest two-storeys on the older streets, with pockets of 1990s and 2000s subdivision houses on the edges. The ground is flat and the older streets have real trees; the newer ones do not yet.",
      "The ranches have been roofed two or three times, and shallow pitches make ice at the eaves a winter habit. Aluminum siding is everywhere on the older streets, dented from decades of hail and chalking white to the touch. Original windows on those houses are single-pane aluminum sliders or wood double-hungs that have not moved freely in years. Gutters on the ranches hang from fascia that has since softened, and under the real trees on the older streets they fill with maple seed every spring. On the subdivision edges the story is the familiar one: builder shingles and vinyl from the same year aging together with the wind coming across open ground.",
      "The village has its own permit process, and we file with it before the crew is booked. Obetz is straight across the south of the city from our Galloway office, and the free inspection is the first step whether the job is a whole roof or a single wall of siding.",
    ],
    watch: [
      { h: "Aluminum sliders from the 1960s", p: "Single-pane aluminum windows conduct cold straight through the frame. Replacing them is one of the more noticeable comfort upgrades on a ranch of this age." },
      { h: "Third roofs on 1950s ranches", p: "By the third roof the deck has been nailed through many times. We probe for soft plywood and split boards before quoting, not after tear-off." },
      { h: "Hail-dented aluminum", p: "Dents do not leak, but they do not go away either. If the panel is dented and chalked, repainting is money spent on a wall that will still look tired." },
    ],
    faq: [
      { q: "Does Obetz issue its own building permits?", a: "The village handles permits for addresses inside its limits. We confirm the parcel, file the application, and schedule the inspection with the village before the crew arrives." },
      { q: "Is it worth replacing single-pane windows on an older Obetz ranch?", a: "Usually, yes. The gain is in comfort and in the heating bill, and the openings on a ranch are simple to fit. We quote each window and you can do them all or the worst ones first." },
      { q: "How do you handle an old ranch roof that has soft spots in the deck?", a: "Every soft spot is replaced with new sheathing before the underlayment goes on. The quote states an allowance for deck repair and a per-sheet rate beyond it, so nothing about the deck is a surprise on the day." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "polaris",
    name: "Polaris",
    state: "OH",
    county: "Delaware County",
    kind: "district",
    hook: "Newer builds on either side of the county line at Polaris Parkway",
    intro: [
      "Polaris is the district around Polaris Parkway where Franklin County meets Delaware County, and the houses here are as new as the shopping. The subdivisions and condominium communities date from the late 1990s through the 2010s, with a lot of them on the Delaware side in Orange Township and the rest annexed into Columbus or Westerville. The ground is flat and was farmland recently enough that the trees are still young. Apartments and townhomes sit close to the commercial strip; single-family streets spread out behind them.",
      "Every roof in Polaris is a first or second roof, and most are due about now. Builder shingles from 2001 on a lot with no windbreak have taken twenty seasons of hail and straight-line wind. The two-storeys have steep pitches with valleys and dormers where water concentrates. The original vinyl has bleached on whichever walls face the afternoon sun. Condominium and townhome communities add the question of who owns what: the association often owns the roof and cladding, and you own the windows. Gutters on the single-family streets are undersized for roofs this steep and this cut up, and the valleys deliver more water to one corner in a storm than the downspout there can move.",
      "The permit depends on the county line. Columbus and Westerville addresses go through their city desks; Orange Township addresses go through Delaware County. We check the parcel before filing, handle any association submission, and supply the job from our Galloway office.",
    ],
    watch: [
      { h: "Which side of the line", p: "A Polaris address can be Columbus, Westerville or Delaware County for permit purposes. We look it up. Filing with the wrong desk costs time." },
      { h: "Association-owned roofs", p: "On condominium and townhome streets, the association usually owns the roof. We ask for the documents and quote to whoever holds the decision." },
      { h: "Twenty-year builder shingles", p: "The first roof on a 2000s house was rarely an upgrade. On an open lot with hail most springs, it is due." },
    ],
    faq: [
      { q: "My Polaris house has a Columbus address but Delaware County taxes. Who permits it?", a: "Columbus. The city's building department covers annexed land regardless of county. The county line matters for the tax bill, not the permit. We confirm the parcel before filing either way." },
      { q: "Do you quote to condominium associations in the Polaris area?", a: "Yes. We ask for the association's documents, confirm who owns the roof and cladding, and quote in the form the board needs with a certificate of insurance. The homeowner's windows can be quoted separately on the same visit." },
      { q: "Why do so many Polaris roofs seem to be getting replaced at once?", a: "Because the streets were built in the same few years with the same shingle, on open lots. Hail marks a whole subdivision at a time. Have us inspect yours at no cost; the answer is either part of that wave or a few more seasons, and we will say which." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "short-north-arts-district",
    name: "Short North Arts District",
    state: "OH",
    county: "Franklin County",
    kind: "district",
    hook: "Victorian and Italian Village brick under commission review",
    intro: [
      "The Short North is the stretch of High Street between downtown and the university, and the houses behind it belong to Victorian Village on the west and Italian Village on the east. Both are Columbus historic districts. The stock is 1880s through 1910s brick: Italianates, Queen Annes, rowhouses and workers' cottages set tight to the sidewalk, with slate on the steep pitches and flat or nearly flat roofs on the rear additions and the commercial buildings along High. Lots are small, alleys are the working access, and the trees are old.",
      "Two commissions decide what goes back on here, one for each village, and both care about material, profile and what the street sees. Slate roofs get slate or an approved substitute. Flat roofs on the rear kitchens and the storefronts are membrane work, not shingle work, and the parapets and scuppers on them are where the leaks are. Box gutters behind cornices have been lined and relined. Windows are tall wood double-hungs with heavy sash, and the expectation is that replacements keep the look. Siding is rare on the brick fronts but common on the frame cottages and the rear additions, where wood clapboard or a later vinyl skin covers walls never meant to be seen from the street, and the commissions still care what goes back on. Working over a shared wall with the neighbour's roof is routine.",
      "Whichever village the house is in, we draft that commission's application, wait for its certificate before touching the Columbus permit, and stage the job from the alley. Our Galloway office supplies the job; the alley supplies the access. The quote is written for the process, which takes longer than a suburban job and should.",
    ],
    watch: [
      { h: "Two villages, two commissions", p: "Victorian Village and Italian Village each have their own commission and guidelines. We confirm which one your address falls under before drafting the submission." },
      { h: "Flat roofs on rear additions", p: "The low-slope section behind a Victorian is a membrane roof. Ponding, failed seams and blocked scuppers are the usual findings, and the fix is a different trade from the shingle roof in front." },
      { h: "Heavy wood sash", p: "Tall double-hungs with weights and pulleys can often be restored. Where they cannot, the replacement has to match proportion and profile to pass review." },
    ],
    faq: [
      { q: "Is my house in Victorian Village or Italian Village, and does it matter?", a: "West of High Street is generally Victorian Village; east is Italian Village. It matters because each has its own commission and guidelines. We check the district map for your address before preparing anything." },
      { q: "Can a flat rear roof in the Short North be re-done without commission review?", a: "Roof work that is not visible from the street is often treated more lightly, but it still needs a permit and the commission may still want to see the material. We ask rather than assume, so nothing stops the job midway." },
      { q: "How do you get material onto a Short North lot with no driveway?", a: "From the alley, with a boom where the alley allows it, and by hand where it does not. We agree the staging and the dumpster placement with you and with the neighbours whose access is affected before the delivery is booked." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "upper-arlington",
    name: "Upper Arlington",
    state: "OH",
    county: "Franklin County",
    kind: "city",
    hook: "1920s slate south of Lane Avenue, 1950s ranches north of it",
    intro: [
      "Upper Arlington is two cities in one, split roughly at Lane Avenue. South of it is the original 1920s and 1930s plat, on the National Register as a historic district: Tudor, colonial and Georgian revivals in brick and stone, slate and tile roofs, curving streets under a full canopy. North of Lane the city filled in after the war with 1950s and 1960s ranches and split-levels, more open, with roofs and windows from that era. The Scioto runs along the west edge and the whole city sits on higher, drier ground than most of the ring.",
      "In old Arlington, the roofs are the story. Slate and clay tile on steep pitches, with built-in gutters, copper flashing and multiple chimneys, have either been maintained for ninety years or replaced with asphalt at some point and are now due again. Tear-downs and rebuilds are common on those streets, which means a new house next to an old one and a shared drainage problem. North of Lane, the ranches are on their third roof, their aluminum siding is chalked, and their original windows are steel or early aluminum.",
      "Upper Arlington issues its own permits and looks at exterior work on the historic plat more closely than on the post-war streets. We confirm what applies, pull the permit, and prepare anything the city asks to see. Arlington sits between our Galloway office and the river, so it is among the nearest of the towns we serve.",
    ],
    watch: [
      { h: "Slate that has been patched with asphalt", p: "A slope where a past repair swapped slates for shingles will not last. Water runs off the two materials differently and the junction fails. We photograph it so you can see." },
      { h: "New house next door, old drainage", p: "A rebuild next to a 1928 house can change how water moves between them. If your gutters started overflowing after the neighbour's build, that is why." },
      { h: "Post-war ranches on a third roof", p: "North of Lane, deck condition decides the job. Expect the quote to carry a line for replacing sheathing, because a 1950s deck usually needs some." },
    ],
    faq: [
      { q: "Does the historic district in Upper Arlington restrict roofing material?", a: "The original plat is a listed district and the city looks closely at exterior changes on it. What is permitted depends on the house and the street. We confirm before quoting, and where slate or tile can be kept or matched, we say what that involves." },
      { q: "Can you replace steel casement windows on a 1950s Arlington ranch?", a: "Yes. The opening in a brick or block wall needs care, because the steel frame is often mortared in. We measure each opening and quote a replacement that fits the wall rather than forcing a stock size." },
      { q: "Why does a roof in old Upper Arlington take longer to inspect?", a: "Because slate, tile, box gutters and multiple chimneys each need looking at separately. The inspection is still free. The written quote afterwards lists each of them one by one so you can see what is sound and what is not." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "valleyview",
    name: "Valleyview",
    state: "OH",
    county: "Franklin County",
    kind: "village",
    hook: "A small west-side village of 1920s to 1950s homes inside the city",
    intro: [
      "Valleyview is one of the smallest villages in Franklin County, a few streets on the west side surrounded by Columbus. It kept its own government when the city grew around it, and it has stayed a village of modest homes: frame and brick houses from the 1920s through the 1950s on small lots, with a handful of later infill. The ground is flat and the street trees are mature enough to shade the roofs on most blocks.",
      "Houses of this age and size have been re-roofed more than once, often over the previous layer, and the decks under them were sawn lumber that has taken decades of nails. Siding is the biggest visible change here: aluminum and vinyl went over the original wood on most of them at some point, and the layers are now hiding what the wall is doing. Original windows are wood double-hungs or aluminum sliders, and gutters were added as an afterthought and drain at the foundation. None of it is unusual, and all of it is fixable.",
      "Permits for a village this small may run through the village or through the county, and we confirm which before filing rather than assume Columbus rules apply. Valleyview is a short hop from our Galloway office, and the inspection is free.",
    ],
    watch: [
      { h: "Layered siding over wood", p: "Aluminum over clapboard, vinyl over aluminum. We open a small section on the inspection to see the wall before quoting a re-side." },
      { h: "Old sawn decking", p: "Board decks with gaps and splits need attention before shingles go on, and the quote builds that in." },
      { h: "Gutters draining at the foundation", p: "Downspout extensions or a buried drain line are worth doing on a flat lot where water otherwise sits against the block." },
    ],
    faq: [
      { q: "Is Valleyview inside Columbus for permit purposes?", a: "No. It is its own village, and a Columbus permit is the wrong permit. We confirm the village's process, or the county's where the village uses it, before filing anything." },
      { q: "My Valleyview house has vinyl over aluminum over wood. What do you do with that?", a: "Take it all off. New siding over three old layers traps moisture and hides rot. The quote is for a full strip to the sheathing, repair of what is found, house wrap and new siding, with an allowance for the repair." },
      { q: "The roof has two layers already. Can a third go on?", a: "No. Code limits the layers, and a deck under two old roofs needs to be seen. The quote is for a full tear-off, and we will tell you what the deck looks like before the underlayment goes down." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "westerville",
    name: "Westerville",
    state: "OH",
    county: "Franklin County",
    kind: "city",
    hook: "Uptown's review board, Alum Creek shade and 1990s builds to the north",
    intro: [
      "Westerville is a college town that became a suburb without losing the college. Otterbein sits in the middle, Uptown along State Street has its own review board over a protected historic core, and Alum Creek runs the length of the city on its way to Hoover Reservoir. The housing rings outward: 1880s through 1920s frame houses around Uptown, 1960s and 1970s ranches and two-storeys in the middle of the city, and 1990s and 2000s subdivisions to the north and east that cross the line into Delaware County.",
      "Along the creek and around Uptown the canopy is heavy, and the roofs and gutters carry the leaf load and the shade that come with it. The 1970s ring has roofs on their second or third cycle and windows with failed seals. The northern subdivisions are the open-ground story, with builder shingles and vinyl aging together under hail and straight-line wind. Uptown houses carry tall Victorian rooflines with little overhang, plus the review board's expectations on anything the street can see.",
      "Westerville's building department issues permits for city addresses on both sides of the county line, and Uptown work goes to the review board first. We pull the permit, prepare the Uptown submission where one is needed, and run Westerville jobs out of Galloway.",
    ],
    watch: [
      { h: "Uptown Review Board", p: "Exterior changes in the Uptown district go before the board before a permit issues. Material and profile matter. We prepare what it asks for." },
      { h: "Creek-side gutters", p: "Homes backing onto Alum Creek fill their gutters fast. Guards make sense there in a way they do not on an open lot to the north." },
      { h: "Two markets in one city", p: "A 1972 ranch and a 2004 two-storey need different roofs. The inspection reads the house in front of it, not the city average." },
    ],
    faq: [
      { q: "Does Uptown Westerville's review apply to my roof?", a: "If the house is inside the Uptown district and the roof is visible from the street, the board will expect a material and colour submission. We check the district boundary for your address and prepare the submission if it applies." },
      { q: "My Westerville house is in Delaware County. Is the permit different?", a: "Not if the address is inside the city. Westerville's building department covers its whole city regardless of county. If your address is in an unincorporated township with a Westerville mailing address, Delaware County is the desk instead, and we sort that out first." },
      { q: "Should I put gutter guards on a house near Alum Creek?", a: "Probably, if the trees over the roof are the creek-corridor kind that drop all season. On the inspection we look at what is actually in your gutters and recommend a guard type that suits it, or say honestly that you do not need one." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "whitehall",
    name: "Whitehall",
    state: "OH",
    county: "Franklin County",
    kind: "city",
    hook: "Post-war Cape Cods and ranches built around the supply center",
    intro: [
      "Whitehall grew up around the Defense Supply Center on the east side, and its housing was built for the people who worked there. Most of the city is 1940s through 1960s: small brick and frame Cape Cods, ranches and bungalows on compact lots, laid out on flat ground along Broad Street and Hamilton Road. There are apartment complexes from the 1960s and 1970s and a few newer pockets, but the character is post-war. The trees planted then are mature now and shade a good share of the roofs.",
      "A 1950s Cape Cod has a steep front roof and a shallow shed dormer behind it, and that shallow section is where ice dams form. These roofs are on their third cycle and the decks are original. Siding is the era's aluminum or a later vinyl, dented and faded, and the original windows are single-pane wood or aluminum. Gutters are often undersized for the roof area and drain straight down at the foundation. It is honest housing that has worked hard and is due for care.",
      "Whitehall is its own city with its own permit desk, and that filing is part of our job. The lots are small enough that the plan for staging and the dumpster is agreed with you first. Whitehall jobs are supplied from our Galloway office, straight across Broad Street from one side of the city to the other.",
    ],
    watch: [
      { h: "Shed-dormer ice", p: "The low-pitch roof behind a Cape Cod's front is the leak point every February. Membrane across that whole section, not only the eave, is the fix." },
      { h: "Third-cycle roofs on original decks", p: "By the third roof, the 1950s deck has been nailed through hundreds of times. We price a set amount of deck repair into the quote rather than surprise you with it on the day." },
      { h: "Undersized gutters", p: "Post-war builders hung gutters sized for a smaller roof than the one they served. Upsizing is a small extra on a gutter job and stops the overflow at the corners." },
    ],
    faq: [
      { q: "Are Whitehall's older houses subject to any historic review?", a: "Not as a rule. Whitehall's post-war streets are not a designated historic district, so the permit is the main step. We pull it through the city and the job runs on a normal timeline." },
      { q: "Is it worth replacing the original windows in a small 1950s Whitehall house?", a: "Usually, yes, and the openings are simple. Single-pane wood or aluminum units are letting heat straight out. We quote each window so you can do the worst first or all at once." },
      { q: "Can you upsize the gutters when you replace them?", a: "Yes. A larger gutter on a Cape Cod roof handles the runoff that a smaller one overflows on. The quote shows the size we recommend and why, and it adds little to replacing like for like." },
    ],
    confirmed: false,
    note: NOTE,
  },

  {
    slug: "worthington",
    name: "Worthington",
    state: "OH",
    county: "Franklin County",
    kind: "city",
    hook: "New England village green, a review board and ravine lots",
    intro: [
      "Worthington was laid out by New England settlers in 1803 around a village green, and the green is still there, with the churches and Federal-style houses that came with it. That old core is a designated historic district with its own architectural review board. Around it the city grew in layers: 1920s and 1930s houses on the streets off High Street, Colonial Hills and other 1940s and 1950s subdivisions, then the 1960s through 1980s further out. The Olentangy and its ravines form the west edge, and the canopy over most of the city is heavy and old.",
      "Shade and age drive the work here. Roofs under the big trees hold moisture on the north slopes, grow moss, and fill their gutters through autumn. The 1920s houses have steep pitches, narrow eaves and built-in or half-round gutters that were sized for a smaller canopy than the one over them now. The mid-century ranches in Colonial Hills are on their third roof with aluminum siding and original windows. In the historic district, every exterior change is a review board matter, and the board expects material and profile to match what was there.",
      "Worthington issues its own permits, and work inside the historic district goes to the architectural review board first. We prepare the board submission where it applies, pull the permit, and schedule Worthington work through our Galloway office.",
    ],
    watch: [
      { h: "Review board in the old core", p: "Exterior changes near the village green need the board's approval before a permit issues. We propose materials the board has accepted on similar houses." },
      { h: "Ravine-lot roofs in the shade", p: "The west-side ravine streets never fully dry. Moss, granule loss on the north slope and full gutters are the findings, and they show up earlier than the roof's age suggests." },
      { h: "Colonial Hills on its third roof", p: "The 1940s and 1950s ranches have decks that have been nailed through twice already. Deck repair is priced in from the start on these roofs." },
    ],
    faq: [
      { q: "Which parts of Worthington fall under the architectural review board?", a: "The historic district around the village green and the older streets close to it. The boundary is specific, and we check your address against it before quoting so the material we propose is one the board will consider." },
      { q: "My Worthington house is on a ravine lot. What does that mean for the roof and gutters?", a: "More shade, more moisture, more litter. The north slope ages faster than the south and the gutters need clearing or guarding more often. We inspect both slopes and quote for the conditions the house actually has." },
      { q: "Can a Colonial Hills ranch take a modern architectural shingle?", a: "Yes, once the pitch is checked. Most of those roofs are steep enough. The deck is the question at the third roof, and the inspection tells you whether it needs repair before the new shingles go on." },
    ],
    confirmed: false,
    note: NOTE,
  },
];

export default TOWNS;
