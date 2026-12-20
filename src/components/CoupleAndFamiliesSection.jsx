import { useEffect, useState } from "react";
import { PHOTOS } from "../data/weddingData";
import { useReveal } from "../hooks/useReveal";
import { AlponaDivider, KuloPaanCrest } from "./bengali-art/BengaliMotifs";

function CornerFiligree() {
  return (
    <>
      <span className="frame-corner frame-corner-tl" aria-hidden="true" />
      <span className="frame-corner frame-corner-tr" aria-hidden="true" />
      <span className="frame-corner frame-corner-bl" aria-hidden="true" />
      <span className="frame-corner frame-corner-br" aria-hidden="true" />
    </>
  );
}

export function CoupleAndFamiliesSection({ copy }) {
  const [sectionRef, isVisible] = useReveal({ threshold: 0.08 });
  const [lightbox, setLightbox] = useState(null);

  useEffect(() => {
    if (!lightbox) return undefined;
    const handleEsc = (e) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [lightbox]);

  const openPhoto = (src, title, subtitle) => {
    setLightbox({ src, title, subtitle });
  };

  return (
    <section
      id="couple-families"
      ref={sectionRef}
      className={`section-shell reveal-block ${isVisible ? "is-visible" : ""}`}
    >
      <div className="section-header">
        <span className="section-tag">{copy.sectionTag}</span>
        <h2 className="section-title">{copy.sectionTitle}</h2>
        <p className="section-subtitle">{copy.sectionSubtitle}</p>
        <p className="zoom-hint-label">{copy.zoomHint}</p>
      </div>

      {/* Featured Together Portrait */}
      <div className="together-feature-card">
        <CornerFiligree />
        <button
          type="button"
          className="photo-trigger together-photo-wrap"
          onClick={() =>
            openPhoto(PHOTOS.couple, copy.togetherTitle, copy.togetherCaption)
          }
        >
          <img
            src={PHOTOS.couple}
            alt={copy.togetherTitle}
            className="portrait-img"
            loading="lazy"
          />
          <span className="photo-badge">{copy.togetherBadge}</span>
        </button>

        <div className="together-copy">
          <KuloPaanCrest size={72} className="together-crest" />
          <h3 className="together-title">{copy.togetherTitle}</h3>
          <p className="together-caption">{copy.togetherCaption}</p>
        </div>
      </div>

      {/* Groom & Bride Individual Cards */}
      <div className="couple-grid">
        <article className="person-card">
          <CornerFiligree />
          <button
            type="button"
            className="photo-trigger square-photo-wrap"
            onClick={() =>
              openPhoto(PHOTOS.groom, copy.groomName, copy.groomDesc)
            }
          >
            <img
              src={PHOTOS.groom}
              alt={copy.groomName}
              className="portrait-img"
              loading="lazy"
            />
          </button>
          <div className="person-body">
            <span className="person-role">{copy.groomRole}</span>
            <h3 className="person-name">{copy.groomName}</h3>
            <p className="person-desc">{copy.groomDesc}</p>
          </div>
        </article>

        <article className="person-card">
          <CornerFiligree />
          <button
            type="button"
            className="photo-trigger square-photo-wrap"
            onClick={() =>
              openPhoto(PHOTOS.bride, copy.brideName, copy.brideDesc)
            }
          >
            <img
              src={PHOTOS.bride}
              alt={copy.brideName}
              className="portrait-img"
              loading="lazy"
            />
          </button>
          <div className="person-body">
            <span className="person-role">{copy.brideRole}</span>
            <h3 className="person-name">{copy.brideName}</h3>
            <p className="person-desc">{copy.brideDesc}</p>
          </div>
        </article>
      </div>

      <AlponaDivider />

      {/* Two Family Portraits */}
      <div className="families-block">
        <h3 className="families-heading">{copy.familiesHeading}</h3>

        <div className="families-grid">
          <article className="family-card">
            <CornerFiligree />
            <button
              type="button"
              className="photo-trigger square-photo-wrap"
              onClick={() =>
                openPhoto(
                  PHOTOS.groomFamily,
                  copy.groomFamilyTitle,
                  copy.groomFamilySubtitle,
                )
              }
            >
              <img
                src={PHOTOS.groomFamily}
                alt={copy.groomFamilyTitle}
                className="portrait-img"
                loading="lazy"
              />
            </button>
            <div className="family-body">
              <span className="person-role">{copy.groomFamilyTitle}</span>
              <h4 className="family-subtitle">{copy.groomFamilySubtitle}</h4>
              <p className="person-desc">{copy.groomFamilyDesc}</p>
            </div>
          </article>

          <article className="family-card">
            <CornerFiligree />
            <button
              type="button"
              className="photo-trigger square-photo-wrap"
              onClick={() =>
                openPhoto(
                  PHOTOS.brideFamily,
                  copy.brideFamilyTitle,
                  copy.brideFamilySubtitle,
                )
              }
            >
              <img
                src={PHOTOS.brideFamily}
                alt={copy.brideFamilyTitle}
                className="portrait-img"
                loading="lazy"
              />
            </button>
            <div className="family-body">
              <span className="person-role">{copy.brideFamilyTitle}</span>
              <h4 className="family-subtitle">{copy.brideFamilySubtitle}</h4>
              <p className="person-desc">{copy.brideFamilyDesc}</p>
            </div>
          </article>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="lightbox-backdrop"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.title}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setLightbox(null)}
              aria-label="Close image preview"
            >
              ✕
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.title}
              className="lightbox-img"
            />
            <div className="lightbox-caption">
              <h4>{lightbox.title}</h4>
              <p>{lightbox.subtitle}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
