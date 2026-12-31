// A full-width band with the section heading.
// `tone` picks the background: 'paper', 'paper-2', 'butter-soft' or 'cocoa' (dark).
// `quiet` makes the title small, for sections that open with something bigger.
// `title` is { text, accent }: the accent word is set in script.
export function SectionTitle({ id, title }) {
  const { text, accent } = title
  const i = accent ? text.lastIndexOf(accent) : -1
  return (
    <h2 id={id} className="section-title">
      {i < 0 ? (
        text
      ) : (
        <>
          {text.slice(0, i)}
          <span className="accent">{accent}</span>
          {text.slice(i + accent.length)}
        </>
      )}
    </h2>
  )
}

export default function Section({ id, title, tone = 'paper', quiet = false, className = '', children }) {
  const dark = tone === 'cocoa'
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`band ${tone} ${dark ? 'on-dark' : ''} ${quiet ? 'quiet' : ''} ${className}`}
    >
      <div className="wrap">
        <SectionTitle id={`${id}-title`} title={title} />
        {children}
      </div>
    </section>
  )
}
