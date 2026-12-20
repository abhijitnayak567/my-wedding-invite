import { useEffect, useRef, useState } from 'react'
import { AlponaMandala, GendaToran, Mangalghat, ToporMukutEmblem } from './bengali-art/BengaliMotifs'
import { CountdownTimer } from './CountdownTimer'

export function HeroSection({ copy, countdownCopy, lang }) {
  const namesRef = useRef(null)
  const groomRef = useRef(null)
  const ampRef = useRef(null)
  const brideRef = useRef(null)
  const [isStacked, setIsStacked] = useState(false)

  useEffect(() => {
    const container = namesRef.current
    const groomEl = groomRef.current
    const ampEl = ampRef.current
    const brideEl = brideRef.current
    if (!container || !groomEl || !ampEl || !brideEl) return undefined

    let cancelled = false

    const checkFit = () => {
      if (cancelled) return
      const rootFontSize =
        parseFloat(window.getComputedStyle(document.documentElement).fontSize) || 16
      const rowGapPx = rootFontSize * 0.95
      const neededWidth =
        groomEl.getBoundingClientRect().width +
        ampEl.getBoundingClientRect().width +
        brideEl.getBoundingClientRect().width +
        rowGapPx * 2

      setIsStacked(neededWidth > container.clientWidth - 2)
    }

    checkFit()

    let observer
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(checkFit)
      observer.observe(container)
    }
    window.addEventListener('resize', checkFit)

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(checkFit)
    }

    return () => {
      cancelled = true
      observer?.disconnect()
      window.removeEventListener('resize', checkFit)
    }
  }, [lang, copy.groomName, copy.ampersand, copy.brideName])

  return (
    <section id="hero" className="hero-section">
      {/* Decorative hanging marigold toran */}
      <GendaToran className="hero-toran" />

      {/* Rotating background Alpona mandala */}
      <div className="hero-mandala-backdrop">
        <AlponaMandala size={620} opacity={0.14} />
      </div>

      <div className="hero-content">
        <div className="hero-invocation-row">
          <Mangalghat size={52} className="hero-ghat" />
          <p className="hero-invocation">{copy.invocation}</p>
          <Mangalghat size={52} className="hero-ghat" />
        </div>

        <p className="hero-mantra">{copy.mantra}</p>
        <p className="hero-eyebrow">{copy.eyebrow}</p>

        <div className="hero-emblem-wrap">
          <ToporMukutEmblem size={112} />
        </div>

        <h1
          ref={namesRef}
          className={`hero-names ${isStacked ? 'hero-names--stacked' : ''}`}
        >
          <span ref={groomRef} className="hero-name-groom">{copy.groomName}</span>
          <span ref={ampRef} className="hero-ampersand">{copy.ampersand}</span>
          <span ref={brideRef} className="hero-name-bride">{copy.brideName}</span>
        </h1>

        <div className="hero-dates-pill">
          <span>{copy.datesSummary}</span>
        </div>

        <CountdownTimer copy={countdownCopy} lang={lang} />

        <div className="hero-cta-group">
          <a href="#invitation" className="btn-royal-primary">
            {copy.ctaPrimary}
          </a>
          <a href="#venue" className="btn-royal-secondary">
            {copy.ctaSecondary}
          </a>
        </div>

        <a href="#couple-families" className="hero-scroll-cue">
          <span>{copy.scrollCue}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M6 13l6 6 6-6" />
          </svg>
        </a>
      </div>
    </section>
  )
}
