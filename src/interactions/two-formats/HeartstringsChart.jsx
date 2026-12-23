import { site } from '../../content/site.js'
import BarChart from '../../components/BarChart.jsx'

// Average distress in each group, on the study's own 1 to 5 scale.
export default function HeartstringsChart() {
  return <BarChart {...site.heartstrings.chart} />
}
