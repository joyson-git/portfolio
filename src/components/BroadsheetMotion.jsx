import { useEffect, useRef, useState } from 'react'
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  useMotionValue,
  animate,
} from 'framer-motion'
import { PRESS_EASE, PRESS_VIEWPORT } from '../utils/motionConstants'

/**
 * Horizontal broadsheet rule that draws itself from left to right like wet ink.
 */
export function InkRule({ className = 'np-rule-single', delay = 0, immediate = false, style }) {
  const prefersReduced = useReducedMotion()
  const baseStyle = { transformOrigin: 'left center', ...style }

  if (prefersReduced) {
    return <hr className={className} style={style} />
  }

  return (
    <motion.hr
      className={className}
      style={baseStyle}
      initial={{ scaleX: 0, opacity: 0.3 }}
      {...(immediate
        ? { animate: { scaleX: 1, opacity: 1 } }
        : { whileInView: { scaleX: 1, opacity: 1 }, viewport: PRESS_VIEWPORT })}
      transition={{ duration: 0.9, delay, ease: PRESS_EASE }}
    />
  )
}

/**
 * Editorial masked/slide-up letterpress reveal.
 */
export function PressReveal({
  children,
  className = '',
  style,
  delay = 0,
  y = 32,
  x = 0,
  immediate = false,
  duration = 0.78,
  clip = false,
}) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    )
  }

  const initial = clip
    ? { opacity: 0, y, x, clipPath: 'inset(0% 0% 100% 0%)' }
    : { opacity: 0, y, x }

  const target = clip
    ? { opacity: 1, y: 0, x: 0, clipPath: 'inset(0% 0% 0% 0%)' }
    : { opacity: 1, y: 0, x: 0 }

  return (
    <motion.div
      className={className}
      style={style}
      initial={initial}
      {...(immediate
        ? { animate: target }
        : { whileInView: target, viewport: PRESS_VIEWPORT })}
      transition={{ duration, delay, ease: PRESS_EASE }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Word-by-word letterpress reveal for hero display headlines.
 */
export function SplitHeadline({ text, className = '', style, delay = 0.18 }) {
  const prefersReduced = useReducedMotion()
  const words = text.trim().split(/\s+/)

  if (prefersReduced) {
    return (
      <span className={className} style={style}>
        {text}
      </span>
    )
  }

  return (
    <span className={className} style={{ display: 'inline-block', ...style }}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          style={{
            display: 'inline-block',
            overflow: 'hidden',
            verticalAlign: 'bottom',
            marginRight: idx < words.length - 1 ? '0.24em' : 0,
            paddingBottom: '0.06em',
          }}
        >
          <motion.span
            style={{ display: 'inline-block', transformOrigin: 'bottom left' }}
            initial={{ y: '115%', rotate: 3, opacity: 0 }}
            animate={{ y: '0%', rotate: 0, opacity: 1 }}
            transition={{
              duration: 0.65,
              delay: delay + idx * 0.055,
              ease: PRESS_EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/**
 * Physical broadsheet sheet unfold (perspective tilt + lift + settle).
 */
export function SheetUnfold({
  children,
  className = '',
  style,
  delay = 0,
  fromX = 0,
  fromRotate = 0,
  duration = 0.8,
}) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    )
  }

  return (
    <div style={{ perspective: '1200px', width: '100%' }}>
      <motion.div
        className={className}
        style={{ transformOrigin: 'top center', ...style }}
        initial={{
          opacity: 0,
          y: 44,
          x: fromX,
          rotateX: -12,
          rotateZ: fromRotate,
          scale: 0.96,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
          x: 0,
          rotateX: 0,
          rotateZ: 0,
          scale: 1,
        }}
        viewport={PRESS_VIEWPORT}
        transition={{ duration, delay, ease: PRESS_EASE }}
      >
        {children}
      </motion.div>
    </div>
  )
}

/**
 * Tactile rubber-stamp drop-in animation for badges, ratings, and seals.
 */
export function EditionStamp({
  children,
  className = '',
  style,
  delay = 0.15,
  restRotate = 0,
  immediate = false,
}) {
  const prefersReduced = useReducedMotion()

  if (prefersReduced) {
    return (
      <span className={className} style={style}>
        {children}
      </span>
    )
  }

  return (
    <motion.span
      className={className}
      style={{ display: 'inline-block', ...style }}
      initial={{ opacity: 0, scale: 1.38, rotate: restRotate - 10 }}
      {...(immediate
        ? { animate: { opacity: 1, scale: 1, rotate: restRotate } }
        : {
            whileInView: { opacity: 1, scale: 1, rotate: restRotate },
            viewport: PRESS_VIEWPORT,
          })}
      transition={{ duration: 0.5, delay, ease: [0.34, 1.45, 0.64, 1] }}
    >
      {children}
    </motion.span>
  )
}

/**
 * Continuous rotating circular vintage press seal for living ambient motion.
 */
export function PressSeal({
  text = 'FULL STACK ENGINEER · BANGALORE · EST. 1890 · ',
  centerText = 'JP',
  size = 94,
  className = '',
  style,
}) {
  const prefersReduced = useReducedMotion()
  const pathId = `seal-circle-${text.length}-${size}`

  return (
    <motion.div
      className={`np-press-seal ${className}`}
      style={{ width: size, height: size, ...style }}
      whileHover={prefersReduced ? undefined : { scale: 1.12, rotate: 18 }}
      transition={{ type: 'spring', stiffness: 320, damping: 18 }}
      aria-hidden="true"
    >
      <motion.svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        animate={prefersReduced ? undefined : { rotate: 360 }}
        transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
        style={{ overflow: 'visible', display: 'block' }}
      >
        <defs>
          <path
            id={pathId}
            d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <circle cx="60" cy="60" r="56" fill="var(--np-paper-card)" stroke="var(--np-ink)" strokeWidth="2" />
        <circle cx="60" cy="60" r="34" fill="none" stroke="var(--np-ink)" strokeWidth="1" strokeDasharray="3 3" />
        <text
          fill="var(--np-ink)"
          fontSize="8.8"
          fontWeight="700"
          fontFamily="var(--np-font-mono)"
          letterSpacing="1.6"
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {text.toUpperCase()}
          </textPath>
        </text>
      </motion.svg>
      <span className="np-press-seal__center font-masthead">{centerText}</span>
    </motion.div>
  )
}

/**
 * Full-width broadsheet marquee ribbon that continuously scrolls AND reacts to page scroll velocity.
 */
export function KineticRibbon({ items = [], direction = 'left', tone = 'ink' }) {
  const ref = useRef(null)
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 300 })
  const skewX = useTransform(smoothVelocity, [-1800, 0, 1800], [-6, 0, 6])
  const scrollShift = useTransform(
    scrollYProgress,
    [0, 1],
    direction === 'left' ? [0, -160] : [-160, 0]
  )

  const repeated = [...items, ...items, ...items, ...items, ...items, ...items]

  return (
    <div
      ref={ref}
      className={`np-kinetic-ribbon np-kinetic-ribbon--${tone}`}
      aria-hidden="true"
    >
      <motion.div
        className="np-kinetic-ribbon__scroll"
        style={prefersReduced ? undefined : { x: scrollShift, skewX }}
      >
        <div
          className={`np-kinetic-ribbon__track${direction === 'right' ? ' is-reverse' : ''}`}
        >
          {repeated.map((label, idx) => (
            <span key={`${label}-${idx}`} className="np-kinetic-ribbon__item font-headline">
              <span>{label}</span>
              <span className="np-kinetic-ribbon__sep">✦</span>
            </span>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

/**
 * Subtle magnetic cursor-following wrapper for primary stamp CTAs.
 */
export function MagneticStamp({ children, strength = 0.22, className = '' }) {
  const ref = useRef(null)
  const prefersReduced = useReducedMotion()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 320, damping: 20 })
  const y = useSpring(rawY, { stiffness: 320, damping: 20 })

  const handleMove = (e) => {
    if (prefersReduced || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const offsetX = e.clientX - (rect.left + rect.width / 2)
    const offsetY = e.clientY - (rect.top + rect.height / 2)
    rawX.set(offsetX * strength)
    rawY.set(offsetY * strength)
  }

  const handleLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ display: 'inline-flex', x, y }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={prefersReduced ? undefined : { scale: 0.94 }}
    >
      {children}
    </motion.div>
  )
}

/**
 * Smooth animated counter for numeric metrics (e.g. 40%, 60%, 500+, 200+).
 */
export function CountUpStat({
  value,
  suffix = '',
  prefix = '',
  decimals = 0,
  duration = 1.25,
  immediate = false,
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 'some' })
  const prefersReduced = useReducedMotion()
  const [display, setDisplay] = useState(prefersReduced ? value : 0)

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(value)
      return
    }
    if (!immediate && !inView) return

    const controls = animate(0, value, {
      duration,
      ease: PRESS_EASE,
      onUpdate: (latest) => setDisplay(latest),
    })
    return () => controls.stop()
  }, [value, duration, immediate, inView, prefersReduced])

  const formatted =
    decimals > 0 ? display.toFixed(decimals) : Math.round(display).toString()

  return (
    <span ref={ref}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  )
}

/**
 * Scroll-linked parallax frame for broadsheet archival photography.
 */
export function ParallaxFigure({
  src,
  alt,
  caption,
  className = 'np-wire-figure',
  style,
  imgStyle,
  captionClassName = 'np-wire-caption',
  amount = 30,
  loading = 'lazy',
}) {
  const ref = useRef(null)
  const prefersReduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], [-amount, amount])
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.18, 1.08, 1.18])

  return (
    <figure ref={ref} className={className} style={style}>
      <div className="np-parallax-media">
        <motion.img
          src={src}
          alt={alt}
          loading={loading}
          style={{
            ...(prefersReduced ? {} : { y, scale }),
            ...imgStyle,
          }}
        />
      </div>
      {caption && <figcaption className={captionClassName}>{caption}</figcaption>}
    </figure>
  )
}
