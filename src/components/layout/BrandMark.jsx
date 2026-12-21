// Logo: "W" como malla de elementos finitos (barras + nodos).
export default function BrandMark({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 64 64" className={`shrink-0 ${className}`} fill="none" aria-hidden="true">
      <rect x="1.5" y="1.5" width="61" height="61" rx="10" fill="#131A24" stroke="#1C2636" strokeWidth="2" />
      <path
        d="M10 16 32 26 54 16M22 48h20M10 16l12 32M32 26 22 48M32 26l10 22M54 16 42 48"
        stroke="#0284C7"
        strokeWidth="1.4"
        opacity=".75"
      />
      <path
        d="M10 16 22 48 32 26 42 48 54 16"
        stroke="#38BDF8"
        strokeWidth="3.4"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <g fill="#14B8A6">
        <circle cx="10" cy="16" r="3" />
        <circle cx="22" cy="48" r="3" />
        <circle cx="32" cy="26" r="3" />
        <circle cx="42" cy="48" r="3" />
        <circle cx="54" cy="16" r="3" />
      </g>
    </svg>
  )
}
