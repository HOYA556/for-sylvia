import { useNavigate } from 'react-router-dom'
import FloatingHearts from '../components/FloatingHearts.jsx'

export default function Yay() {
  const navigate = useNavigate()
  return (
    <main className="page page--pink page--yay">
      <FloatingHearts count={26} confetti />
      <div className="stack">
        <div className="big-heart" aria-hidden="true">
          <svg viewBox="0 0 64 64" width="100%" height="100%">
            <defs>
              <linearGradient id="hg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ff7aa2" />
                <stop offset="1" stopColor="#ff1f5a" />
              </linearGradient>
            </defs>
            <path d="M32 56S6 40 6 22c0-8 6-14 13.5-14C25 8 29.5 11 32 15.5 34.5 11 39 8 44.5 8 52 8 58 14 58 22c0 18-26 34-26 34z" fill="url(#hg)" />
            <path d="M15 20c1-5 4-7 8-7" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity=".75" />
          </svg>
        </div>
        <h1 className="title fade-up" style={{ animationDelay: '.7s' }}>
          Yay!! I knew you'd say yes 💖
        </h1>
        <button className="btn btn--pink fade-up" style={{ animationDelay: '1.6s' }} onClick={() => navigate('/moon')}>
          One more thing… 🌙
        </button>
      </div>
    </main>
  )
}
