// One on/off switch per interaction (see docs/INTERACTIONS.md).
// With every flag off, the site is complete and readable: each section shows its plain version.
// Flags are turned on one at a time, in the build stage that adds the interaction.

export const features = {
  splitFlapHero: true, // stage 2: hero word swap, v1 style (name kept from the original split-flap plan)
  postmarkStamps: false, // stage 3: postmark lands on a stamp with a thud
  visitReport: false, // stage 4: "Your visit, analyzed" receipt (section hidden while off)
  chartDraw: false, // stage 5: project charts draw on scroll
  willTheyBuy: false, // stage 6: purchase prediction widget
  sortTheInbox: false, // stage 7: rank fictional emails
  twoFormats: false, // stage 8: same story as article and infographic
  bankEmbeds: false, // stage 9: real bank dashboards (needs the chart files)
  blushBlob: false, // stage 10: blob in the Blush card
  smallTouches: true, // on since stage 2 for the hero: photo tilt, stamp-press buttons (card expand comes in stage 11)
  postmarkSound: false, // optional thud sound, stays off by default
}
