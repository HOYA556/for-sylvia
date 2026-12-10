import { useNavigate } from 'react-router-dom'
import Bunny from '../components/Bunny.jsx'
import FloatingHearts from '../components/FloatingHearts.jsx'

export default function Intro() {
  const navigate = useNavigate()
  return (
    <main className="page page--pink">
      <FloatingHearts count={12} />
      <div className="stack">
        <div className="bunny-wrap pop-in">
          <Bunny size={180} />
        </div>
        <h1 className="title fade-up" style={{ animationDelay: '.25s' }}>
          Hi Sylvia 💕
        </h1>
        <p className="subtitle fade-up" style={{ animationDelay: '.55s' }}>
          I have a question for you...
        </p>
        <button className="btn btn--pink fade-up" style={{ animationDelay: '.9s' }} onClick={() => navigate('/question')}>
          Tap to continue
        </button>
      </div>
    </main>
  )
}
