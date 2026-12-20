/**
 * Rotating multi-layered traditional Bengali Alpona mandala.
 */
export function AlponaMandala({ className = '', size = 360, opacity = 0.18 }) {
  const petals12 = Array.from({ length: 12 }, (_, i) => i * 30)
  const petals16 = Array.from({ length: 16 }, (_, i) => i * 22.5)
  const dots24 = Array.from({ length: 24 }, (_, i) => i * 15)

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 400 400"
      className={`alpona-mandala ${className}`}
      style={{ opacity }}
      aria-hidden="true"
    >
      <g className="alpona-ring-slow" style={{ transformOrigin: '200px 200px' }}>
        <circle cx="200" cy="200" r="190" fill="none" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 6" />
        <circle cx="200" cy="200" r="176" fill="none" stroke="currentColor" strokeWidth="1.8" />
        {dots24.map((deg) => (
          <g key={`d24-${deg}`} transform={`rotate(${deg} 200 200)`}>
            <circle cx="200" cy="18" r="3.2" fill="currentColor" />
            <path d="M200 24 Q206 36 200 46 Q194 36 200 24 Z" fill="currentColor" opacity="0.7" />
          </g>
        ))}
      </g>

      <g className="alpona-ring-reverse" style={{ transformOrigin: '200px 200px' }}>
        <circle cx="200" cy="200" r="144" fill="none" stroke="currentColor" strokeWidth="1.5" />
        {petals16.map((deg) => (
          <g key={`p16-${deg}`} transform={`rotate(${deg} 200 200)`}>
            <path
              d="M200 56 C214 78, 214 102, 200 120 C186 102, 186 78, 200 56 Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <circle cx="200" cy="84" r="2.6" fill="currentColor" />
          </g>
        ))}
      </g>

      <g className="alpona-ring-slow" style={{ transformOrigin: '200px 200px' }}>
        <circle cx="200" cy="200" r="82" fill="none" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2 4" />
        {petals12.map((deg) => (
          <g key={`p12-${deg}`} transform={`rotate(${deg} 200 200)`}>
            <path
              d="M200 122 C210 140, 210 160, 200 174 C190 160, 190 140, 200 122 Z"
              fill="currentColor"
              opacity="0.22"
              stroke="currentColor"
              strokeWidth="1.4"
            />
          </g>
        ))}
        <circle cx="200" cy="200" r="28" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="200" cy="200" r="10" fill="currentColor" opacity="0.7" />
      </g>
    </svg>
  )
}

/**
 * Auspicious Mangalghat (sacred Bengali wedding pot with mango leaves, coconut & vermilion swastik).
 */
export function Mangalghat({ className = '', size = 84 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="ghatGlow" cx="50%" cy="62%" r="45%">
          <stop offset="0%" stopColor="#F8DE7E" />
          <stop offset="55%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#9C6B14" />
        </radialGradient>
        <linearGradient id="leafGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3B873E" />
          <stop offset="100%" stopColor="#1B5121" />
        </linearGradient>
      </defs>

      {/* Halo */}
      <circle cx="60" cy="64" r="48" fill="#F3D574" opacity="0.14" />

      {/* Mango leaves */}
      <path d="M60 44 C46 28, 30 28, 22 38 C32 42, 46 46, 60 44 Z" fill="url(#leafGrad)" />
      <path d="M60 44 C74 28, 90 28, 98 38 C88 42, 74 46, 60 44 Z" fill="url(#leafGrad)" />
      <path d="M60 42 C48 20, 42 14, 34 18 C40 28, 50 38, 60 42 Z" fill="url(#leafGrad)" />
      <path d="M60 42 C72 20, 78 14, 86 18 C80 28, 70 38, 60 42 Z" fill="url(#leafGrad)" />

      {/* Sacred Coconut */}
      <ellipse cx="60" cy="34" rx="13" ry="15" fill="#7C4722" stroke="#D4AF37" strokeWidth="1.2" />
      <path d="M55 24 Q60 16 65 24" stroke="#B68049" strokeWidth="2" fill="none" />
      <circle cx="60" cy="33" r="2.6" fill="#D92626" />

      {/* Brass/Clay Ghat Neck & Rim */}
      <path
        d="M42 46 Q60 51 78 46 L73 54 Q60 57 47 54 Z"
        fill="url(#ghatGlow)"
        stroke="#7A111D"
        strokeWidth="1.2"
      />

      {/* Pot Body */}
      <path
        d="M47 54 C30 63, 28 92, 44 103 L76 103 C92 92, 90 63, 73 54 Z"
        fill="url(#ghatGlow)"
        stroke="#7A111D"
        strokeWidth="1.5"
      />

      {/* Alpona dots on pot */}
      <path d="M38 66 Q60 72 82 66" fill="none" stroke="#FFF8E7" strokeWidth="1.5" strokeDasharray="3 3" />
      <path d="M39 94 Q60 98 81 94" fill="none" stroke="#FFF8E7" strokeWidth="1.5" strokeDasharray="3 3" />

      {/* Auspicious Sindoor Swastik */}
      <g stroke="#B91C1C" strokeWidth="2.8" strokeLinecap="round" fill="none">
        <path d="M60 72 L60 88 M52 80 L68 80" />
        <path d="M60 72 L67 72 M68 80 L68 87 M60 88 L53 88 M52 80 L52 73" />
      </g>

      {/* Base */}
      <rect x="43" y="102" width="34" height="5" rx="2.5" fill="#9C6B14" />
    </svg>
  )
}

