// Line icons for the experience stamps (drawn after the v1 prototype).
const paths = {
  stethoscope: (
    <>
      <path d="M10 10v12a10 10 0 0 0 20 0V10" />
      <circle cx="10" cy="9" r="2.5" />
      <circle cx="30" cy="9" r="2.5" />
      <path d="M20 32v3a8 8 0 0 0 16 0v-5" />
      <circle cx="36" cy="26" r="4.5" />
    </>
  ),
  chat: (
    <>
      <path d="M8 12h24a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H20l-8 7v-7H8a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4Z" />
      <path d="M14 21h.01M20 21h.01M26 21h.01" strokeWidth="4" />
      <path d="M40 6l1.5 3.5L45 11l-3.5 1.5L40 16l-1.5-3.5L35 11l3.5-1.5Z" fill="currentColor" />
    </>
  ),
  blocks: (
    <>
      <rect x="6" y="26" width="12" height="12" />
      <rect x="18" y="14" width="12" height="12" />
      <rect x="30" y="26" width="12" height="12" />
      <path d="M10 33h4M22 20h4M34 33h4" />
    </>
  ),
  apple: (
    <>
      <path d="M24 14c-6-6-16-3-16 7 0 11 9 19 16 19s16-8 16-19c0-10-10-13-16-7Z" />
      <path d="M24 14c0-4 2-7 6-8" />
      <path d="M16 24c0-3 2-5 4-6" />
    </>
  ),
  store: (
    <>
      <path d="M6 18 10 8h28l4 10" />
      <path d="M6 18c0 3 3 5 6 5s6-2 6-5c0 3 3 5 6 5s6-2 6-5c0 3 3 5 6 5s6-2 6-5" />
      <path d="M9 23v17h30V23" />
      <path d="M20 40V30h8v10" />
    </>
  ),
}

export default function StampIcon({ name }) {
  if (!paths[name]) return null
  return (
    <svg
      className="stamp-icon"
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  )
}
