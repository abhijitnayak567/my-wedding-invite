import { VENUE_CONFIG } from "../data/weddingData";
import { useReveal } from "../hooks/useReveal";

export function VenueSection({ copy }) {
  const [sectionRef, isVisible] = useReveal({ threshold: 0.01 });

  return (
    <section
      id="venue"
      ref={sectionRef}
      className={`section-shell reveal-block ${isVisible ? "is-visible" : ""}`}
    >
      <div className="section-header">
        <span className="section-tag">{copy.sectionTag}</span>
        <h2 className="section-title">{copy.sectionTitle}</h2>
      </div>

      <div className="venue-layout">
        <div className="venue-info-card">
          <div className="venue-title-block">
            <span className="venue-pill">{copy.venueTag}</span>
            <h3 className="venue-name">{copy.venueName}</h3>
            <p className="venue-date-reminder">{copy.dateReminder}</p>
          </div>

          <div className="venue-address-box">
            <span className="venue-label">{copy.addressLabel}</span>
            <p className="venue-address">{copy.address}</p>
          </div>

          <div className="venue-directions">
            <h4 className="directions-title">{copy.directionsTitle}</h4>
            <ul className="directions-list">
              {copy.directions.map((dir) => (
                <li key={dir.mode} className="direction-item">
                  <span className="direction-mode">{dir.mode}</span>
                  <p className="direction-detail">{dir.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <a
            href={VENUE_CONFIG.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-royal-primary venue-map-cta"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 21s-6-5.686-6-11a6 6 0 1 1 12 0c0 5.314-6 11-6 11z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <span>{copy.openMap}</span>
          </a>
        </div>

        <div className="venue-map-frame">
          <iframe
            title={copy.mapTitle}
            src={VENUE_CONFIG.mapEmbedUrl}
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  );
}
