import { PHOTO_SIZES } from './photoSizes.js'

// The hero photo as a perforated postage stamp held by a clip, with a small caption.
// `ref` points at the tilting part (used by the photo tilt small touch).
export default function PhotoStamp({ src, small, alt, caption, ref }) {
  return (
    <div className="photo-stamp-wrap">
      <div className="photo-stamp" ref={ref}>
        <svg className="clip" viewBox="0 0 64 48" aria-hidden="true">
          <path d="M14 22 L22 4 Q32 -2 42 4 L50 22" fill="none" stroke="#c9c2b6" strokeWidth="4" strokeLinecap="round" />
          <path d="M18 22 L25 8 Q32 4 39 8 L46 22" fill="none" stroke="#8e877c" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="4" y="20" width="56" height="26" rx="4" fill="var(--ink)" />
          <rect x="4" y="20" width="56" height="7" rx="3" fill="var(--cocoa-2)" />
        </svg>
        <figure className="perf">
          <img src={src} srcSet={`${small} 640w, ${src} 864w`} sizes={PHOTO_SIZES} alt={alt} width="864" height="864" fetchPriority="high" />
          {caption && <figcaption className="photo-caption label">{caption}</figcaption>}
        </figure>
      </div>
    </div>
  )
}
