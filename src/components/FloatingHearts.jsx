import { useMemo } from 'react'

const HEARTS = ['💕', '💖', '💗', '💘', '❤️', '🩷']

// Soft hearts drifting up in the background.
export default function FloatingHearts({ count = 14, confetti = false }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * (confetti ? 2.5 : 8),
        duration: (confetti ? 3.5 : 7) + Math.random() * 4,
        size: 16 + Math.random() * (confetti ? 22 : 16),
        drift: (Math.random() - 0.5) * 80,
        glyph: HEARTS[i % HEARTS.length],
      })),
    [count, confetti],
  )
  const bits = useMemo(
    () =>
      confetti
        ? Array.from({ length: 60 }, (_, i) => ({
            id: i,
            left: Math.random() * 100,
            delay: Math.random() * 1.2,
            duration: 2.6 + Math.random() * 2,
            color: ['#ff3d6e', '#ff8fb1', '#ffd166', '#ffffff', '#c77dff', '#ff5c8a'][i % 6],
            w: 6 + Math.random() * 6,
            h: 8 + Math.random() * 10,
            spin: (Math.random() > 0.5 ? 1 : -1) * (360 + Math.random() * 540),
            drift: (Math.random() - 0.5) * 140,
          }))
        : [],
    [confetti],
  )

  return (
    <div className="floaters" aria-hidden="true">
      {items.map((h) => (
        <span
          key={h.id}
          className="floater"
          style={{
            left: `${h.left}%`,
            fontSize: h.size,
            animationDelay: `${h.delay}s`,
            animationDuration: `${h.duration}s`,
            '--drift': `${h.drift}px`,
          }}
        >
          {h.glyph}
        </span>
      ))}
      {bits.map((b) => (
        <span
          key={`c${b.id}`}
          className="confetti"
          style={{
            left: `${b.left}%`,
            width: b.w,
            height: b.h,
            background: b.color,
            animationDelay: `${b.delay}s`,
            animationDuration: `${b.duration}s`,
            '--drift': `${b.drift}px`,
            '--spin': `${b.spin}deg`,
          }}
        />
      ))}
    </div>
  )
}
