import { useCallback, useEffect, useRef, useState } from 'react'
import { AlponaMandala, Mangalghat } from './bengali-art/BengaliMotifs'

/**
 * Full-screen theatrical velvet wedding curtains.
 * Opens smoothly when the user taps, clicks, scrolls down, swipes up, or presses Enter/Space.
 */
export function CurtainIntro({ onOpen, copy, lang, onToggleLang }) {
  const [isOpening, setIsOpening] = useState(false)
  const touchStartY = useRef(null)
  const triggeredRef = useRef(false)

  const triggerOpen = useCallback(() => {
    if (triggeredRef.current) return
    triggeredRef.current = true
    setIsOpening(true)
    window.setTimeout(() => {
      onOpen()
    }, 1150)
  }, [onOpen])

  useEffect(() => {
    const handleWheel = (e) => {
      if (Math.abs(e.deltaY) > 12) {
        triggerOpen()
      }
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault()
        triggerOpen()
      }
    }

    window.addEventListener('wheel', handleWheel, { passive: true })
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('wheel', handleWheel)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [triggerOpen])

  const handleTouchStart = (e) => {
    touchStartY.current = e.touches[0].clientY
  }

  const handleTouchMove = (e) => {
    if (touchStartY.current === null) return
    const delta = Math.abs(touchStartY.current - e.touches[0].clientY)
    if (delta > 20) {
      triggerOpen()
    }
  }

  return (
    <div
      className={`curtain-overlay ${isOpening ? 'curtain-opening' : ''}`}
      onClick={triggerOpen}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      role="dialog"
      aria-modal="true"
      aria-label={copy.subTitle}
    >
      {/* Top golden rod & pelmet valence */}
      <div className="curtain-pelmet" aria-hidden="true">
        <div className="curtain-pelmet-scallops" />
      </div>

      {/* Left Velvet Drape */}
      <div className="curtain-panel curtain-left" aria-hidden="true">
        <div className="curtain-pleats" />
        <div className="curtain-zari-edge" />
        <div className="curtain-tassel curtain-tassel-left" />
      </div>

      {/* Right Velvet Drape */}
      <div className="curtain-panel curtain-right" aria-hidden="true">
        <div className="curtain-pleats" />
        <div className="curtain-zari-edge" />
        <div className="curtain-tassel curtain-tassel-right" />
      </div>

      {/* Language toggle available even before curtains part */}
      <div
        className="curtain-lang-wrap"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="lang-pill"
          onClick={onToggleLang}
          aria-label="Toggle language"
        >
          <span className={lang === 'bn' ? 'active' : ''}>বাংলা</span>
          <span className="lang-sep">|</span>
          <span className={lang === 'en' ? 'active' : ''}>EN</span>
        </button>
      </div>

      {/* Central Royal Seal & Prompt */}
      <div className="curtain-center-card">
        <div className="curtain-mandala-bg">
          <AlponaMandala size={340} opacity={0.35} />
        </div>

        <p className="curtain-invocation">{copy.invocation}</p>

        <div className="curtain-crest">
          <Mangalghat size={72} />
        </div>

        <span className="curtain-subtitle">{copy.subTitle}</span>
        <h1 className="curtain-couple">{copy.couple}</h1>
        <p className="curtain-date">{copy.dateLine}</p>

        <button
          type="button"
          className="curtain-cta-btn"
          onClick={(e) => {
            e.stopPropagation()
            triggerOpen()
          }}
        >
          <span>{copy.button}</span>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>

        <div className="curtain-hint">
          <span className="curtain-hint-dot" />
          <span>{copy.hint}</span>
        </div>
      </div>
    </div>
  )
}
