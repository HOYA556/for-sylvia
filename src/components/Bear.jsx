// A little bear hugging a heart, drawn in SVG.
export default function Bear({ size = 180 }) {
  return (
    <svg className="bear" width={size} height={size} viewBox="0 0 200 200" aria-label="A cute bear holding a heart" role="img">
      {/* ears */}
      <circle cx="52" cy="48" r="24" fill="#c98b5e" />
      <circle cx="148" cy="48" r="24" fill="#c98b5e" />
      <circle cx="52" cy="48" r="13" fill="#f6c6b0" />
      <circle cx="148" cy="48" r="13" fill="#f6c6b0" />
      {/* body */}
      <ellipse cx="100" cy="158" rx="58" ry="40" fill="#c98b5e" />
      {/* head */}
      <circle cx="100" cy="88" r="58" fill="#d99c6c" />
      {/* eyes */}
      <g className="bear__eyes">
        <ellipse cx="78" cy="82" rx="6.5" ry="8" fill="#3a2418" />
        <ellipse cx="122" cy="82" rx="6.5" ry="8" fill="#3a2418" />
        <circle cx="80" cy="79" r="2.2" fill="#fff" />
        <circle cx="124" cy="79" r="2.2" fill="#fff" />
      </g>
      {/* blush */}
      <ellipse cx="66" cy="102" rx="10" ry="6" fill="#ff8fa8" opacity=".7" />
      <ellipse cx="134" cy="102" rx="10" ry="6" fill="#ff8fa8" opacity=".7" />
      {/* snout */}
      <ellipse cx="100" cy="106" rx="20" ry="15" fill="#f3d2b8" />
      <ellipse cx="100" cy="99" rx="7" ry="5" fill="#3a2418" />
      <path d="M93 110 Q100 116 107 110" stroke="#3a2418" strokeWidth="3" fill="none" strokeLinecap="round" />
      {/* heart */}
      <g className="bear__heart">
        <path d="M100 186s-34-19-34-41c0-10 7-17 16-17 7 0 13 4 18 10 5-6 11-10 18-10 9 0 16 7 16 17 0 22-34 41-34 41z" fill="#ff3d6e" />
        <path d="M80 140c2-5 6-7 10-7" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".7" />
      </g>
      {/* paws */}
      <ellipse cx="66" cy="150" rx="14" ry="12" fill="#c98b5e" />
      <ellipse cx="134" cy="150" rx="14" ry="12" fill="#c98b5e" />
    </svg>
  )
}
