// The red circular postmark that sits on the selected experience stamp.
// `center` is the word across the middle (the initials unless something else is given).
export default function Postmark({ id, place, center = 'PB' }) {
  const pathId = `postmark-path-${id}`
  return (
    <svg className="postmark" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <path id={pathId} d="M50 50 m-34 0 a34 34 0 1 1 68 0 a34 34 0 1 1 -68 0" />
      </defs>
      {/* A thin paper halo keeps the red mark readable on any stamp colour, even the red one. */}
      <circle cx="50" cy="50" r="44" fill="none" stroke="var(--paper)" strokeWidth="6" opacity=".85" />
      <circle cx="50" cy="50" r="26" fill="none" stroke="var(--paper)" strokeWidth="5" opacity=".85" />
      <circle cx="50" cy="50" r="44" fill="none" stroke="var(--cherry)" strokeWidth="3" />
      <circle cx="50" cy="50" r="26" fill="none" stroke="var(--cherry)" strokeWidth="2" />
      <text fontFamily="DM Mono, monospace" fontSize="10" letterSpacing="2" fill="var(--cherry)" stroke="var(--paper)" strokeWidth="2.5" paintOrder="stroke" strokeLinejoin="round">
        <textPath href={`#${pathId}`}>{`${place.toUpperCase()} · ${place.toUpperCase()} ·`}</textPath>
      </text>
      <text x="50" y="55" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize={center.length > 2 ? 12 : 15} fill="var(--cherry)" stroke="var(--paper)" strokeWidth="2.5" paintOrder="stroke">
        {center}
      </text>
    </svg>
  )
}
