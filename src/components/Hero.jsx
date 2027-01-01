import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import Avatar3D from './Avatar3D'
import {
  InkRule,
  PressReveal,
  SplitHeadline,
  PressSeal,
  MagneticStamp,
  CountUpStat,
  ParallaxFigure,
} from './BroadsheetMotion'
import { PRESS_EASE } from '../utils/motionConstants'

export default function Hero({ onOpenContact }) {
  const [bangaloreTime, setBangaloreTime] = useState('')
  const [currentDateStr, setCurrentDateStr] = useState('')
  const [showDebugAnswer, setShowDebugAnswer] = useState(false)
  const heroRef = useRef(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const mastheadY = useTransform(scrollYProgress, [0, 0.55], [0, -54])
  const mastheadScale = useTransform(scrollYProgress, [0, 0.55], [1, 0.92])
  const mastheadOpacity = useTransform(scrollYProgress, [0, 0.55], [1, 0.48])
  const leftEarX = useTransform(scrollYProgress, [0, 0.5], [0, -40])
  const rightEarX = useTransform(scrollYProgress, [0, 0.5], [0, 40])
  const headlineY = useTransform(scrollYProgress, [0, 0.55], [0, 30])
  const headlineX = useTransform(scrollYProgress, [0, 0.55], [0, -24])

  useEffect(() => {
    const update = () => {
      try {
        const now = new Date()
        const timeStr = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(now)
        setBangaloreTime(timeStr)

        const dateStr = new Intl.DateTimeFormat('en-US', {
          timeZone: 'Asia/Kolkata',
          weekday: 'long',
          month: 'long',
          day: 'numeric',
        }).format(now)
        setCurrentDateStr(dateStr.toUpperCase())
      } catch {
        // Fallback
        setCurrentDateStr('MONDAY, SEPTEMBER 14')
      }
    }
    update()
    const timer = setInterval(update, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <section className="np-frontpage" id="hero" ref={heroRef}>
      <div className="np-broadsheet-wrapper">

        {/* ── Broadsheet Folio Header ── */}
        <PressReveal immediate y={-8} duration={0.5} className="np-folio-header font-mono" style={{ marginBottom: '0.6rem' }}>
          <span>PAGE 1 · LEAD STORY &amp; BUILDER'S CHRONICLE</span>
          <span>GENZ TIMES · PINTO EDITION</span>
        </PressReveal>

        {/* ── TOP EARS & MASTHEAD ROW (As in The Daily Telegraph) ── */}
        <div className="np-ears-row">

          {/* Left Ear: Bangalore Wire & Contact */}
          <motion.div
            className="np-ear-box"
            initial={{ opacity: 0, x: -34 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: PRESS_EASE }}
            style={prefersReduced ? undefined : { x: leftEarX }}
          >
            <div className="np-ear-box__header font-headline">
              <span className="np-live-beacon" aria-hidden="true" /> OPEN TO HIRE
            </div>
            <div className="np-ear-box__content">
              <div style={{
                width: 44,
                height: 44,
                border: '1px solid var(--np-ink)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.3rem',
                background: 'var(--np-paper)',
                flexShrink: 0
              }}>
                ☎
              </div>
              
              <div className="np-ear-box__text font-mono">
                <strong style={{ fontSize: '0.74rem', display: 'block', letterSpacing: '0.02em', color: 'var(--np-ink)' }}>
                  PHONE: +91 9148617356
                </strong>
                <p style={{ margin: '2px 0 0', fontSize: '0.68rem', color: 'var(--np-ink-body)', fontWeight: 600 }}>
                  BANGALORE, {currentDateStr || 'MONDAY, SEPTEMBER 14'}
                </p>
                <p style={{ margin: '2px 0 0', fontSize: '0.62rem', color: 'var(--np-ink-muted)' }}>
                  {bangaloreTime ? `[ ${bangaloreTime} IST ] · ` : ''}LATE CITY EDITION
                </p>
              </div>
            </div>
          </motion.div>

          {/* Center Masthead: GENZ Times & Chronicle */}
          <motion.div
            className="np-masthead-center"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.04, ease: PRESS_EASE }}
            style={
              prefersReduced
                ? undefined
                : { y: mastheadY, scale: mastheadScale, opacity: mastheadOpacity }
            }
          >
            <div className="np-masthead-main-title font-masthead">
              GENZ Times
            </div>
            <div className="np-masthead-subtitle font-mono">
              EST. 1890 · &amp; THE PINTO CHRONICLE · INDEPENDENT FULL-STACK JOURNAL
            </div>
          </motion.div>

          {/* Right Ear: Breaking News Vignette */}
          <motion.div
            className="np-ear-box"
            initial={{ opacity: 0, x: 34 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: PRESS_EASE }}
            style={prefersReduced ? undefined : { x: rightEarX }}
          >
            <div className="np-ear-box__header font-headline">SYSTEM DISPATCH</div>
            <div className="np-ear-box__content">
              <div style={{
                width: 44,
                height: 44,
                border: '1px solid var(--np-ink)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.3rem',
                background: 'var(--np-paper)',
                flexShrink: 0
              }}>
                ⚡
              </div>
              <div className="np-ear-box__text">
                <strong><CountUpStat value={40} suffix="%" immediate /> MORE TEST COVERAGE</strong>
                <p style={{ margin: 0, fontSize: '0.7rem' }}>
                  <CountUpStat value={60} suffix="%" immediate /> less manual testing with Playwright, WebdriverIO &amp; Appium.
                </p>
              </div>
            </div>
          </motion.div>

        </div>

        {/* ── DATELINE BAR WITH DOUBLE RULES ── */}
        <InkRule className="np-rule-double" immediate delay={0.18} />
        <PressReveal immediate y={8} delay={0.22} duration={0.55} className="np-dateline-bar font-mono">
          <span>VOL. I NO. 142 · PAGE 1</span>
          <span>ESTABLISHED 1890 · LATE CITY EDITION</span>
          <span>SPECIAL DISPATCH · WORLDWIDE CIRCULATION</span>
          <span>PRICE: TWO PENCE · OPEN TO HIRE</span>
        </PressReveal>
        <InkRule className="np-rule-double" immediate delay={0.26} />

        {/* ── GIANT SCREAMING LEAD HEADLINE (SYDNEY'S TOP PAPERS UNITE STYLE) ── */}
        <motion.h1
          className="np-screaming-headline font-headline"
          style={prefersReduced ? undefined : { y: headlineY, x: headlineX }}
        >
          <SplitHeadline
            text="ZERO TO ONE · RESTLESSLY BUILDING SCALED SOFTWARE"
            delay={0.18}
          />
        </motion.h1>

        {/* ── 1890 TELEGRAPH WIRE DISPATCH BULLETIN (LIVE TICKER) ── */}
        <PressReveal immediate y={12} delay={0.38} duration={0.55} className="np-1890-wire-bar np-1890-wire-bar--live font-mono">
          <span className="np-1890-badge">
            <span className="np-live-beacon" aria-hidden="true" /> LIVE WIRE
          </span>
          <div className="np-1890-wire-viewport" aria-label="Engineering dispatch ticker">
            <div className="np-1890-wire-track">
              {[0, 1].map((copy) => (
                <span key={copy} className="np-1890-text" aria-hidden={copy === 1}>
                  <strong>ENGINEERING DISPATCH:</strong> “From telegraphs to AI — technology evolves, but deep engineering endures.”
                  &nbsp;&nbsp;✦&nbsp;&nbsp;
                  <strong>FULL STACK ENGINEER:</strong> Playwright · WebdriverIO · Appium · Burp Suite Pro · AWS · OCI · Docker · Jenkins · Grafana · MCP
                  &nbsp;&nbsp;✦&nbsp;&nbsp;
                  <strong>BANGALORE BUREAU:</strong> Open to collaborate — joysonpinto77@gmail.com
                  &nbsp;&nbsp;✦&nbsp;&nbsp;
                </span>
              ))}
            </div>
          </div>
          <span className="np-1890-tag">№ 1890</span>
        </PressReveal>

        <InkRule className="np-rule-single" immediate delay={0.38} />

        {/* ── 3-COLUMN BROADSHEET EDITORIAL GRID ── */}
        <div className="np-broadsheet-grid">

          {/* ── COLUMN 1: Lead Dispatch ── */}
          <PressReveal immediate y={24} delay={0.32} duration={0.7} className="np-col">
            <h3 className="np-article-headline font-serif">
              Full Stack Engineer
            </h3>
            <div className="np-byline font-mono">
              JOYSON PINTO · BANGALORE, INDIA
            </div>
            <div className="np-article-body np-dropcap">
              Full Stack Engineer with experience in software development, test automation, security assessment, and DevOps. Experienced in building applications, automating testing workflows, identifying and remediating vulnerabilities, and managing cloud infrastructure.
            </div>

            <div className="np-subhead font-serif">Core Disciplines</div>
            <div className="np-article-body">
              Working across JavaScript, Vue 3, Java, Spring Boot, REST APIs, Playwright, WebdriverIO, Appium, Artillery, VAPT, Burp Suite Professional, AWS, Oracle Cloud (OCI), Docker, Jenkins, Nginx, Ubuntu Linux, Grafana, MongoDB, MySQL, and MCP tools.
            </div>

            <div className="np-wire-bulletin" style={{ width: '100%', marginTop: '1rem' }}>
              <div className="np-wire-bulletin-tag">THE DAILY DEBUG · READER CHALLENGE</div>
              <p className="np-article-body" style={{ margin: '0 0 0.55rem', textAlign: 'left' }}>
                Find the bug: Why does this print <strong>undefined</strong>?
              </p>
              <pre style={{
                margin: '0 0 0.65rem',
                padding: '0.65rem',
                overflowX: 'auto',
                border: '1px solid var(--np-ink)',
                background: 'var(--np-paper)',
                fontFamily: 'var(--np-font-mono)',
                fontSize: '0.72rem',
                lineHeight: '1.45',
                textAlign: 'left'
              }}>
{`const users = [{ name: 'Joyson', active: true }]
const active = users.filter(user => user.active)
console.log(active.name)`}
              </pre>
              <button
                type="button"
                className="np-stamp-btn font-mono"
                aria-expanded={showDebugAnswer}
                onClick={() => setShowDebugAnswer(answer => !answer)}
              >
                <span>{showDebugAnswer ? 'Hide Answer ↑' : 'Reveal Answer ↓'}</span>
              </button>
              <AnimatePresence initial={false}>
                {showDebugAnswer && (
                  <motion.div
                    key="debug-answer"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: PRESS_EASE }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p className="np-article-body" style={{ margin: '0.65rem 0 0', textAlign: 'left' }}>
                      <strong>Answer:</strong> <code>filter()</code> returns an array. Use
                      {' '}<code>active[0].name</code>, or use <code>find()</code> when only one user is needed.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <ParallaxFigure
              src="/backend_banter_cartoon.webp"
              alt="Three-panel Backend Banter cartoon about tests passing locally before a production failure"
              amount={12}
              className="np-wire-figure"
              style={{ marginTop: '1rem' }}
              caption={
                <>
                  <strong>Backend Banter:</strong> A routine deployment meets the oldest rule in software engineering—production always gets the final word.
                </>
              }
            />
          </PressReveal>

          {/* ── COLUMN 2: Halftone Portrait & Centerpiece ── */}
          <PressReveal immediate y={26} delay={0.38} duration={0.75} className="np-col np-center-feature">
            <div className="np-photo-frame np-photo-frame--with-seal">
              <div className="np-photo-seal-anchor">
                <PressSeal
                  text="FULL STACK ENGINEER · BANGALORE · EST. 1890 · "
                  centerText="JP"
                  size={86}
                />
              </div>
              <motion.div
                className="np-photo-inner"
                animate={prefersReduced ? undefined : { y: [-5, 5, -5] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Avatar3D />
                <div className="np-halftone-overlay" />
              </motion.div>
              <div className="np-photo-caption font-body">
                Joyson Pinto, Full Stack Engineer in Bangalore, India, experienced in software development, test automation, security assessment, and DevOps.
              </div>
            </div>

            {/* Secondary Masthead Box: Times Mirror */}
            <div className="np-sub-masthead-box">
              <div className="np-sub-masthead-title font-masthead">
                Professional Summary
              </div>
              <div className="np-sub-masthead-tagline font-mono">
                SOFTWARE DEVELOPMENT · TEST AUTOMATION · SECURITY · DEVOPS
              </div>
              <p className="np-article-body" style={{ margin: '0.75rem 0 0', textAlign: 'center' }}>
                Full Stack Engineer with experience in software development, test automation,
                security assessment, and DevOps. Experienced in building applications,
                automating testing workflows, identifying and remediating vulnerabilities,
                and managing cloud infrastructure.
              </p>
            </div>

            {/* Vintage Action Buttons */}
            <div className="np-hero-action-row">
              <MagneticStamp>
                <a
                  href="https://drive.google.com/drive/folders/1Ver0FBHNnaooAVF-wEyxP7EU6BNHwngi?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="np-stamp-btn np-stamp-btn--primary font-mono"
                >
                  <span>Resume (PDF) ↗</span>
                </a>
              </MagneticStamp>
              <MagneticStamp>
                <a
                  href="https://github.com/joyson-git"
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="np-stamp-btn font-mono"
                >
                  <span>GitHub ↗</span>
                </a>
              </MagneticStamp>
              <MagneticStamp>
                <a
                  href="https://linkedin.com/in/joyson-pinto"
                  target="_blank"
                  rel="me noopener noreferrer"
                  className="np-stamp-btn font-mono"
                >
                  <span>LinkedIn ↗</span>
                </a>
              </MagneticStamp>
              <MagneticStamp>
                <button
                  type="button"
                  onClick={onOpenContact}
                  className="np-stamp-btn font-mono"
                >
                  <span>Contact Me ✉</span>
                </button>
              </MagneticStamp>
              <MagneticStamp>
                <a href="#projects" className="np-stamp-btn font-mono">
                  <span>Investigate Projects →</span>
                </a>
              </MagneticStamp>
            </div>

            <div className="np-wire-bulletin" style={{ width: '100%', marginTop: '1rem' }}>
              <div className="np-wire-bulletin-tag">AT A GLANCE · PERSONAL FILE</div>
              <div style={{ fontSize: '0.86rem', lineHeight: '1.5', fontFamily: 'var(--np-font-body)', color: 'var(--np-ink-body)' }}>
                <p style={{ margin: '0 0 0.45rem' }}>
                  <strong>Location:</strong> Bangalore, India.
                </p>
                <p style={{ margin: '0 0 0.45rem' }}>
                  <strong>Current Role:</strong> Full Stack Engineer at Teslon Technologies Private Limited (Feb 2026 – Present).
                </p>
                <p style={{ margin: '0 0 0.45rem' }}>
                  <strong>Education:</strong> B.E. in Information Science and Engineering (CGPA: 7.5/10) and Diploma in Computer Science.
                </p>
                <p style={{ margin: '0 0 0.45rem' }}>
                  <strong>Achievements:</strong> LeetCode: Solved 500+ problems · Coding Ninjas: Solved 200+ problems.
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Website:</strong> joyson.pinto77.workers.dev
                </p>
              </div>
            </div>

          </PressReveal>

          {/* ── COLUMN 3: Right Column Dispatch ── */}
          <PressReveal immediate y={24} delay={0.44} duration={0.7} className="np-col">
            <h3 className="np-article-headline font-serif">
              E-Commerce Microservices Platform
            </h3>
            <div className="np-byline font-mono">
              JAVA 21 · SPRING BOOT · KAFKA · DOCKER · OCI
            </div>

            <ParallaxFigure
              src="/proj_microservices.webp?v=2"
              alt="E-Commerce Microservices Platform"
              amount={26}
              imgStyle={{ filter: 'contrast(1.03)' }}
              caption="Spring Boot 3 microservices platform with Spring Cloud Gateway, Eureka, MongoDB, Kafka, Jenkins, and Docker Compose on Oracle Cloud (OCI)."
            />

            <div className="np-article-body">
              Built Spring Boot 3 microservices with Spring Cloud Gateway and Eureka for authentication, catalog, cart, orders, payment, search, inventory and delivery. Connected the cart, order and search services to the product service using a load-balanced RestTemplate through Eureka.
            </div>

            <div className="np-subhead font-serif">Architecture &amp; Deployment</div>
            <div className="np-byline font-mono">
              FEATURED PROJECT · RESUME DOSSIER
            </div>

            <div className="np-wire-bulletin">
              <div className="np-wire-bulletin-tag">E-COMMERCE MICROSERVICES PLATFORM</div>
              <div style={{ fontSize: '0.8rem', lineHeight: '1.45', fontFamily: 'var(--np-font-body)', color: 'var(--np-ink-body)' }}>
                <p style={{ margin: '0 0 0.35rem' }}>
                  <strong>Services:</strong> Authentication, catalog, cart, orders, payment, search, inventory and delivery with Spring Cloud Gateway and Eureka.
                </p>
                <p style={{ margin: '0 0 0.35rem' }}>
                  <strong>Data &amp; Security:</strong> Each service has its own MongoDB database; APIs secured with BCrypt password hashing and JWT role checks at the gateway.
                </p>
                <p style={{ margin: '0' }}>
                  <strong>CI/CD &amp; Cloud:</strong> Automated builds with Jenkins and deployed services, MongoDB and Kafka on an Oracle Cloud VM using Docker Compose.
                </p>
              </div>
            </div>

            <div className="np-hero-action-row">
              <MagneticStamp>
                <a
                  href="http://129.225.81.252/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="np-stamp-btn np-stamp-btn--primary font-mono"
                >
                  <span>Live Demo ↗</span>
                </a>
              </MagneticStamp>
              <MagneticStamp>
                <a
                  href="https://github.com/joyson-git/Ecommer-Spring-boot-backend"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="np-stamp-btn font-mono"
                >
                  <span>GitHub ↗</span>
                </a>
              </MagneticStamp>
            </div>
          </PressReveal>

        </div>

        {/* ── FRONT PAGE FOOTER HOME DELIVERY STRIP ── */}
        <PressReveal y={14} delay={0.1} duration={0.55} className="np-front-footer-strip font-mono">
          <div>
            <strong>HOME DELIVERY &amp; HIRING</strong>
            <span>Want Joyson on your engineering squad? Call +91 9148617356</span>
          </div>
          <div>
            <span>EMAIL: joysonpinto77@gmail.com · BANGALORE, INDIA </span>
          </div>
        </PressReveal>

      </div>
    </section>
  )
}

