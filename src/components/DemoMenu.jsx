import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const screens = [
  { path: '/', label: '1 · Intro' },
  { path: '/question', label: '2 · The Question' },
  { path: '/yay', label: '3 · The Heart' },
  { path: '/moon', label: '4 · To the moon' },
]

// Tiny, nearly invisible dot in the top-left corner.
export default function DemoMenu() {
  const [open, setOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()
  const night = location.pathname === '/moon'

  useEffect(() => setOpen(false), [location.pathname])

  return (
    <>
      <button className={`demo-dot ${night ? 'demo-dot--night' : ''}`} onClick={() => setOpen(true)} aria-label="Demo menu" />
      {open && (
        <div className="demo-backdrop" onClick={() => setOpen(false)}>
          <div className="demo-menu" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Demo menu">
            <div className="demo-menu__title">Jump to</div>
            {screens.map((s) => (
              <button
                key={s.path}
                className={`demo-menu__item ${location.pathname === s.path ? 'is-current' : ''}`}
                onClick={() => navigate(s.path)}
              >
                {s.label}
              </button>
            ))}
            <button className="demo-menu__reset" onClick={() => { setOpen(false); navigate('/', { replace: true }) }}>
              ↺ Reset to Intro
            </button>
            <button className="demo-menu__close" onClick={() => setOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  )
}
