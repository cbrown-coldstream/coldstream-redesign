// TAG MANAGER (round 108, 2026-12-07). Coldstream's OWN container, replacing Rambow's
// GTM-NWP5JCD5. Rambow's could not simply be reused: its lead conversion fires on a Gravity Forms
// jQuery event (gform_confirmation_loaded) that only exists on WordPress, so on this site it would
// load and quietly count nothing. Its tags were read out of the public gtm.js and are listed in
// DECISIONS §108 so the new container can carry the same conversions.
//
// null until the owner creates the container: then NOTHING renders, the same rule claims.js
// follows. The ID is not a secret; it is in every page's source once set.
export const GTM_ID = null;

// Hosts the container loads on. Staging and deploy previews are left out on purpose: a test lead
// sent there would otherwise count as a real Google Ads conversion and teach the ads to bid on it.
export const TRACKED_HOSTS = ["coldstreamexteriors.com", "www.coldstreamexteriors.com"];
