// Draws the bank card's cover: a still picture of the heatmap in Paridhi's own chart file.
// The data, colours and numbers are the file's own. Only the parts that make no sense in a still
// picture are left out (the "click to filter" title, the axis titles and the colour legend). The card's
// own caption says what the numbers are.
//
// Run from the project folder: node scripts/bank_cover.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { compile } from 'vega-lite'
import { parse, View } from 'vega'

const spec = JSON.parse(readFileSync('public/data/bank/view1-demographics.json', 'utf8'))
const heatmap = spec.vconcat[0].hconcat[0]
for (const layer of heatmap.layer) delete layer.title
heatmap.layer[0].encoding.color.legend = null
// The click selection belongs to the full dashboard; unclicked, every cell is at full strength.
delete heatmap.layer[0].encoding.opacity
// Narrower with larger lettering, because it is shown small.
heatmap.width = 270
heatmap.height = 240
heatmap.layer[1].mark.fontSize = 12.5
for (const axis of [heatmap.layer[0].encoding.x.axis, heatmap.layer[0].encoding.y.axis]) {
  axis.labelFontSize = 12.5
  axis.title = null
}

const { spec: vg } = compile({
  $schema: spec.$schema,
  ...heatmap,
  padding: 2,
  background: 'transparent',
  config: {
    ...spec.config,
    font: 'DM Sans, system-ui, sans-serif',
    axis: { ...spec.config.axis, labelColor: '#2a1711', domain: false, ticks: false, labelPadding: 8 },
  },
})

const svg = await new View(parse(vg), { renderer: 'none' }).toSVG()
mkdirSync('public/images', { recursive: true })
writeFileSync('public/images/bank-heatmap.svg', svg)
console.log(svg.match(/<svg[^>]*>/)[0], `${(svg.length / 1024).toFixed(1)} kB`)
