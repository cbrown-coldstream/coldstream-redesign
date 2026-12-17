// TAG MANAGER (round 108, 2026-12-07). Coldstream's OWN container, replacing Rambow's
// GTM-NWP5JCD5. Rambow's could not simply be reused: its lead conversion fires on a Gravity Forms
// jQuery event (gform_confirmation_loaded) that only exists on WordPress, so on this site it would
// load and quietly count nothing. Its tags were read out of the public gtm.js and are listed in
// DECISIONS §108 so the new container can carry the same conversions.
//
// null until the owner creates the container: then NOTHING renders, the same rule claims.js
// follows. The ID is not a secret; it is in every page's source once set.
// Created 2026-12-11 under craigbrown313@gmail.com (account "Coldstream Exteriors"), with
// tracking/gtm-container.json imported. Loads on TRACKED_HOSTS only, so it stays silent until cutover.
export const GTM_ID = "GTM-PMR68W2F";

// Hosts the container loads on. Staging and deploy previews are left out on purpose: a test lead
// sent there would otherwise count as a real Google Ads conversion and teach the ads to bid on it.
export const TRACKED_HOSTS = ["coldstreamexteriors.com", "www.coldstreamexteriors.com"];

// CALL TRACKING (round 110, 2026-12-10). The JobNimbus Marketing Hub replaces Rambow's
// WhatConverts (profile 171511, loaded from Bricks' custom header code on the live WordPress site).
// The Hub runs on HighLevel, whose "Number Pools" do the same job: a script swaps the number a
// visitor sees according to where they came from (Google Ads, organic, Business Profile, social,
// direct), and each call forwards to the market's Vonage line and is logged in the Hub.
//
// One Hub account per market, so one pool script per market. Paste the script URL Kaili's pool
// gives you into `poolScript`; null renders nothing, the same rule GTM_ID follows.
//
// What the pool must target: the number printed on the page, which is the market's `phone` in
// markets.js (national pages: NATIONAL_PHONE). That number is NOT changed here, ever. It is the
// real office line, and it stays in the HTML, in the schema and on the Google Business Profiles,
// so name/address/phone remain consistent across the web. The swap is for visitors only.
//
// Loads on the production hosts only (TRACKED_HOSTS), so staging visits never burn pool numbers
// or log fake calls against a lead source.
// INTERIM, cutover day 2026-12-15: every market loads Rambow's WhatConverts script (profile
// 171511, the same file the WordPress site loads) until the Hub pools are live. Bryan, 12-14: the
// tracking numbers keep ringing "as long as the script for call tracking is on site". When a
// market's Hub pool goes live, replace that market's line with the pool's script URL.
const WHATCONVERTS = "https://s.ksrndkehqnwntyxlhgto.com/171511.js";
export const CALL_TRACKING = {
  cincinnati: { poolScript: WHATCONVERTS },
  columbus: { poolScript: WHATCONVERTS },
  "st-louis": { poolScript: WHATCONVERTS },
  national: { poolScript: WHATCONVERTS },
};
