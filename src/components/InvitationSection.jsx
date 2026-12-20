import { useReveal } from '../hooks/useReveal'
import { AlponaMandala, Mangalghat } from './bengali-art/BengaliMotifs'

function downloadIcsFile(event) {
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Abhijit & Amrita Wedding//EN',
    'BEGIN:VEVENT',
    `UID:${event.id}-2027@abhijit-amrita-wedding`,
    `DTSTART;TZID=Asia/Kolkata:${event.calendarStart}`,
    `DTEND;TZID=Asia/Kolkata:${event.calendarEnd}`,
    `SUMMARY:${event.calendarTitle}`,
    `LOCATION:${event.calendarLocation}`,
    `DESCRIPTION:${event.bengaliDate} (${event.englishDate})`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `${event.id}-abhijit-amrita.ics`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}

export function InvitationSection({ copy }) {
  const [sectionRef, isVisible] = useReveal({ threshold: 0.08 })

  return (
    <section
      id="invitation"
      ref={sectionRef}
      className={`section-shell reveal-block ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="section-header">
        <span className="section-tag">{copy.sectionTag}</span>
        <h2 className="section-title">{copy.sectionTitle}</h2>
      </div>

      {/* Ornate Traditional Bengali Patrika Scroll Card */}
      <div className="patrika-card">
        <div className="patrika-watermark">
          <AlponaMandala size={420} opacity={0.08} />
        </div>

        <div className="patrika-top-emblem">
          <Mangalghat size={76} />
        </div>

        <div className="patrika-letter">
          <p className="patrika-salutation">{copy.salutation}</p>
          {copy.paragraphs.map((paragraph, index) => (
            <p key={index} className="patrika-paragraph">
              {paragraph}
            </p>
          ))}
        </div>

        <div className="patrika-gold-rule" aria-hidden="true">
          <span>❦</span>
        </div>

        <h3 className="events-heading">{copy.eventsTitle}</h3>

        <div className="events-grid">
          {copy.events.map((event) => (
            <article key={event.id} className="event-card">
              <span className="event-badge">{event.badge}</span>
              <h4 className="event-title">{event.title}</h4>

              <div className="event-dates">
                <p className="event-bengali-date">{event.bengaliDate}</p>
                <p className="event-english-date">{event.englishDate}</p>
                <p className="event-time">{event.time}</p>
              </div>

              <ul className="event-highlights">
                {event.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <button
                type="button"
                className="btn-calendar"
                onClick={() => downloadIcsFile(event)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                <span>{copy.addToCalendar}</span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
