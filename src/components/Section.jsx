// A full-width band with the section heading. `tone` picks the background:
// 'paper', 'paper-2' or 'cocoa' (dark).
export default function Section({ id, title, tone = 'paper', className = '', children }) {
  const dark = tone === 'cocoa'
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`band ${tone} ${dark ? 'on-dark' : ''} ${className}`}
    >
      <div className="wrap">
        <h2 id={`${id}-title`} className="section-title">
          {title}
        </h2>
        {children}
      </div>
    </section>
  )
}
