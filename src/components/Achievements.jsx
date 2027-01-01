import { useRef } from 'react'
import {
  InkRule,
  PressReveal,
  SheetUnfold,
  EditionStamp,
  CountUpStat,
} from './BroadsheetMotion'

const achievementsItems = [
  {
    title: 'LeetCode',
    count: 500,
    badge: '500+ Problems',
    desc: 'Solved 500+ problems.',
    link: 'https://leetcode.com/u/Joysonpinto',
    linkLabel: 'leetcode.com/u/Joysonpinto',
  },
  {
    title: 'Coding Ninjas',
    count: 200,
    badge: '200+ Problems',
    desc: 'Solved 200+ problems.',
  },
]

export default function Achievements() {
  const ref = useRef(null)

  return (
    <section className="np-page-section" id="achievements" ref={ref}>
      <div className="np-broadsheet-wrapper">

        {/* ── Broadsheet Folio Header ── */}
        <PressReveal y={-6} duration={0.45} className="np-folio-header font-mono">
          <span>PAGE 7B · HONOURS ROLL &amp; CITATIONS</span>
          <span>GENZ TIMES · PINTO EDITION</span>
        </PressReveal>

        <InkRule className="np-rule-thick" />

        <PressReveal clip y={18} duration={0.7}>
          <h2 className="np-section-headline font-headline">
            ACHIEVEMENTS
          </h2>
        </PressReveal>
        <PressReveal y={14} delay={0.1} duration={0.6}>
          <p className="np-section-deck font-serif">
            Problem-solving milestones across LeetCode and Coding Ninjas.
          </p>
        </PressReveal>

        <InkRule className="np-rule-double" delay={0.12} />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.2rem' }}>
          {achievementsItems.map((item, idx) => (
            <SheetUnfold
              key={idx}
              className="np-article-card"
              delay={idx * 0.12}
              fromX={idx === 0 ? -24 : 24}
              fromRotate={idx === 0 ? -0.9 : 0.9}
            >
              <div className="np-article-card__header font-mono">
                <span>OFFICIAL CITATION</span>
                <EditionStamp delay={0.25 + idx * 0.1} restRotate={-2} className="np-article-card__stamp font-mono">
                  {item.badge}
                </EditionStamp>
              </div>

              <div className="font-headline np-achievement-count" style={{ fontSize: '2.6rem', lineHeight: 1, color: 'var(--np-ink)', marginBottom: '0.35rem' }}>
                <CountUpStat value={item.count} suffix="+" duration={1.2} />
              </div>

              <h3 className="np-article-card__title font-serif" style={{ fontSize: '1.25rem' }}>
                {item.title}
              </h3>
              <p className="font-body" style={{ color: 'var(--np-ink-body)', fontSize: '0.92rem', lineHeight: 1.5 }}>
                {item.desc}
                {item.link && (
                  <>
                    {' '}
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono"
                      style={{ color: 'var(--np-ink)', textDecoration: 'underline', fontSize: '0.82rem' }}
                    >
                      {item.linkLabel} ↗
                    </a>
                  </>
                )}
              </p>
            </SheetUnfold>
          ))}
        </div>

      </div>
    </section>
  )
}

