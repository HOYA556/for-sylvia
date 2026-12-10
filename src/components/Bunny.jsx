// A soft, plush-style bunny with long floppy ears, hugging a heart. Drawn in SVG.
export default function Bunny({ size = 190 }) {
  const fur = '#f1e6d6'
  const shade = '#e3d3bd'
  const ear = '#f7c9d0'
  return (
    <svg className="bunny" width={size} height={size * 1.1} viewBox="0 0 200 220" role="img" aria-label="A cute plush bunny hugging a heart">
      {/* body */}
      <ellipse cx="100" cy="168" rx="50" ry="44" fill={fur} />
      <ellipse cx="100" cy="176" rx="34" ry="30" fill="#f8efe3" />
      {/* feet */}
      <ellipse cx="72" cy="206" rx="20" ry="11" fill={shade} />
      <ellipse cx="128" cy="206" rx="20" ry="11" fill={shade} />
      <ellipse cx="72" cy="207" rx="10" ry="5.5" fill={ear} opacity=".8" />
      <ellipse cx="128" cy="207" rx="10" ry="5.5" fill={ear} opacity=".8" />

      {/* head */}
      <ellipse cx="100" cy="84" rx="50" ry="46" fill={fur} />

      {/* long floppy ears, hanging down beside the face */}
      <g className="bunny__ear bunny__ear--l">
        <path d="M70 48 C 40 40, 26 80, 30 130 C 32 150, 52 152, 54 132 C 58 100, 62 70, 74 56 Z" fill={fur} stroke={shade} strokeWidth="2" />
        <path d="M66 58 C 46 58, 38 90, 40 126 C 41 138, 50 140, 51 128 C 54 100, 58 76, 68 62 Z" fill={ear} />
      </g>
      <g className="bunny__ear bunny__ear--r">
        <path d="M130 48 C 160 40, 174 80, 170 130 C 168 150, 148 152, 146 132 C 142 100, 138 70, 126 56 Z" fill={fur} stroke={shade} strokeWidth="2" />
        <path d="M134 58 C 154 58, 162 90, 160 126 C 159 138, 150 140, 149 128 C 146 100, 142 76, 132 62 Z" fill={ear} />
      </g>

      {/* face */}
      <g className="bunny__eyes">
        <circle cx="84" cy="86" r="5.5" fill="#2b211c" />
        <circle cx="116" cy="86" r="5.5" fill="#2b211c" />
        <circle cx="85.8" cy="84" r="1.8" fill="#fff" />
        <circle cx="117.8" cy="84" r="1.8" fill="#fff" />
      </g>
      <ellipse cx="74" cy="100" rx="9" ry="5.5" fill="#ff9fb4" opacity=".55" />
      <ellipse cx="126" cy="100" rx="9" ry="5.5" fill="#ff9fb4" opacity=".55" />
      {/* stitched nose + mouth */}
      <path d="M95 96 Q100 93 105 96 Q102 101 100 101 Q98 101 95 96 Z" fill="#e98a9c" />
      <path d="M100 101 V106 M100 106 Q96 110 93 107 M100 106 Q104 110 107 107" stroke="#7a5a4c" strokeWidth="1.8" fill="none" strokeLinecap="round" />

      {/* heart */}
      <g className="bunny__heart">
        <path d="M100 196s-32-18-32-39c0-9.5 6.5-16 15-16 7 0 12.5 4 17 9.5 4.5-5.5 10-9.5 17-9.5 8.5 0 15 6.5 15 16 0 21-32 39-32 39z" fill="#ff3d6e" />
        <path d="M80 152c2-5 6-7 10-7" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity=".7" />
      </g>
      {/* paws hugging the heart */}
      <ellipse cx="68" cy="160" rx="13" ry="11" fill={fur} stroke={shade} strokeWidth="1.5" />
      <ellipse cx="132" cy="160" rx="13" ry="11" fill={fur} stroke={shade} strokeWidth="1.5" />
    </svg>
  )
}
