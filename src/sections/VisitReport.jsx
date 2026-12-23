import { features } from '../config/features.js'

// "Your visit, analyzed" is built in stage 4. Until its flag is on, the section doesn't exist,
// so there is never an empty placeholder on the page.
export default function VisitReport() {
  if (!features.visitReport) return null
  return null
}
