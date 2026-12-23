import { site } from '../../content/site.js'
import BarChart from '../../components/BarChart.jsx'
import useInView from '../useInView.js'
import useJson from '../useJson.js'

// The top features by mean |SHAP|, from public/data/shoppers-chart.json (real model output).
export default function ShoppersChart() {
  const copy = site.shoppers.chart
  const [ref, near] = useInView({ rootMargin: '800px 0px' })
  const data = useJson('/data/shoppers-chart.json', near)
  const rows = (data?.features ?? []).slice(0, copy.show).map((f) => ({
    id: f.name,
    label: copy.featureLabels[f.name] ?? f.name,
    value: f.value,
    display: f.value.toFixed(2),
    highlight: f.name === copy.highlight,
  }))

  return (
    <div ref={ref} className="shoppers-chart">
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
