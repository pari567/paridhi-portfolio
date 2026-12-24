import { site } from '../../content/site.js'
import useJson from '../useJson.js'

// The top features by mean |SHAP|, from public/data/shoppers-chart.json (real model output).
export default function useShopperRows(enabled) {
  const copy = site.shoppers.chart
  const data = useJson('/data/shoppers-chart.json', enabled)
  return (data?.features ?? []).slice(0, copy.show).map((f) => ({
    id: f.name,
    label: copy.featureLabels[f.name] ?? f.name,
    value: f.value,
    display: f.value.toFixed(2),
    highlight: f.name === copy.highlight,
  }))
}
