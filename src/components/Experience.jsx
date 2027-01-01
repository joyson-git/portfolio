import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { InkRule, PressReveal, SheetUnfold } from './BroadsheetMotion'
import { PRESS_EASE, PRESS_VIEWPORT } from '../utils/motionConstants'

const jobs = [
  {
    title: 'Full Stack Engineer',
    company: 'Teslon Technologies Private Limited',
    period: 'Feb 2026 – Present',
    location: 'Electronic City, Bangalore',
    points: [
      'Automated web and mobile testing using Playwright, WebdriverIO and Appium, increasing test coverage by 40% and reducing manual testing by 60%.',
      'Independently performed VAPT on web applications and APIs using Burp Suite Professional and other security tools.',
      'Identified and remediated security vulnerabilities in application code, dependencies and server configurations.',
      'Load-tested applications using Artillery, validating stability under a 30% increase in concurrent users.',
      'Built Jenkins and Docker CI/CD pipelines with automated tests as quality gates.',
      'Managed company servers and infrastructure, working across AWS and OCI cloud environments, including Ubuntu, Nginx, SSL/TLS and Grafana monitoring.',
      'Worked with LLMs, MCP servers and AI-assisted coding to accelerate automation script development by over 50%.',
      'Built a personal AI agent to automate repetitive tasks and reduce manual effort.',
      'Takes ownership of assigned work and continuously learns and adapts to new technologies.',
    ],
    tech: ['Playwright', 'WebdriverIO', 'Appium', 'VAPT', 'Burp Suite Professional', 'Artillery', 'Jenkins', 'Docker', 'AWS', 'OCI', 'Ubuntu', 'Nginx', 'SSL/TLS', 'Grafana', 'LLMs', 'MCP'],
  },
  {
    title: 'Software Developer',
    company: 'Teslon Technologies Private Limited',
    period: 'Jun 2025 – Jan 2026',
    location: 'Electronic City, Bangalore',
    points: [
      'Optimized Node.js, Express.js and MongoDB REST APIs, reducing average response time.',
      'Built features and a responsive UI in Vue 3 for hospital administration workflows.',
      'Designed database schemas and indexing strategies to speed up patient data retrieval.',
    ],
    tech: ['Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Vue 3'],
  },
  {
    title: 'Software Engineer Intern',
    company: 'Ekathva Innovations Pvt. Ltd.',
    period: 'Aug 2022 – Dec 2022',
    location: 'Shimoga, Karnataka',
    points: [
      'Developed a Student Result Management System using Java, JSP, JDBC, MySQL, and AWS.',
      'Improved system performance by optimizing database queries.',
      'Followed Agile practices for iterative development and deployment.',
    ],
    tech: ['Java', 'JSP', 'JDBC', 'MySQL', 'AWS', 'Agile'],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const timelineRef = useRef(null)
  const prefersReduced = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 75%', 'end 35%'],
  })
  const railScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section className="np-page-section" id="experience" ref={ref}>
      <div className="np-broadsheet-wrapper">

        {/* ── Broadsheet Folio Header ── */}
        <PressReveal y={-6} duration={0.45} className="np-folio-header font-mono">
          <span>PAGE 2 · INDUSTRIAL DISPATCHES &amp; CHRONICLES</span>
          <span>GENZ TIMES · PINTO EDITION</span>
        </PressReveal>

        <InkRule className="np-rule-thick" />

        <PressReveal clip y={18} duration={0.7}>
          <h2 className="np-section-headline font-headline">
            CAREER CHRONICLES &amp; FIELD BULLETINS
          </h2>
        </PressReveal>
        <PressReveal y={14} delay={0.1} duration={0.6}>
          <p className="np-section-deck font-serif">
            Documenting professional experience in software development, test automation, security assessment, and DevOps.
          </p>
        </PressReveal>

        <InkRule className="np-rule-double" delay={0.12} />

        <div className="np-exp-timeline-wrap" ref={timelineRef}>
          <div className="np-exp-rail" aria-hidden="true">
            <motion.div
              className="np-exp-rail__fill"
              style={prefersReduced ? { scaleY: 1 } : { scaleY: railScaleY }}
            />
          </div>

          <div className="np-dispatch-timeline">
            {jobs.map((job, ji) => (
              <SheetUnfold
                key={ji}
                className="np-dispatch-card"
                delay={ji * 0.1}
                fromX={ji % 2 === 0 ? -18 : 18}
                fromRotate={ji % 2 === 0 ? -0.6 : 0.6}
              >
                <span className="np-exp-rail-node" aria-hidden="true" />
                <div className="np-dispatch-header">
                  <div>
                    <div className="np-dispatch-role font-serif">{job.title}</div>
                    <div className="np-dispatch-company font-headline">{job.company}</div>
                  </div>
                  <div className="np-dispatch-meta font-mono" style={{ textAlign: 'right' }}>
                    <div style={{ color: 'var(--np-ink)', fontWeight: 700 }}>{job.period}</div>
                    <div style={{ color: 'var(--np-ink-muted)' }}>{job.location}</div>
                  </div>
                </div>

                <ul className="np-dispatch-list">
                  {job.points.map((p, i) => (
                    <motion.li
                      key={i}
                      className="font-body"
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={PRESS_VIEWPORT}
                      transition={{ delay: Math.min(i * 0.04, 0.32), duration: 0.42, ease: PRESS_EASE }}
                    >
                      {p}
                    </motion.li>
                  ))}
                </ul>

                <div className="np-article-card__tags" style={{ marginTop: '0.8rem' }}>
                  {job.tech.map((t, ti) => (
                    <motion.span
                      key={t}
                      className="np-tag-ink font-mono"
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
              </SheetUnfold>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
