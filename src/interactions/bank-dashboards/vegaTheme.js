// Our fonts and colours for Paridhi's Vega-Lite charts, passed as a Vega-Lite config.
// A config only fills in what a chart doesn't set itself, so the data, encodings and the
// colours that carry meaning in the charts stay exactly as she made them.
const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim()

export default function vegaTheme() {
  const ink = css('--ink')
  const muted = css('--muted')
  const body = css('--f-body')
  const mono = css('--f-mono')
  return {
    background: css('--paper-2'),
    font: body,
    padding: 4,
    title: { font: css('--f-serif'), fontWeight: 700, color: css('--cocoa'), subtitleFont: body, subtitleColor: muted, offset: 14 },
    axis: {
      labelFont: mono,
      titleFont: body,
      titleFontWeight: 700,
      labelColor: muted,
      titleColor: ink,
      domainColor: muted,
      tickColor: muted,
      gridColor: 'rgba(58, 33, 24, 0.12)',
    },
    legend: { labelFont: mono, titleFont: body, titleFontWeight: 700, labelColor: muted, titleColor: ink },
    text: { font: mono },
    view: { stroke: 'transparent' },
  }
}
