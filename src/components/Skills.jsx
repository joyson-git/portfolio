import { useRef } from 'react'
import { motion } from 'framer-motion'
import { InkRule, PressReveal, SheetUnfold } from './BroadsheetMotion'
import { PRESS_EASE, PRESS_VIEWPORT } from '../utils/motionConstants'

const skillCategories = [
  {
    cat: 'FRONTEND',
    icon: '🎨',
    items: [
      { name: 'JavaScript', icon: '🟨' },
      { name: 'Vue 3', icon: '💚' },
    ],
  },
  {
    cat: 'BACKEND',
    icon: '⚙️',
    items: [
      { name: 'Java', icon: '☕' },
      { name: 'Spring Boot', icon: '🌱' },
      { name: 'REST APIs', icon: '🔗' },
    ],
  },
  {
    cat: 'TESTING',
    icon: '🧪',
    items: [
      { name: 'Playwright', icon: '🎭' },
      { name: 'WebdriverIO', icon: '🤖' },
      { name: 'Appium', icon: '📱' },
      { name: 'Artillery', icon: '🚀' },
      { name: 'Postman', icon: '📮' },
    ],
  },
  {
    cat: 'SECURITY',
    icon: '🛡️',
    items: [
      { name: 'VAPT', icon: '🔍' },
      { name: 'Burp Suite Professional', icon: '🪲' },
      { name: 'Vulnerability Remediation', icon: '🔒' },
    ],
  },
  {
    cat: 'DEVOPS & CLOUD',
    icon: '☁️',
    items: [
      { name: 'AWS', icon: '☁️' },
      { name: 'Oracle Cloud (OCI)', icon: '🟠' },
      { name: 'Docker', icon: '🐳' },
      { name: 'Jenkins', icon: '🔧' },
      { name: 'CI/CD', icon: '🔁' },
      { name: 'Nginx', icon: '🌐' },
      { name: 'Ubuntu Linux', icon: '🐧' },
      { name: 'Grafana', icon: '📊' },
    ],
  },
  {
    cat: 'DATABASES',
    icon: '🗄️',
    items: [
      { name: 'MongoDB', icon: '🍃' },
      { name: 'MySQL', icon: '🐬' },
    ],
  },
  {
    cat: 'AI TOOLS',
    icon: '🤖',
    items: [
      { name: 'Model Context Protocol (MCP)', icon: '🤖' },
      { name: 'Cursor', icon: '⌨️' },
      { name: 'Antigravity', icon: '🚀' },
    ],
  },
]

export default function Skills() {
  const ref = useRef(null)

  const TICKER_ITEMS = [
    { sym: 'JAVA', val: '▲ +5.8%', desc: 'BACKEND' },
    { sym: 'SPRING_BOOT', val: '▲ +7.2%', desc: 'REST APIS' },
    { sym: 'VUE_3', val: '▲ +4.4%', desc: 'FRONTEND' },
    { sym: 'PLAYWRIGHT', val: '▲ +9.4%', desc: 'TESTING' },
    { sym: 'WEBDRIVERIO', val: '▲ +6.8%', desc: 'AUTOMATION' },
    { sym: 'APPIUM', val: '▲ +6.1%', desc: 'MOBILE QA' },
    { sym: 'BURP_SUITE', val: '▲ +8.5%', desc: 'VAPT' },
    { sym: 'AWS_OCI', val: '▲ +5.9%', desc: 'CLOUD' },
    { sym: 'DOCKER', val: '▲ +5.0%', desc: 'CONTAINERS' },
    { sym: 'JENKINS', val: '▲ +6.3%', desc: 'CI/CD' },
    { sym: 'GRAFANA', val: '▲ +4.7%', desc: 'MONITORING' },
    { sym: 'MONGODB', val: '▲ +4.5%', desc: 'DATABASE' },
    { sym: 'MCP', val: '▲ +10.2%', desc: 'AI TOOLS' },
  ]

  return (
    <section className="np-page-section" id="skills" ref={ref}>
      <div className="np-broadsheet-wrapper">

        {/* ── Broadsheet Folio Header ── */}
        <PressReveal y={-6} duration={0.45} className="np-folio-header font-mono">
          <span>PAGE 5 · TECHNICAL COMMODITIES &amp; FINANCIAL TELETYPE</span>
          <span>GENZ TIMES · PINTO EDITION</span>
        </PressReveal>

        <InkRule className="np-rule-thick" />

        <PressReveal clip y={18} duration={0.7}>
          <h2 className="np-section-headline font-headline">
            THE TECHNICAL COMMODITY EXCHANGE
          </h2>
        </PressReveal>
        <PressReveal y={14} delay={0.1} duration={0.6}>
          <p className="np-section-deck font-serif">
            Technical skills across frontend, backend, testing, security, DevOps &amp; cloud, databases, and AI tools.
          </p>
        </PressReveal>

        {/* ── Running Stock Ticker Tape ── */}
        <PressReveal y={10} delay={0.14} duration={0.5} className="np-ticker-tape" style={{ display: 'block' }}>
          <div className="np-ticker-tape__track font-mono" aria-hidden="true">
            {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map((t, i) => (
              <span key={i} className="np-ticker-item">
                <strong>{t.sym}</strong> <span className="up">{t.val}</span> ({t.desc}) ·
              </span>
            ))}
          </div>
        </PressReveal>

        <InkRule className="np-rule-double" delay={0.18} />

        <div className="np-commodity-grid">
          {skillCategories.map((catGroup, ci) => (
            <SheetUnfold
              key={catGroup.cat}
              className="np-commodity-box"
              delay={ci * 0.055}
              fromRotate={ci % 2 === 0 ? -0.7 : 0.7}
            >
              <div className="np-commodity-box__head font-headline">
                <span>{catGroup.icon} {catGroup.cat}</span>
                <span style={{ fontSize: '0.7rem', fontFamily: 'var(--np-font-mono)' }}>IDX {ci + 1}00</span>
              </div>

              <table className="np-commodity-table font-mono">
                <tbody>
                  {catGroup.items.map((item, ii) => (
                    <motion.tr
                      key={item.name}
                      initial={{ opacity: 0, x: -8 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={PRESS_VIEWPORT}
                      transition={{ delay: Math.min(ci * 0.04 + ii * 0.03, 0.35), duration: 0.35, ease: PRESS_EASE }}
                    >
                      <td style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.35rem 0' }}>
                        <span>{item.icon}</span>
                        <span style={{ fontWeight: 600 }}>{item.name}</span>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </SheetUnfold>
          ))}
        </div>

      </div>
    </section>
  )
}

