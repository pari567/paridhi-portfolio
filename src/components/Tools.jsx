// Small mono labels for tools or skills. Renders nothing for an empty list.
export default function Tools({ items, label, variant = '' }) {
  if (!items?.length) return null
  return (
    <ul className={`tools ${variant}`} aria-label={label}>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}
