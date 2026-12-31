import { useId, useState } from 'react'
import { site } from '../../content/site.js'
import useInView from '../useInView.js'
import useJson from '../useJson.js'
import './will-they-buy.css'

const percent = (v) => `${+(v * 100).toFixed(1)}%`

function Slider({ copy, values, index, onChange, format }) {
  const id = useId()
  return (
    <div className="wtb-field">
      <label htmlFor={id}>{copy.label}</label>
      <span className="wtb-value" aria-hidden="true">{format(values[index])}</span>
      <input
        id={id}
        type="range"
        min="0"
        max={values.length - 1}
        step="1"
        value={index}
        aria-valuetext={format(values[index])}
        aria-describedby={`${id}-hint`}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <span id={`${id}-hint`} className="wtb-hint">{copy.hint}</span>
    </div>
  )
}

function Toggle({ label, checked, onChange }) {
  return (
    <label className="wtb-toggle">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      {label}
    </label>
  )
}

function Widget({ grid, recall, compact }) {
  const copy = site.shoppers.widget
  const [shopper, setShopper] = useState(() => ({
    returning: copy.start.returning,
    november: copy.start.november,
    page: grid.pageValue.indexOf(copy.start.pageValue),
    exit: grid.exitRate.indexOf(copy.start.exitRate),
    bounce: grid.bounceRate.indexOf(copy.start.bounceRate),
  }))
  const set = (change) => setShopper((s) => ({ ...s, ...change }))

  // Bounce rate stays at or below exit rate, as in the real sessions, so moving one can move the other.
  const setExit = (exit) =>
    setShopper((s) => {
      let bounce = s.bounce
      while (grid.bounceRate[bounce] > grid.exitRate[exit]) bounce -= 1
      return { ...s, exit, bounce }
    })
  const setBounce = (bounce) =>
    setShopper((s) => {
      let exit = s.exit
      while (grid.exitRate[exit] < grid.bounceRate[bounce]) exit += 1
      return { ...s, exit, bounce }
    })

  // Every slider stop is a grid point, so this is the model's own answer, not an estimate between two.
  const { pageValue, exitRate, bounceRate } = grid
  const month = Number(shopper.november)
  const row = (Number(shopper.returning) * 2 + month) * pageValue.length + shopper.page
  const chance = grid.chance[(row * exitRate.length + shopper.exit) * bounceRate.length + shopper.bounce]
  const shown = `${Math.round(chance * 100)}%`

  return (
    <div className="wtb-body">
      <fieldset className="wtb-inputs">
        <legend className="sr-only">{copy.legend}</legend>
        <Slider copy={copy.pageValue} values={pageValue} index={shopper.page} onChange={(page) => set({ page })} format={String} />
        <Slider copy={copy.exitRate} values={exitRate} index={shopper.exit} onChange={setExit} format={percent} />
        {!compact && (
          <Slider copy={copy.bounceRate} values={bounceRate} index={shopper.bounce} onChange={setBounce} format={percent} />
        )}
        <div className="wtb-toggles">
          <Toggle label={copy.returning} checked={shopper.returning} onChange={(returning) => set({ returning })} />
          <Toggle label={copy.november} checked={shopper.november} onChange={(november) => set({ november })} />
        </div>
      </fieldset>

      <div className="wtb-result">
        <p className="label muted">{copy.chance}</p>
        <output className="wtb-chance" aria-live="polite">
          <span className="sr-only">{copy.chance}: </span>
          {shown}
        </output>
        <div className="wtb-meter" aria-hidden="true">
          <span style={{ transform: `scaleX(${chance})` }} />
        </div>
      </div>

      <p className="wtb-honest">
        {copy.honest}
        {recall && ` ${copy.honestCount(recall.buyersCaught, recall.testBuyers)}`}
      </p>
    </div>
  )
}

// "Will they buy?" Real predictions, looked up in public/data/shopper-grid.json.
// `compact` is the version on the page: fewer controls, and it loads as it comes near.
// The full version is in the project's panel, which only exists while it is open.
export default function WillTheyBuy({ compact = false }) {
  const copy = site.shoppers.widget
  const [ref, near] = useInView({ rootMargin: '800px 0px' })
  const load = !compact || near
  const grid = useJson('/data/shopper-grid.json', load)
  const recall = useJson('/data/shoppers-chart.json', load)

  if (compact) {
    return (
      <div ref={ref} className="wtb compact">
        {grid && <Widget grid={grid} recall={recall} compact />}
      </div>
    )
  }

  return (
    <div className="project-extra wtb">
      <h4 className="extra-title">{copy.title}</h4>
      <p className="extra-label">{copy.label}</p>
      {grid && <Widget grid={grid} recall={recall} />}
      <p className="wtb-note">{copy.note}</p>
    </div>
  )
}
