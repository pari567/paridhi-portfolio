// A text link to another site, marked so screen readers know it opens a new tab.
export default function ExternalLink({ href, children, className = 'text-link' }) {
  if (!href) return null
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
      <span aria-hidden="true">&nbsp;↗</span>
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
