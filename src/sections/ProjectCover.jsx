import { site } from '../content/site.js'
import CoverBars from '../components/CoverBars.jsx'
import useInView from '../interactions/useInView.js'
import useShopperRows from '../interactions/will-they-buy/useShopperRows.js'

function ShoppersCover() {
  const { title } = site.shoppers.chart
  const [ref, near] = useInView({ rootMargin: '800px 0px' })
  const rows = useShopperRows(near)
  return (
    <div ref={ref} className="cover shoppers">
      {rows.length > 0 && (
        <CoverBars
          title={title}
          summary={`${title}: ${rows.map((r) => `${r.label} ${r.display}`).join(', ')}.`}
          rows={rows}
          max={rows[0].value}
        />
      )}
    </div>
  )
}

function HeartstringsCover() {
  const { title, summary, coverCaption, rows, min, max } = site.heartstrings.chart
  return (
    <div className="cover">
      <CoverBars title={title} summary={summary} caption={coverCaption} rows={rows} min={min} max={max} scale />
    </div>
  )
}

function BankCover() {
  const { title, src, alt } = site.bank.cover
  return (
    <figure className="cover">
      <figcaption className="label muted">{title}</figcaption>
      <div className="cover-picture">
        <img src={src} alt={alt} width="403" height="266" loading="lazy" />
      </div>
    </figure>
  )
}

// The still chart at the top of each card. `chart` in site.js names one of these.
const covers = { shoppers: ShoppersCover, heartstrings: HeartstringsCover, bank: BankCover }

export default function ProjectCover({ chart }) {
  const Cover = covers[chart]
  return Cover ? <Cover /> : null
}
