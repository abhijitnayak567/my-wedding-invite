import { useReveal } from '../hooks/useReveal'
import { AlponaMandala, ToporMukutEmblem } from './bengali-art/BengaliMotifs'

export function ClosingSection({ copy, onReplayCurtain }) {
  const [sectionRef, isVisible] = useReveal({ threshold: 0.1 })

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer
      id="closing"
      ref={sectionRef}
      className={`closing-section reveal-block ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="closing-mandala-bg">
        <AlponaMandala size={380} opacity={0.14} />
      </div>

      <div className="closing-card">
        <ToporMukutEmblem size={96} className="closing-emblem" />

        <p className="closing-blessing">{copy.blessing}</p>
        <h2 className="closing-title">{copy.title}</h2>
        <p className="closing-message">{copy.message}</p>

        <div className="closing-signoff">
          <span className="signoff-label">{copy.signOffLabel}</span>
          <strong className="signoff-hosts">{copy.hosts}</strong>
        </div>

        <div className="closing-actions">
          <button type="button" className="btn-royal-secondary" onClick={scrollToTop}>
            {copy.backToTop}
          </button>
          <button type="button" className="btn-royal-primary" onClick={onReplayCurtain}>
            {copy.replayCurtain}
          </button>
        </div>
      </div>

      <div className="closing-footer-strip">
        <span>✦ {copy.footerNote} ✦</span>
      </div>
    </footer>
  )
}
