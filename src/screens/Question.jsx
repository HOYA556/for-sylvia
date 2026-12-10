import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FloatingHearts from '../components/FloatingHearts.jsx'

const NO_TEXTS = ['No', 'Are you sure?', 'Really sure?', 'Think again!', 'Pretty please? 🥺', "You're breaking my heart 💔"]
const MARGIN = 14

export default function Question() {
  const navigate = useNavigate()
  const [tries, setTries] = useState(0)
  const [pos, setPos] = useState(null) // null = sits next to Yes until first try
  const noRef = useRef(null)
  const yesRef = useRef(null)
  const titleRef = useRef(null)

  const lastRun = useRef(0)
  const runAway = useCallback((e) => {
    if (e) {
      if (e.cancelable) e.preventDefault()
      e.stopPropagation()
    }
    // pointerdown, mouseenter and click can all fire for one attempt; count it once.
    const now = Date.now()
    if (now - lastRun.current < 400) return
    lastRun.current = now
    setTries((t) => t + 1)
  }, [])

  // After the text/size changes, measure and jump to a random free spot.
  useEffect(() => {
    if (tries === 0) return
    const no = noRef.current
    const yes = yesRef.current
    if (!no) return
    const vw = window.innerWidth
    const vh = window.innerHeight
    const w = no.offsetWidth
    const h = no.offsetHeight
    const avoid = [yes, titleRef.current].filter(Boolean).map((el) => el.getBoundingClientRect())
    const cur = no.getBoundingClientRect()
    let best = null
    for (let i = 0; i < 40; i++) {
      const left = MARGIN + Math.random() * Math.max(1, vw - w - MARGIN * 2)
      const top = MARGIN + 40 + Math.random() * Math.max(1, vh - h - MARGIN * 2 - 40)
      const pad = 12
      const hitsYes = avoid.some((y) => left < y.right + pad && left + w > y.left - pad && top < y.bottom + pad && top + h > y.top - pad)
      const farEnough = Math.hypot(left - cur.left, top - cur.top) > Math.min(vw, vh) * 0.25
      if (!hitsYes && farEnough) {
        best = { left, top }
        break
      }
      if (!hitsYes && !best) best = { left, top }
    }
    if (best) setPos(best)
  }, [tries])

  const noText = NO_TEXTS[Math.min(tries, NO_TEXTS.length - 1)]
  const yesScale = Math.min(1 + tries * 0.28, 2.4)

  return (
    <main className="page page--pink">
      <FloatingHearts count={10} />
      <div className="stack">
        <div className="big-emoji pop-in" aria-hidden="true">{tries >= 4 ? '🥺' : '💌'}</div>
        <h1 ref={titleRef} className="title title--question fade-up" style={{ animationDelay: '.15s' }}>
          <span className="q-line">Sylvia, I love you 💕</span>
          <span className="q-line q-line--ask">Do you love me too?</span>
        </h1>
        <div className="answers fade-up" style={{ animationDelay: '.4s' }}>
          <button
            ref={yesRef}
            className="btn btn--yes"
            style={{ '--grow': yesScale }}
            onClick={() => navigate('/yay')}
          >
            Yes 💖
          </button>
          {pos === null && (
            <button
              ref={noRef}
              className="btn btn--no"
              onPointerDown={runAway}
              onMouseEnter={runAway}
              onClick={runAway}
            >
              {noText}
            </button>
          )}
        </div>
      </div>
      {pos !== null && (
        <button
          ref={noRef}
          className="btn btn--no btn--no-loose"
          style={{ left: pos.left, top: pos.top }}
          onPointerDown={runAway}
          onMouseEnter={runAway}
          onClick={runAway}
        >
          {noText}
        </button>
      )}
    </main>
  )
}