/**
 * Festive hanging marigold (Genda Phool) & mango leaf Toran banner.
 */
export function GendaToran({ className = '' }) {
  const swags = [0, 1, 2, 3, 4, 5]
  return (
    <div className={`genda-toran-wrap ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 110"
        preserveAspectRatio="none"
        className="genda-toran-svg"
      >
        <defs>
          <radialGradient id="marigoldOrange" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#FFC94A" />
            <stop offset="60%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#C2410C" />
          </radialGradient>
          <radialGradient id="marigoldYellow" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="65%" stopColor="#FACC15" />
            <stop offset="100%" stopColor="#CA8A04" />
          </radialGradient>
        </defs>

        {/* Top rope */}
        <path d="M0 8 Q600 16 1200 8" stroke="#9C6B14" strokeWidth="3" fill="none" />

        {swags.map((idx) => {
          const x0 = idx * 200
          const xm = x0 + 100
          const x1 = x0 + 200
          return (
            <g key={idx}>
              {/* Mango leaves along top */}
              {[0.2, 0.4, 0.6, 0.8].map((t) => {
                const lx = x0 + t * 200
                return (
                  <path
                    key={`leaf-${idx}-${t}`}
                    d={`M${lx} 10 Q${lx - 9} 30 ${lx} 42 Q${lx + 9} 30 ${lx} 10 Z`}
                    fill="#1E6B2C"
                    stroke="#13461D"
                    strokeWidth="0.8"
                  />
                )
              })}

              {/* Draped garland curve */}
              <path
                d={`M${x0} 10 Q${xm} 74 ${x1} 10`}
                fill="none"
                stroke="#15803D"
                strokeWidth="3.5"
              />

              {/* Marigold blossoms along the swag */}
              {[0.12, 0.28, 0.5, 0.72, 0.88].map((t, bIdx) => {
                const bx = x0 + t * 200
                const by = 10 + 4 * t * (1 - t) * 44
                const isOrange = bIdx % 2 === 0
                return (
                  <circle
                    key={`fl-${idx}-${bIdx}`}
                    cx={bx}
                    cy={by}
                    r={bIdx === 2 ? 11 : 8.5}
                    fill={isOrange ? 'url(#marigoldOrange)' : 'url(#marigoldYellow)'}
                    stroke="#9A3412"
                    strokeWidth="0.7"
                  />
                )
              })}

              {/* Hanging tassel drop at swag peak & join */}
              <g className="toran-tassel" style={{ transformOrigin: `${xm}px 44px` }}>
                <line x1={xm} y1="48" x2={xm} y2="86" stroke="#D4AF37" strokeWidth="2" />
                <circle cx={xm} cy="64" r="5" fill="#FEF08A" />
                <circle cx={xm} cy="76" r="6" fill="#F59E0B" />
                <path d={`M${xm - 5} 84 L${xm} 102 L${xm + 5} 84 Z`} fill="#B91C1C" />
              </g>
            </g>
          )
        })}
      </svg>
    </div>
  )
}

/**
 * Traditional Bengali Groom's Topor & Bride's Mukut emblem.
 */
export function ToporMukutEmblem({ className = '', size = 96 }) {
  return (
    <svg width={size} height={size * 0.72} viewBox="0 0 140 100" className={className} aria-hidden="true">
      {/* Groom Topor (left) */}
      <g transform="translate(12, 6)">
        <path
          d="M28 6 L46 46 Q48 56 42 66 L14 66 Q8 56 10 46 Z"
          fill="#FFFDF7"
          stroke="#D4AF37"
          strokeWidth="1.8"
        />
        <path d="M12 52 Q28 57 44 52" fill="none" stroke="#D4AF37" strokeWidth="2" />
        <path d="M16 40 Q28 45 40 40" fill="none" stroke="#C82333" strokeWidth="1.4" />
        <path d="M22 24 L28 14 L34 24" fill="none" stroke="#D4AF37" strokeWidth="1.5" />
        <circle cx="28" cy="7" r="3" fill="#D4AF37" />
        {/* Jari tassel */}
        <path d="M12 64 L9 82 M44 64 L47 82" stroke="#D4AF37" strokeWidth="1.6" strokeDasharray="2 2" />
      </g>

      {/* Center Sindoor Heart / Knot */}
      <circle cx="70" cy="54" r="10" fill="#9E1B2A" stroke="#F3D574" strokeWidth="1.5" />
      <path d="M65 54 Q70 46 75 54 Q70 62 65 54 Z" fill="#F3D574" />

      {/* Bride Mukut (right) */}
      <g transform="translate(74, 16)">
        <path
          d="M6 52 Q28 24 50 52 L46 60 Q28 50 10 60 Z"
          fill="#FFFDF7"
          stroke="#D4AF37"
          strokeWidth="1.8"
        />
        <path d="M28 18 L34 32 L22 32 Z" fill="#FFFDF7" stroke="#D4AF37" strokeWidth="1.5" />
        <circle cx="28" cy="14" r="3.2" fill="#C82333" />
        <circle cx="18" cy="40" r="2.2" fill="#D4AF37" />
        <circle cx="28" cy="36" r="2.5" fill="#C82333" />
        <circle cx="38" cy="40" r="2.2" fill="#D4AF37" />
      </g>
    </svg>
  )
}

/**
 * Traditional Bengali Paan Pata (Betel leaves), Shankha (Conch) & Sindoor Kouto crest.
 */
export function KuloPaanCrest({ className = '', size = 88 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 110 110" className={className} aria-hidden="true">
      {/* Woven Kulo backdrop */}
      <path
        d="M25 22 C25 12, 85 12, 85 22 L90 74 C90 92, 20 92, 20 74 Z"
        fill="#E5C07B"
        stroke="#8B5A2B"
        strokeWidth="2.2"
      />
      <path
        d="M30 26 C30 18, 80 18, 80 26 L84 72 C84 86, 26 86, 26 72 Z"
        fill="none"
        stroke="#7A111D"
        strokeWidth="1.5"
        strokeDasharray="3 3"
      />

      {/* Two Paan Pata (Betel leaves) */}
      <path
        d="M44 72 C28 58, 28 36, 46 28 C58 38, 56 60, 44 72 Z"
        fill="#2E7D32"
        stroke="#1B5E20"
        strokeWidth="1.2"
      />
      <path
        d="M66 72 C82 58, 82 36, 64 28 C52 38, 54 60, 66 72 Z"
        fill="#388E3C"
        stroke="#1B5E20"
        strokeWidth="1.2"
      />

      {/* Shankha (Conch) */}
      <path
        d="M40 62 C40 48, 70 48, 70 62 C70 72, 58 78, 55 82 C52 78, 40 72, 40 62 Z"
        fill="#FFFDF7"
        stroke="#C49A3A"
        strokeWidth="1.5"
      />
      <path d="M46 58 Q55 54 64 58 M48 64 Q55 61 62 64" stroke="#D4AF37" strokeWidth="1.2" fill="none" />

      {/* Sindoor Bindi */}
      <circle cx="55" cy="40" r="5" fill="#B91C1C" stroke="#F3D574" strokeWidth="1.2" />
    </svg>
  )
}

/**
 * Symmetric Alpona lotus-kolka section divider.
 */
export function AlponaDivider({ className = '' }) {
  return (
    <div className={`alpona-divider ${className}`} aria-hidden="true">
      <span className="alpona-line" />
      <svg width="110" height="32" viewBox="0 0 110 32" className="alpona-center-motif">
        <path
          d="M55 4 C60 12, 66 16, 74 16 C66 16, 60 20, 55 28 C50 20, 44 16, 36 16 C44 16, 50 12, 55 4 Z"
          fill="currentColor"
          opacity="0.9"
        />
        <circle cx="20" cy="16" r="3" fill="currentColor" opacity="0.65" />
        <circle cx="90" cy="16" r="3" fill="currentColor" opacity="0.65" />
        <path d="M27 16 Q32 10 36 16 Q32 22 27 16 Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <path d="M83 16 Q78 10 74 16 Q78 22 83 16 Z" fill="none" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="55" cy="16" r="3.5" fill="#7A111D" />
      </svg>
      <span className="alpona-line" />
    </div>
  )
}

/**
 * Floating marigold & rose petals ambient layer.
 */
const PETAL_ITEMS = [
  { left: '6%', delay: '0s', duration: '14s', size: 14, color: '#F59E0B' },
  { left: '16%', delay: '3s', duration: '18s', size: 11, color: '#D92638' },
  { left: '28%', delay: '6s', duration: '15s', size: 13, color: '#FBBF24' },
  { left: '42%', delay: '1.5s', duration: '19s', size: 10, color: '#E11D48' },
  { left: '57%', delay: '4.5s', duration: '16s', size: 14, color: '#F59E0B' },
  { left: '70%', delay: '8s', duration: '17s', size: 12, color: '#FB923C' },
  { left: '84%', delay: '2.5s', duration: '15s', size: 11, color: '#D92638' },
  { left: '93%', delay: '5.5s', duration: '20s', size: 13, color: '#FACC15' },
]

export function FloatingPetals() {
  return (
    <div className="floating-petals" aria-hidden="true">
      {PETAL_ITEMS.map((petal, index) => (
        <span
          key={index}
          className="petal-particle"
          style={{
            left: petal.left,
            animationDelay: petal.delay,
            animationDuration: petal.duration,
            width: `${petal.size}px`,
            height: `${petal.size * 1.35}px`,
            background: petal.color,
          }}
        />
      ))}
    </div>
  )
}
