// One on/off switch per interaction (see docs/INTERACTIONS.md).
// With every flag off, the site is complete and readable: each section shows its plain version.
// Flags are turned on one at a time, in the build stage that adds the interaction.

export const features = {
  splitFlapHero: true, // stage 2: hero word swap, v1 style (name kept from the original split-flap plan)
  postmarkStamps: true, // stage 3: the postmark's thud and paper shake (the swipe row works without it)
  visitReport: false, // stage 4: "Your visit, analyzed" receipt (section hidden while off)
  chartDraw: true, // stage 4: project charts draw on scroll (off: the charts are simply there)
  willTheyBuy: true, // stage 4: purchase prediction widget, real model output
  sortTheInbox: true, // "Support or marketing?" popup game, opened from The Review Course card
  twoFormats: true, // stage 4: same story as article and infographic
  bankEmbeds: true, // stage 4: Paridhi's real bank dashboards, loaded only when nearby
  blushBlob: true, // the Blush check-in in Things I've built
  tearTicket: true, // the coffee chat ticket: tear off the stub to copy the email
  smallTouches: true, // on since stage 2 for the hero: photo tilt, stamp-press buttons (card expand comes in stage 11)
  postmarkSound: false, // optional thud sound, stays off by default
}
