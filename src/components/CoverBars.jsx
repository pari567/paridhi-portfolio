// The small, still bar chart on a project card. It stretches to fill the space the card gives it.
// rows: as in BarChart. `scale` prints the two ends of the axis when it doesn't start at 0.
export default function CoverBars({ title, summary, caption, rows, min = 0, max, scale = false }) {
  return (
    <figure className="cover-bars">
      <figcaption className="label muted">{title}</figcaption>
      <div className="cover-plot" role="img" aria-label={summary}>
        {rows.map((r) => (
          <div key={r.id} className={r.highlight ? 'cover-row key' : 'cover-row'}>
            <span>{r.label}</span>
            <span>{r.display}</span>
            <i style={{ width: `${((r.value - min) / (max - min)) * 100}%` }} />
          </div>
        ))}
        {scale && (
          <div className="cover-scale">
            <span>{min}</span>
            <span>{max}</span>
          </div>
        )}
      </div>
      {caption && <p className="cover-caption">{caption}</p>}
    </figure>
  )
}
