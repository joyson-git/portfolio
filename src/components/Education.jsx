import { useRef } from 'react'
import { InkRule, PressReveal, SheetUnfold, EditionStamp } from './BroadsheetMotion'

const educationItems = [
  {
    degree: 'B.E. in Information Science and Engineering',
    score: 'CGPA: 7.5/10',
    institution: 'Jawaharlal Nehru New College of Engineering (VTU)',
    period: 'Nov 2020 – Jun 2023',
    location: 'Shimoga, Karnataka',
  },
  {
    degree: 'Diploma in Computer Science',
    score: null,
    institution: 'M.E.S.R.N. Shetty Polytechnic',
    period: 'Aug 2017 – Sep 2020',
    location: 'Sirsi, Karnataka',
  },
]

export default function Education() {
  const ref = useRef(null)

  return (
    <section className="np-page-section" id="education" ref={ref}>
      <div className="np-broadsheet-wrapper">

        {/* ── Broadsheet Folio Header ── */}
        <PressReveal y={-6} duration={0.45} className="np-folio-header font-mono">
          <span>PAGE 7A · ACADEMIC ARCHIVES &amp; CREDENTIALS</span>
          <span>GENZ TIMES · PINTO EDITION</span>
        </PressReveal>

        <InkRule className="np-rule-thick" />

        <PressReveal clip y={18} duration={0.7}>
          <h2 className="np-section-headline font-headline">
            ACADEMIC GAZETTE &amp; DEGREES
          </h2>
        </PressReveal>
        <PressReveal y={14} delay={0.1} duration={0.6}>
          <p className="np-section-deck font-serif">
            Official engineering certifications and academic records in Information Science &amp; Computer Engineering.
          </p>
        </PressReveal>

        <InkRule className="np-rule-double" delay={0.12} />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.4rem' }}>
          {educationItems.map((edu, idx) => (
            <SheetUnfold
              key={idx}
              className="np-article-card"
              delay={idx * 0.12}
              fromX={idx === 0 ? -24 : 24}
              fromRotate={idx === 0 ? -0.9 : 0.9}
            >
              <div className="np-article-card__header font-mono">
                <span>DEGREE RECORD</span>
                {edu.score && (
                  <EditionStamp delay={0.28 + idx * 0.1} restRotate={-2} className="np-article-card__stamp font-mono">
                    {edu.score}
                  </EditionStamp>
                )}
              </div>

              <h3 className="np-article-card__title font-serif">{edu.degree}</h3>
              <div className="font-headline" style={{ color: 'var(--np-ink-muted)', fontSize: '1rem', marginBottom: '0.4rem' }}>
                {edu.institution}
              </div>
              <div className="font-mono" style={{ fontSize: '0.74rem', color: 'var(--np-ink-muted)' }}>
                {edu.period} · {edu.location}
              </div>
            </SheetUnfold>
          ))}
        </div>

      </div>
    </section>
  )
}

