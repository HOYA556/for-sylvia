import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'

const LINES = [
  { text: 'Sylvia,', cls: 'moon-line--name' },
  { text: 'I love you to the moon 🌙' },
  { text: 'and back,' },
  { text: 'and around the stars a million times ✨' },
  { text: '— Matthew', cls: 'moon-line--sign' },
]

export default function Moon() {
  const navigate = useNavigate()
  const stars = useMemo(
    () =>
      Array.from({ length: 90 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() < 0.15 ? 3 + Math.random() * 2 : 1 + Math.random() * 2,
        delay: Math.random() * 4,
        duration: 1.8 + Math.random() * 2.5,
      })),
    [],
  )

  return (
    <main className="page page--night">
      <div className="stars" aria-hidden="true">
        {stars.map((s) => (
          <span
            key={s.id}
            className="star"
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: s.size,
              height: s.size,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
        <span className="shooting-star" />
      </div>

      <div className="moon" aria-hidden="true">
        <span className="moon__crater moon__crater--1" />
        <span className="moon__crater moon__crater--2" />
        <span className="moon__crater moon__crater--3" />
      </div>

      <div className="rocket" aria-hidden="true">
        <span className="rocket__body">🚀</span>
        <span className="rocket__trail">💖</span>
      </div>

      <div className="moon-text">
        {LINES.map((l, i) => (
          <p key={l.text} className={`moon-line ${l.cls || ''}`} style={{ animationDelay: `${2.6 + i * 1.3}s` }}>
            {l.text}
          </p>
        ))}
        <button
          className="btn btn--gold moon-replay"
          style={{ animationDelay: `${2.6 + LINES.length * 1.3 + 0.4}s` }}
          onClick={() => navigate('/', { replace: true })}
        >
          Replay 💕
        </button>
      </div>
    </main>
  )
}
