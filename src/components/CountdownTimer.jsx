import { formatDigits } from '../data/weddingData'
import { useCountdown } from '../hooks/useCountdown'

export function CountdownTimer({ copy, lang }) {
  const { phase, days, hours, minutes, seconds } = useCountdown()

  const units = [
    { key: 'days', value: days, label: copy.days },
    { key: 'hours', value: hours, label: copy.hours },
    { key: 'minutes', value: minutes, label: copy.minutes },
    { key: 'seconds', value: seconds, label: copy.seconds },
  ]

  return (
    <div className="countdown-card" aria-live="polite">
      <div className="countdown-header">
        <span className="countdown-sparkle" aria-hidden="true">✦</span>
        <h2 className="countdown-title">{copy.title}</h2>
        <span className="countdown-sparkle" aria-hidden="true">✦</span>
      </div>
      <p className="countdown-subtitle">{copy.subtitle}</p>

      {phase === 'before_wedding' ? (
        <div className="countdown-grid">
          {units.map((unit) => (
            <div key={unit.key} className="countdown-unit">
              <div className="countdown-value-box">
                <span className="countdown-value">
                  {formatDigits(unit.value, lang, unit.key === 'days' ? 1 : 2)}
                </span>
              </div>
              <span className="countdown-label">{unit.label}</span>
            </div>
          ))}
        </div>
      ) : (
        <div className="countdown-status-banner">
          {phase === 'wedding_day' && copy.celebratingWedding}
          {phase === 'before_or_on_reception' && copy.celebratingReception}
          {phase === 'completed' && copy.celebrated}
        </div>
      )}

      <p className="countdown-reception-note">{copy.receptionNote}</p>
    </div>
  )
}
