// A full-width band with the section heading.
// `tone` picks the background: 'paper', 'paper-2', 'sage-soft', 'butter-soft' or 'cocoa' (dark).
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

export default function Section({ id, title, tone = 'paper', className = '', children }) {
  const dark = tone === 'cocoa'
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`band ${tone} ${dark ? 'on-dark' : ''} ${className}`}
    >
      <div className="wrap">
        <SectionTitle id={`${id}-title`} title={title} />
        {children}
      </div>
    </section>
  )
}
