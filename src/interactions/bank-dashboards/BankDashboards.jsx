import { useEffect, useId, useRef, useState } from 'react'
import { site } from '../../content/site.js'
import './bank-dashboards.css'

// The charts respond to clicking and dragging. The dropdown above each one does the same thing
// for keyboard and screen reader visitors, by filling in the chart's own selection.
function applyChoice(view, { store, unit, fields }, choice) {
  const tuples = choice.values ? [{ unit, fields, values: choice.values }] : []
  view.change(store, view.changeset().remove(() => true).insert(tuples)).runAsync()
}

function Dashboard({ chart }) {
  const { labels } = site.bank
  const holder = useRef(null)
  const viewRef = useRef(null)
  const [status, setStatus] = useState('loading')
  const [picked, setPicked] = useState(0)
  const id = useId()

  useEffect(() => {
    let cancelled = false
    let result = null
    async function load() {
      try {
        const [{ default: embed }, { default: vegaTheme }, spec] = await Promise.all([
          import('vega-embed'),
          import('./vegaTheme.js'),
          fetch(chart.spec).then((r) => (r.ok ? r.json() : Promise.reject(new Error(`${chart.spec}: ${r.status}`)))),
          // The chart is drawn on a canvas, so the fonts have to be there first.
          document.fonts.ready,
        ])
        if (cancelled) return
        // Charts stacked in one column share a colour scale unless told otherwise, which would
        // swap the "no" and "yes" colours set in the file. This keeps the file's own colours.
        for (const part of spec.hconcat ?? []) {
          if (part.vconcat) part.resolve = { scale: { color: 'independent' } }
        }
        result = await embed(holder.current, spec, {
          actions: false,
          renderer: 'canvas',
          logLevel: 1, // errors only: the chart files were made for Vega-Lite 5, which 6 mentions every time
          config: vegaTheme(),
        })
        if (cancelled) {
          result.finalize()
          return
        }
        // The chart's own dropdown means "All" when empty (null), but Vega starts it as undefined,
        // which would hide every point until someone used it.
        for (const [name, value] of Object.entries(chart.start ?? {})) result.view.signal(name, value)
        await result.view.runAsync()
        if (cancelled) return
        viewRef.current = result.view
        setStatus('ready')
      } catch (error) {
        console.error(error)
        if (!cancelled) setStatus('failed')
      }
    }
    load()
    return () => {
      cancelled = true
      viewRef.current = null
      result?.finalize()
    }
  }, [chart])

  const onPick = (e) => {
    const i = Number(e.target.value)
    setPicked(i)
    applyChoice(viewRef.current, chart.picker, chart.picker.options[i])
  }

  return (
    <div className="bank-dashboard">
      <h5>{chart.title}</h5>
      <label className="bank-picker" htmlFor={id}>
        {chart.picker.label}
        <select id={id} value={picked} disabled={status !== 'ready'} onChange={onPick}>
          {chart.picker.options.map((o, i) => (
            <option key={o.label} value={i}>{o.label}</option>
          ))}
        </select>
      </label>
      {/* Wide charts scroll sideways in here; the page itself never does. */}
      <div className="bank-scroll" role="region" aria-label={chart.title} tabIndex={0} style={{ '--chart-h': chart.height }}>
        {status !== 'ready' && <p className="bank-status">{status === 'failed' ? labels.failed : labels.loading}</p>}
        <div ref={holder} role="group" aria-label={chart.summary} />
      </div>
    </div>
  )
}

// Shown only once the project's panel is open, so nothing here (vega included) loads before that.
export default function BankDashboards() {
  const copy = site.bank
  return (
    <div className="project-extra bank">
      <h4 className="extra-title">{copy.title}</h4>
      <p className="extra-label">{copy.hint}</p>
      {copy.charts.map((c) => (
        <Dashboard key={c.id} chart={c} />
      ))}
      {/* Vega puts its tooltip at the end of the page, which is behind an open popup. It uses this
          one instead when it finds it. */}
      <div id="vg-tooltip-element" className="vg-tooltip" />
    </div>
  )
}
