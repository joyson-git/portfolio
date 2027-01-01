import { useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import TiltCard from './TiltCard'
import ProjectModal from './ProjectModal'
import { playHover, playClick } from '../utils/soundEffects'
import {
  InkRule,
  PressReveal,
  SheetUnfold,
  EditionStamp,
  MagneticStamp,
  ParallaxFigure,
} from './BroadsheetMotion'
import { PRESS_EASE, PRESS_VIEWPORT } from '../utils/motionConstants'

const flagshipProject = {
  num: '01',
  title: 'E-Commerce Microservices Platform',
  subtitle: 'Java 21, Spring Boot, Kafka, Docker, OCI',
  desc: 'Spring Boot 3 microservices platform with Spring Cloud Gateway and Eureka, per-service MongoDB databases, BCrypt and JWT gateway security, Kafka, Jenkins CI/CD, and Docker Compose deployment on Oracle Cloud (OCI).',
  tech: [
    'Java 21',
    'Spring Boot 3',
    'Spring Cloud Gateway',
    'Eureka',
    'MongoDB',
    'BCrypt',
    'JWT',
    'RestTemplate',
    'Kafka',
    'Jenkins',
    'Docker Compose',
    'OCI',
  ],
  link: 'https://github.com/joyson-git/Ecommer-Spring-boot-backend',
  live: 'http://129.225.81.252/',
  category: 'Featured Project · Microservices',
  badge: 'FEATURED PROJECT',
  status: 'LIVE DEMO',
  highlight: 'Java 21 · Spring Boot · Kafka · Docker · OCI',
  image: '/proj_microservices.webp?v=2',
  imageCaption: 'Fig. I — E-Commerce Microservices Platform Architecture',
  services: [
    'Spring Cloud Gateway',
    'Eureka',
    'Authentication',
    'Catalog',
    'Cart',
    'Orders',
    'Payment',
    'Search',
    'Inventory',
    'Delivery',
  ],
  points: [
    'Built Spring Boot 3 microservices with Spring Cloud Gateway and Eureka for authentication, catalog, cart, orders, payment, search, inventory and delivery.',
    'Gave each service its own MongoDB database and secured APIs with BCrypt password hashing and JWT role checks at the gateway.',
    'Connected the cart, order and search services to the product service using a load-balanced RestTemplate through Eureka.',
    'Automated builds with Jenkins and deployed the services, MongoDB and Kafka on an Oracle Cloud VM using Docker Compose.',
  ],
}

const projects = [
  {
    num: '02',
    title: 'AI-Powered Email Auto-Reply Generator',
    desc: 'Chrome extension integrated with Gemini AI & Spring Boot REST API to automatically generate contextual email replies in under 10 seconds, helping users respond 3x faster.',
    tech: ['Java', 'Spring Boot', 'Gemini AI', 'Chrome Extension', 'REST APIs'],
    link: 'https://github.com/joyson-git/Email-auto-reply',
    category: 'AI & Browser Extension',
    badge: 'AI EXTENSION',
    highlight: 'Gemini LLM Integration & Chrome API',
    image: '/proj_ai_email.webp?v=2',
    imageCaption: 'Fig. II — AI Mail Triage & Reply Dispatch'
  },
  {
    num: '03',
    title: 'Microservices Fitness Engine',
    desc: 'Decoupled fitness tracking and workout analytics microservices platform built with Java, Spring Boot, and RESTful inter-service communications.',
    tech: ['Java', 'Spring Boot', 'REST APIs', 'Microservices', 'MongoDB'],
    link: 'https://github.com/joyson-git/MicroServices-fitness',
    category: 'Backend Microservices',
    badge: 'BACKEND ENGINE',
    highlight: 'Inter-service Communication & Analytics',
    image: '/proj_fitness.webp?v=2',
    imageCaption: 'Fig. III — Athletic Telemetry & Pulse Engine'
  },
  {
    num: '04',
    title: 'DPDZero DataOps Metrics Dashboard',
    desc: 'Hackathon project featuring an intelligent DataOps agent & real-time analytics dashboard built using Python, Pandas, and scikit-learn for automated data insights.',
    tech: ['Python', 'Pandas', 'scikit-learn', 'DataOps', 'Analytics'],
    link: 'https://github.com/joyson-git/DPDzero-DataOps-Agent-Metrics-Dashboard-Hackathon-Project',
    category: 'Hackathon & Data Science',
    badge: 'HACKATHON WINNER',
    highlight: 'Automated DataOps Analytics Agent',
    image: '/proj_dataops.webp?v=2',
    imageCaption: 'Fig. IV — DataOps Pipeline & Metrics Observatory'
  },
  {
    num: '05',
    title: 'Leucine Full-Stack Smart Manufacturing',
    desc: 'Smart manufacturing full-stack application contributed during the Leucine Hackathon, focusing on automated workflow tracking and real-time process monitoring.',
    tech: ['Java', 'Spring Boot', 'Full Stack', 'Smart Manufacturing'],
    link: 'https://github.com/joyson-git/Leucine-Full-Stack-',
    category: 'Hackathon & Full Stack',
    badge: 'FULL STACK APP',
    highlight: 'Real-time Workflow Tracking System',
    image: '/proj_manufacturing.webp?v=2',
    imageCaption: 'Fig. V — Automated Robotic Assembly & Telemetry'
  },
  {
    num: '06',
    title: 'AI-Powered Documentation Agent',
    desc: 'Autonomous developer tool agent that analyzes, formats, and enriches codebase documentation and Markdown specifications using Python and LLMs.',
    tech: ['Python', 'AI Agent', 'LLM', 'Developer Tools'],
    link: 'https://github.com/joyson-git/I-Powered-Documentation-Improvement-Agent',
    category: 'AI & Developer Tools',
    badge: 'AI DEVELOPER TOOL',
    highlight: 'Autonomous Codebase Doc Analysis',
    image: '/proj_doc_agent.webp?v=2',
    imageCaption: 'Fig. VI — Structured Documentation & Specification Agent'
  },
]

export default function Projects() {
  const ref = useRef(null)
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedProject, setSelectedProject] = useState(null)

  const categories = ['All', 'Backend & Microservices', 'AI & Tools', 'Hackathons']

  const filteredProjects = projects.filter(p => {
    const matchesFilter =
      activeFilter === 'All' ||
      (activeFilter === 'Backend & Microservices' && (p.category.includes('Backend') || p.category.includes('Microservices'))) ||
      (activeFilter === 'AI & Tools' && (p.category.includes('AI') || p.category.includes('Extension') || p.category.includes('Tools'))) ||
      (activeFilter === 'Hackathons' && (p.category.includes('Hackathon') || p.category.includes('Data Science')))

    const query = searchQuery.toLowerCase()
    const matchesSearch =
      !query ||
      p.title.toLowerCase().includes(query) ||
      p.desc.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.tech.some(t => t.toLowerCase().includes(query))

    return matchesFilter && matchesSearch
  })

  return (
    <section className="np-page-section" id="projects" ref={ref}>
      <div className="np-broadsheet-wrapper">
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

        <PressReveal y={-6} duration={0.45} className="np-folio-header font-mono">
          <span>PAGE 3 · SPECIAL INVESTIGATIVE DISPATCHES</span>
          <span>GENZ TIMES · PINTO EDITION</span>
        </PressReveal>

        <InkRule className="np-rule-thick" />

        {/* ── FLAGSHIP / IN-PROGRESS FEATURE ── */}
        <SheetUnfold className="np-flagship" duration={0.85}>
          <div className="np-flagship__masthead font-mono">
            <span>EXTRA · FLAGSHIP SYSTEM</span>
            <EditionStamp delay={0.2} restRotate={-1} className="np-flagship__status">
              {flagshipProject.status}
            </EditionStamp>
          </div>

          <div className="np-flagship__hero">
            <div className="np-flagship__intro">
              <p className="np-flagship__kicker font-mono">{flagshipProject.category}</p>
              <PressReveal clip y={16} delay={0.08} duration={0.7}>
                <h2 className="np-flagship__title font-headline">{flagshipProject.title}</h2>
              </PressReveal>
              {flagshipProject.subtitle && (
                <p className="np-flagship__subtitle font-serif">{flagshipProject.subtitle}</p>
              )}
              <p className="np-flagship__deck font-serif">{flagshipProject.desc}</p>
              <div className="np-flagship__highlight font-mono">
                <span className="highlight-dot" /> {flagshipProject.highlight}
              </div>
              <div className="np-flagship__actions">
                <MagneticStamp>
                  <button
                    className="project-card-inspect-btn mono"
                    onClick={() => { playClick(); setSelectedProject(flagshipProject) }}
                    onMouseEnter={playHover}
                  >
                    Inspect 🔍
                  </button>
                </MagneticStamp>
                {flagshipProject.live && (
                  <MagneticStamp>
                    <a
                      href={flagshipProject.live}
                      target="_blank"
                      rel="noreferrer"
                      className="project-card-live-btn mono"
                      title="Live Deployment"
                    >
                      Live ⚡
                    </a>
                  </MagneticStamp>
                )}
                <MagneticStamp>
                  <a
                    href={flagshipProject.link}
                    target="_blank"
                    rel="noreferrer"
                    className="project-card-github-btn mono"
                    title="GitHub Repository"
                  >
                    GitHub ↗
                  </a>
                </MagneticStamp>
              </div>
            </div>

            <ParallaxFigure
              src={flagshipProject.image}
              alt={flagshipProject.title}
              caption={flagshipProject.imageCaption}
              className="np-flagship__figure"
              captionClassName="font-mono"
              amount={32}
            />
          </div>

          <div className="np-flagship__body">
            <p className="np-flagship__services-label font-mono">Engineering notes</p>
            <ul className="np-flagship__points">
              {flagshipProject.points.map((point, pi) => (
                <motion.li
                  key={point}
                  className="font-body"
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={PRESS_VIEWPORT}
                  transition={{ delay: pi * 0.06, duration: 0.45, ease: PRESS_EASE }}
                >
                  {point}
                </motion.li>
              ))}
            </ul>

            <div className="np-flagship__meta">
              <div className="np-flagship__meta-block">
                <p className="np-flagship__services-label font-mono">Service map</p>
                <div className="np-flagship__service-row">
                  {flagshipProject.services.map((s, si) => (
                    <motion.span
                      key={s}
                      className="np-flagship__service font-mono"
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={PRESS_VIEWPORT}
                      transition={{ delay: Math.min(si * 0.03, 0.3), duration: 0.3 }}
                      whileHover={{ y: -2 }}
                    >
                      {s}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="np-flagship__meta-block">
                <p className="np-flagship__services-label font-mono">Technology</p>
                <div className="np-flagship__service-row">
                  {flagshipProject.tech.map((t, ti) => (
                    <motion.span
                      key={t}
                      className="np-flagship__tech font-mono"
                      initial={{ opacity: 0, y: 8 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={PRESS_VIEWPORT}
                      transition={{ delay: Math.min(ti * 0.025, 0.3), duration: 0.3 }}
                      whileHover={{ y: -2 }}
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </SheetUnfold>

        <InkRule className="np-rule-double" delay={0.1} />

        {/* ── OTHER PROJECTS ARCHIVE ── */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', margin: '0.6rem 0 1rem' }}>
          <PressReveal y={16} duration={0.65}>
            <h2 className="np-section-headline font-headline">
              FIELD ARCHIVE &amp; OTHER DISPATCHES
            </h2>
            <p className="np-section-deck font-serif">
              Companion builds across AI agents, hackathon systems, and supporting microservices — kept separate from the flagship e-commerce platform.
            </p>
          </PressReveal>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              border: '1px solid var(--np-ink)',
              background: 'var(--np-paper)',
              padding: '0.35rem 0.6rem',
              gap: '0.4rem',
            }}>
              <span style={{ fontSize: '0.8rem' }}>🔍</span>
              <input
                type="text"
                placeholder="Search archive..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="font-mono"
                style={{
                  border: 'none',
                  background: 'transparent',
                  outline: 'none',
                  fontFamily: 'var(--np-font-mono)',
                  fontSize: '0.76rem',
                  color: 'var(--np-ink)',
                  width: '180px'
                }}
              />
              {searchQuery && (
                <button
                  style={{ border: 'none', background: 'none', cursor: 'pointer', fontFamily: 'var(--np-font-mono)', color: 'var(--np-ink)' }}
                  onClick={() => setSearchQuery('')}
                >
                  ✕
                </button>
              )}
            </div>

            <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`font-mono np-proj-filter-btn${activeFilter === cat ? ' is-active' : ''}`}
                  onMouseEnter={playHover}
                  onClick={() => { playClick(); setActiveFilter(cat) }}
                >
                  {activeFilter === cat && (
                    <motion.span
                      layoutId="proj-filter-active"
                      className="np-proj-filter-btn__bg"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      aria-hidden="true"
                    />
                  )}
                  <span style={{ position: 'relative', zIndex: 1 }}>{cat}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <InkRule className="np-rule-double" delay={0.08} />

        <motion.div className="projects-card-grid" layout>
          <AnimatePresence>
            {filteredProjects.length === 0 ? (
              <motion.div
                className="projects-empty-state mono"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                No projects found matching &quot;{searchQuery}&quot;
              </motion.div>
            ) : (
              filteredProjects.map((p, i) => (
                <motion.div
                  key={p.num}
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.08, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <TiltCard maxTilt={8}>
                    <div className="project-card">
                      <div className="project-card-top">
                        <span className="project-card-num mono">{p.num}</span>
                        <span className="project-card-badge mono">{p.badge}</span>
                      </div>

                      {p.image && (
                        <figure className="np-wire-figure" style={{ margin: '0.5rem 0 0.8rem', width: '100%' }}>
                          <img
                            src={p.image}
                            alt={p.title}
                            style={{
                              width: '100%',
                              height: '160px',
                              objectFit: 'cover',
                              display: 'block',
                              filter: 'contrast(1.03)',
                              borderBottom: '1px solid var(--np-ink)',
                            }}
                          />
                          <figcaption style={{
                            fontFamily: 'var(--np-font-mono)',
                            fontSize: '0.6rem',
                            color: 'var(--np-ink)',
                            opacity: 0.75,
                            padding: '0.25rem 0 0',
                            textAlign: 'center',
                            fontStyle: 'italic',
                            letterSpacing: '0.02em',
                          }}>{p.imageCaption}</figcaption>
                        </figure>
                      )}

                      <h3 className="project-card-title">{p.title}</h3>
                      <p className="project-card-desc">{p.desc}</p>

                      <div className="project-card-highlight mono">
                        <span className="highlight-dot" /> {p.highlight}
                      </div>

                      <div className="project-card-tech">
                        {p.tech.map(t => (
                          <span key={t} className="project-card-tag mono">{t}</span>
                        ))}
                      </div>

                      <div className="project-card-footer">
                        <button
                          className="project-card-inspect-btn mono"
                          onClick={() => setSelectedProject(p)}
                        >
                          Inspect 🔍
                        </button>
                        {p.live && (
                          <a
                            href={p.live}
                            target="_blank"
                            rel="noreferrer"
                            className="project-card-live-btn mono"
                            title="Live Deployment"
                          >
                            Live ⚡
                          </a>
                        )}
                        <a
                          href={p.link}
                          target="_blank"
                          rel="noreferrer"
                          className="project-card-github-btn mono"
                          title="GitHub Repository"
                        >
                          GitHub ↗
                        </a>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
