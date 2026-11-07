import HomeHero from '../components/home/HomeHero'

/**
 * Public Homepage for Dar-ul-Taqwa.
 * Displays the hero section and in-page anchor landmarks.
 */
export default function Home() {
  return (
    <div>
      <HomeHero />

      {/* In-page landmarks for safe navigation across sections */}
      <div id="about" className="scroll-mt-24" aria-hidden="true" />
      <div id="programs" className="scroll-mt-24" aria-hidden="true" />
      <div id="school" className="scroll-mt-24" aria-hidden="true" />
      <div id="support-us" className="scroll-mt-24" aria-hidden="true" />
      <div id="gallery" className="scroll-mt-24" aria-hidden="true" />
      <div id="contact" className="scroll-mt-24" aria-hidden="true" />
    </div>
  )
}

