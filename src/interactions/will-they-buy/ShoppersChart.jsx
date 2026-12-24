import { site } from '../../content/site.js'
import BarChart from '../../components/BarChart.jsx'
import useShopperRows from './useShopperRows.js'

export default function ShoppersChart() {
  const copy = site.shoppers.chart
  const rows = useShopperRows(true)

  return (
    <div className="shoppers-chart">
      {rows.length > 0 && (
        <BarChart
          title={copy.title}
          caption={copy.caption}
          summary={`${copy.title}: ${rows.map((r) => `${r.label} ${r.display}`).join(', ')}.`}
          rows={rows}
          max={rows[0].value}
        />
      )}
    </div>
  )
}
