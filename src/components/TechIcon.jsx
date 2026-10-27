// Brand logos come from Simple Icons (bundled locally). Very dark brand colours would
// disappear on the night background, so they fall back to a light grey.
function readableColor(hex) {
  const n = parseInt(hex, 16)
  const r = (n >> 16) & 255
  const g = (n >> 8) & 255
  const b = n & 255
  const luminance = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
  return luminance < 0.28 ? '#E6EBF2' : `#${hex}`
}

const glyphs = {
  database: (
    <>
      <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
      <path d="M5 5.5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" />
      <path d="M5 11.5v6c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5v-6" />
    </>
  ),
  vector: (
    <>
      <circle cx="5" cy="17" r="1.6" />
      <circle cx="12" cy="7" r="1.6" />
      <circle cx="19" cy="14" r="1.6" />
      <circle cx="9" cy="12" r="1.6" />
      <path d="M5 17 9 12l3-5 7 7" strokeDasharray="2 2" />
    </>
  ),
  rag: (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v4h4M9 11h6M9 14.5h6M9 18h3" />
    </>
  ),
  spark: <path d="M12 3c.6 4.2 2.8 6.4 7 7-4.2.6-6.4 2.8-7 7-.6-4.2-2.8-6.4-7-7 4.2-.6 6.4-2.8 7-7z" />,
  server: (
    <>
      <rect x="4" y="4" width="16" height="6.5" rx="1" />
      <rect x="4" y="13.5" width="16" height="6.5" rx="1" />
      <path d="M8 7.2h.01M8 16.7h.01" strokeWidth="2.6" strokeLinecap="round" />
    </>
  ),
  api: <path d="M8 6 3 12l5 6M16 6l5 6-5 6M13.5 4l-3 16" />,
  socket: (
    <>
      <path d="M4 9h12l-3-3M20 15H8l3 3" />
    </>
  ),
  cycle: (
    <>
      <path d="M19 12a7 7 0 0 1-12 5M5 12a7 7 0 0 1 12-5" />
      <path d="M17 3v4h-4M7 21v-4h4" />
    </>
  ),
}

export default function TechIcon({ item, size = 22 }) {
  if (item.icon) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={readableColor(item.icon.hex)} aria-hidden="true">
        <path d={item.icon.path} />
      </svg>
    )
  }
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="#2DD4A7"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {glyphs[item.glyph]}
    </svg>
  )
}
