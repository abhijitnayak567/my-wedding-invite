export function TopBar({ copy, lang, onToggleLang, onReplayCurtain }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <a href="#hero" className="topbar-brand" aria-label={copy.brand}>
          <span className="topbar-seal" aria-hidden="true">
            <svg width="26" height="26" viewBox="0 0 36 36">
              <circle cx="18" cy="18" r="16" fill="#7A111D" stroke="#D4AF37" strokeWidth="1.8" />
              <path
                d="M18 7 C20 13, 23 16, 29 18 C23 20, 20 23, 18 29 C16 23, 13 20, 7 18 C13 16, 16 13, 18 7 Z"
                fill="#F3D574"
              />
              <circle cx="18" cy="18" r="3" fill="#7A111D" />
            </svg>
          </span>
          <span className="topbar-brand-text">{copy.brand}</span>
        </a>

        <nav className="topbar-links" aria-label="Primary navigation">
          <a href="#couple-families">{copy.story}</a>
          <a href="#invitation">{copy.invitation}</a>
          <a href="#venue">{copy.venue}</a>
        </nav>

        <div className="topbar-actions">
          <button
            type="button"
            className="topbar-curtain-btn"
            onClick={onReplayCurtain}
            title={copy.replayCurtain}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M3 4h18M4 4v16c3-2 4-7 4-16M20 4v16c-3-2-4-7-4-16" />
            </svg>
            <span className="hide-mobile">{copy.replayCurtain}</span>
          </button>

          <button
            type="button"
            className="lang-pill lang-pill-light"
            onClick={onToggleLang}
            aria-label="Switch language between Bengali and English"
          >
            <span className={lang === 'bn' ? 'active' : ''}>বাংলা</span>
            <span className="lang-sep">|</span>
            <span className={lang === 'en' ? 'active' : ''}>EN</span>
          </button>
        </div>
      </div>
    </header>
  )
}
