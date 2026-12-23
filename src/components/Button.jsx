import { site } from '../content/site.js'

// One button for the whole site. A button pointing at an empty link (like the resume
// before it exists) renders nothing, so no broken links ever show.
export default function Button({ label, target, link, href, style = 'secondary', onClick }) {
  const className = `btn ${style}`

  if (onClick) {
    return (
      <button type="button" className={className} onClick={onClick}>
        {label}
      </button>
    )
  }

  const url = href ?? (link ? site.links[link] : target ? `#${target}` : '')
  if (!url) return null

  const external = /^https?:/.test(url)
  return (
    <a
      className={className}
      href={url}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {label}
      {external && <span aria-hidden="true">↗</span>}
      {external && <span className="sr-only"> (opens in a new tab)</span>}
    </a>
  )
}
