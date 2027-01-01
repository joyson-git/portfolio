import { useState, useEffect } from 'react'
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion'
import { playHover, playClick } from '../utils/soundEffects'

const NAV_LINKS = [
  { label: 'P1. Lead Story', href: '#hero' },
  { label: 'P2. Chronicles', href: '#experience' },
  { label: 'P3. Investigations', href: '#projects' },
  { label: 'P4. Commodities', href: '#skills' },
  { label: 'P5. Classifieds', href: '#contact' },
]

export default function Nav({ onOpenCmd, onOpenContact, edition = 'morning', onToggleEdition }) {
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const { scrollYProgress } = useScroll()
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  useEffect(() => {
    const fn = () => {
      setScrolled(window.scrollY > 40)
      const ids = ['hero', 'experience', 'projects', 'skills', 'contact']
      const pos = window.scrollY + 180
      for(let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i])
        if(el && el.offsetTop <= pos) { setActiveSection(ids[i]); break }
      }
    }
    window.addEventListener('scroll', fn, { passive: true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <>
      {/* Newspaper Ink Scroll Line */}
      <motion.div
        className="np-scroll-progress"
        style={{
          scaleX: smoothProgress,
          transformOrigin: '0%',
          position: 'fixed',
          top: 0, left: 0, width: '100%',
          height: '3px',
          background: 'var(--np-ink)',
          zIndex: 9999,
        }}
      />

      <header className={`np-running-header${scrolled ? ' np-running-header--scrolled' : ''}`}>
        <div className="np-running-header__inner">

          {/* Left: Newspaper brand & Edition badge */}
          <div className="np-running-header__left">
            <a href="#hero" className="np-running-header__logo font-masthead" onClick={playClick}>
              <span>GENZ Times</span>
            </a>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={edition}
                className="np-running-header__edition-badge font-mono"
                initial={{ opacity: 0, y: -5, rotate: -2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                exit={{ opacity: 0, y: 5, rotate: 2 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                {edition === 'morning' ? 'MORNING PRINT' : 'MIDNIGHT PRESS'}
              </motion.span>
            </AnimatePresence>
          </div>

          {/* Center: Broadsheet Page Index Links */}
          <nav className="np-running-header__nav" aria-label="Newspaper sections">
            {NAV_LINKS.map((link) => {
              if(link.isPage1) {
                return (
                  <button
                    key={link.label}
                    type="button"
                    className="np-running-header__link font-mono"
                    style={{ background: 'transparent', border: 'none', cursor: 'pointer' }}
                    onMouseEnter={playHover}
                    onClick={() => { playClick(); onOpenPage1?.() }}
                    title="Open Page 1 Special Report (Job Market 2022–2026)"
                  >
                    {link.label}
                  </button>
                )
              }
              const sectionId = link.href.replace('#', '')
              const isActive = activeSection === sectionId
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`np-running-header__link font-mono${isActive ? ' active' : ''}`}
                  onMouseEnter={playHover}
                  onClick={playClick}
                >
                  {isActive && (
                    <motion.span
                      layoutId="np-nav-active-ink"
                      className="np-running-header__active-bg"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{link.label}</span>
                </a>
              )
            })}
          </nav>

          {/* Right: Edition Switcher and Resume PDF */}
          <div className="np-running-header__actions">
            <motion.button
              type="button"
              className="np-toggle-edition-btn font-mono"
              onClick={() => { playClick(); onToggleEdition?.() }}
              aria-label={edition === 'morning' ? 'Switch to Midnight Edition' : 'Switch to Morning Broadsheet'}
              title="Switch between Morning Broadsheet and Midnight Press editions"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
            >
              <span className="np-edition-label-full">
                {edition === 'morning' ? '🗞️ Midnight Edition' : '📰 Morning Broadsheet'}
              </span>
              <span className="np-edition-label-short" aria-hidden="true">
                {edition === 'morning' ? '🗞️ Edition' : '📰 Edition'}
              </span>
            </motion.button>

            <motion.a
              href="https://drive.google.com/drive/folders/1Ver0FBHNnaooAVF-wEyxP7EU6BNHwngi?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="np-stamp-btn np-stamp-btn--primary font-mono"
              style={{ padding: '0.35rem 0.75rem', fontSize: '0.68rem' }}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
            >
              <span>PDF ↗</span>
            </motion.a>
          </div>

        </div>
      </header>
    </>
  )
}

