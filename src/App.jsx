import { useEffect, useState } from 'react'
import { WEDDING_DATA } from './data/weddingData'
import { AlponaDivider, FloatingPetals } from './components/bengali-art/BengaliMotifs'
import { ClosingSection } from './components/ClosingSection'
import { CoupleAndFamiliesSection } from './components/CoupleAndFamiliesSection'
import { CurtainIntro } from './components/CurtainIntro'
import { HeroSection } from './components/HeroSection'
import { InvitationSection } from './components/InvitationSection'
import { TopBar } from './components/TopBar'
import { VenueSection } from './components/VenueSection'

export function App() {
  const [lang, setLang] = useState('bn')
  const [curtainOpen, setCurtainOpen] = useState(false)
  const [curtainKey, setCurtainKey] = useState(0)

  const content = WEDDING_DATA[lang]

  const toggleLang = () => {
    setLang((prev) => (prev === 'bn' ? 'en' : 'bn'))
  }

  const handleOpenCurtain = () => {
    setCurtainOpen(true)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }

  const handleReplayCurtain = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    setCurtainKey((prev) => prev + 1)
    setCurtainOpen(false)
  }

  useEffect(() => {
    document.documentElement.lang = lang
    document.title =
      lang === 'bn'
        ? 'শুভ বিবাহ | অভিজিৎ ও অমৃতা — ১২ ও ১৪ ফেব্রুয়ারী, ২০২৭'
        : 'Subho Bibaha | Abhijit & Amrita — 12 & 14 February, 2027'
  }, [lang])

  useEffect(() => {
    document.body.style.overflow = curtainOpen ? '' : 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [curtainOpen])

  return (
    <div className={`wedding-app lang-${lang}`}>
      {!curtainOpen && (
        <CurtainIntro
          key={curtainKey}
          onOpen={handleOpenCurtain}
          copy={content.curtain}
          lang={lang}
          onToggleLang={toggleLang}
        />
      )}

      <FloatingPetals />

      <TopBar
        copy={content.nav}
        lang={lang}
        onToggleLang={toggleLang}
        onReplayCurtain={handleReplayCurtain}
      />

      <main className="main-canvas">
        <HeroSection
          copy={content.hero}
          countdownCopy={content.countdown}
          lang={lang}
        />

        <AlponaDivider />

        <CoupleAndFamiliesSection copy={content.people} />

        <AlponaDivider />

        <InvitationSection copy={content.invitation} />

        <AlponaDivider />

        <VenueSection copy={content.venue} />
      </main>

      <ClosingSection
        copy={content.closing}
        onReplayCurtain={handleReplayCurtain}
      />
    </div>
  )
}

export default App
