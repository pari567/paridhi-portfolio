import { site } from '../../content/site.js'

// The v1 postmark, enlarged, with the word on a bar across the ring so it reads at a glance.
// `wide` makes room for a whole line (the score).
export default function BigPostmark({ id, text, wide = false }) {
  const w = wide ? 250 : 150
  const cx = w / 2
  const ink = 'var(--cherry)'
  const paper = 'var(--paper-2)'
  const small = { fontFamily: 'DM Mono, monospace', fontSize: 8, fontWeight: 500, letterSpacing: 1, fill: ink, textAnchor: 'middle' }
  return (
    <svg className={`big-postmark${wide ? ' wide' : ''}`} viewBox={`0 0 ${w} 108`} aria-hidden="true">
      <defs>
        <path id={`${id}-over`} d={`M${cx - 36} 54a36 36 0 0 1 72 0`} />
        <path id={`${id}-under`} d={`M${cx - 42} 54a42 42 0 0 0 84 0`} />
      </defs>
      <circle cx={cx} cy="54" r="51" fill={paper} fillOpacity=".82" stroke={ink} strokeWidth="3" />
      <circle cx={cx} cy="54" r="30" fill="none" stroke={ink} strokeWidth="1.8" />
      <text {...small}>
        <textPath href={`#${id}-over`} startOffset="50%">
          {site.name.toUpperCase()}
        </textPath>
      </text>
      <text {...small}>
        <textPath href={`#${id}-under`} startOffset="50%">
          {site.inbox.postmarkPlace.toUpperCase()}
        </textPath>
      </text>
      <rect x="3" y="36" width={w - 6} height="36" rx="3" fill={paper} stroke={ink} strokeWidth="3" />
      <text x={cx} y="63.5" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize={wide ? 24 : 27} letterSpacing=".8" fill={ink}>
        {text.toUpperCase()}
      </text>
    </svg>
  )
}
