import { useState, useEffect } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Lenis from 'lenis'

import Cursor from './components/Cursor'
import MagicParticleCanvas from './components/MagicParticleCanvas'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Skills from './components/Skills'
import Education from './components/Education'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import ContactDrawer from './components/ContactDrawer'
import CommandPalette from './components/CommandPalette'
import AIVoiceAgent from './components/AIVoiceAgent'
import { KineticRibbon } from './components/BroadsheetMotion'

import './App.css'

export default function App() {
  const [cmdOpen, setCmdOpen] = useState(false)
  const [contactOpen, setContactOpen] = useState(false)
  const [showTopBtn, setShowTopBtn] = useState(false)
  const [scrollPct, setScrollPct] = useState(0)
  const [newspaperEdition, setNewspaperEdition] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('newspaper_edition') || 'morning'
    }
    return 'morning'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-newspaper-edition', newspaperEdition)
    try {
      localStorage.setItem('newspaper_edition', newspaperEdition)
    } catch {}
  }, [newspaperEdition])

  const toggleEdition = () => {
    setNewspaperEdition(e => (e === 'morning' ? 'late' : 'morning'))
  }

  const [isOffline, setIsOffline] = useState(
    typeof navigator !== 'undefined' ? !navigator.onLine : false
  )

  useEffect(() => {
    const handleOnline = () => setIsOffline(false)
    const handleOffline = () => setIsOffline(true)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  useEffect(() => {
    const checkScroll = () => {
      const y = window.scrollY
      setShowTopBtn(y > 400)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setScrollPct(docHeight > 0 ? Math.min(100, Math.round((y / docHeight) * 100)) : 0)
    }
    checkScroll()
    window.addEventListener('scroll', checkScroll, { passive: true })
    return () => window.removeEventListener('scroll', checkScroll)
  }, [])

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
    })

    let rafId
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
    }
  }, [])

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  return (
    <MotionConfig reducedMotion="user">
      <Cursor />
      <MagicParticleCanvas />
      <CommandPalette isOpen={cmdOpen} onClose={() => setCmdOpen(false)} />

      {/* Slide-in contact drawer */}
      <ContactDrawer isOpen={contactOpen} onClose={() => setContactOpen(false)} />

      <Nav
        onOpenCmd={() => setCmdOpen(true)}
        onOpenContact={() => setContactOpen(true)}
        edition={newspaperEdition}
        onToggleEdition={toggleEdition}
      />

          <main>
            {/* Front Page and inner newspaper pages */}
            <Hero onOpenContact={() => setContactOpen(true)} />
            <KineticRibbon
              direction="left"
              tone="ink"
              items={[
                'FULL STACK ENGINEER',
                'TEST AUTOMATION',
                'VAPT & SECURITY',
                'DEVOPS & CLOUD',
                'BANGALORE, INDIA',
              ]}
            />
            <Experience />
            <KineticRibbon
              direction="right"
              tone="paper"
              items={[
                'E-COMMERCE MICROSERVICES',
                'JAVA 21',
                'SPRING BOOT 3',
                'KAFKA',
                'DOCKER COMPOSE',
                'ORACLE CLOUD (OCI)',
              ]}
            />
            <Projects />
            <KineticRibbon
              direction="left"
              tone="ink"
              items={[
                'PLAYWRIGHT',
                'WEBDRIVERIO',
                'APPIUM',
                'BURP SUITE PRO',
                'AWS & OCI',
                'JENKINS CI/CD',
                'GRAFANA',
                'MCP',
              ]}
            />
            <Skills />
            <Education />
            <Achievements />
            <KineticRibbon
              direction="right"
              tone="paper"
              items={[
                'OPEN TO HIRE',
                '+91 9148617356',
                'JOYSONPINTO77@GMAIL.COM',
                'JOYSON.PINTO77.WORKERS.DEV',
              ]}
            />
            <Contact />
          </main>

          {/* Floating Back-to-Top styled as newspaper folio */}
          <AnimatePresence>
            {showTopBtn && (
              <motion.button
                key="scroll-top-btn"
                className="scroll-to-top-btn font-mono"
                onClick={scrollToTop}
                title="Return to Page 1 Top"
                initial={{ opacity: 0, y: 18, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 14, scale: 0.92 }}
                whileHover={{ y: -2, scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                ↑ PAGE 1 · {scrollPct}%
              </motion.button>
            )}
          </AnimatePresence>

          <AIVoiceAgent />

          <AnimatePresence>
            {isOffline && (
              <motion.div
                key="offline-banner"
                className="offline-banner font-mono"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3 }}
              >
                <span className="dot pulse" style={{ background: '#f59e0b', boxShadow: '0 0 8px #f59e0b' }} />
                <span>GENZ TIMES WIRE: OFFLINE DISPATCH ACTIVE · RUNNING FROM CACHE</span>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.footer
            className="np-imprint-footer font-mono"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <div>PRINTED &amp; PUBLISHED BY JOYSON PINTO · BANGALORE PRESS HOUSE, KARNATAKA, INDIA</div>
            <div style={{ marginTop: '0.4rem', opacity: 0.7 }}>
              GENZ TIMES &amp; PINTO CHRONICLE · FOUNDED 1890 · LATE CITY EDITION · ALL RIGHTS RESERVED © 1890–{new Date().getFullYear()}
            </div>
          </motion.footer>
    </MotionConfig>
  )
}
