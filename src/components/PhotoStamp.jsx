// The hero photo as a perforated postage stamp held by a clip.
export default function PhotoStamp({ src, alt }) {
  return (
    <div className="photo-stamp-wrap">
      <div className="photo-stamp">
        <svg className="clip" viewBox="0 0 64 48" aria-hidden="true">
          <path d="M14 22 L22 4 Q32 -2 42 4 L50 22" fill="none" stroke="#c9c2b6" strokeWidth="4" strokeLinecap="round" />
          <path d="M18 22 L25 8 Q32 4 39 8 L46 22" fill="none" stroke="#8e877c" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="4" y="20" width="56" height="26" rx="4" fill="var(--ink)" />
          <rect x="4" y="20" width="56" height="7" rx="3" fill="var(--cocoa-2)" />
        </svg>
        <div className="perf">
          <img src={src} alt={alt} width="620" height="620" fetchPriority="high" />
        </div>
      </div>
    </div>
  )
}
