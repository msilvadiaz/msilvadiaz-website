import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import './AnimatedText.css'

export default function AnimatedText({
  text, children, className, preset = 'warp', delay = 0,
  duration = preset === 'warp' ? 0.65 : 0.8, trigger = 'onView',
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  const [finished, setFinished] = useState(false)
  const playing = trigger === 'onMount' || (trigger === 'onView' && inView)
  const scramble = preset === 'scramble'
  const units = scramble ? Array.from(text).length : text.trim().split(/\s+/).length
  const stagger = scramble ? 0.07 : Math.min(0.055, 0.42 / units)

  // Restore normal kerning and release the animated layers after the last token.
  useEffect(() => {
    if (!playing || reduced) return
    const end = delay + duration + units * stagger + 0.1
    const timer = setTimeout(() => setFinished(true), end * 1000)
    return () => clearTimeout(timer)
  }, [playing, reduced, delay, duration, units, stagger])

  const animate = !reduced && !finished
  return (
    <span ref={ref} className={['text-anchor', className].filter(Boolean).join(' ')}>
      <span style={{ opacity: animate ? 0 : 1 }}>{children ?? text}</span>
      {animate && playing && (
        <span className="text-effect" aria-hidden="true">
          {scramble
            ? <Scramble text={text} delay={delay} stagger={stagger} />
            : <Warp text={text} delay={delay} stagger={stagger} duration={duration} />}
        </span>
      )}
    </span>
  )
}

// TextMotion's deterministic sequence keeps successive glyphs out of sync.
const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&@$*<>/\\[]{}'

function glyph(seed) {
  const x = Math.sin((seed + 1) * 12.9898) * 43758.5453
  return glyphs[Math.floor((x - Math.floor(x)) * glyphs.length)]
}

function Scramble({ text, delay, stagger }) {
  const [elapsed, setElapsed] = useState(0)
  const count = Array.from(text.replace(/\s/g, '')).length

  useEffect(() => {
    const start = performance.now()
    let frame
    function tick() {
      const time = (performance.now() - start) / 1000
      setElapsed(time)
      if (time < delay + (count - 1) * stagger) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [count, delay, stagger])

  const cycle = Math.floor(elapsed / 0.045)
  // Spaces and line breaks preserve layout without taking a stagger slot.
  let index = 0
  return text.split('\n').map((line, row) => (
    <span key={row} style={{ display: 'block', whiteSpace: 'pre-wrap' }}>
      {line.split(/(\s+)/).map((word, col) => !word.trim() ? word : (
        <span key={col} style={{ display: 'inline-block', whiteSpace: 'nowrap' }}>
          {Array.from(word, char => {
            const i = index++
            return (
              <span key={i} data-glyph={char} style={{ display: 'inline-block' }}>
                {elapsed >= delay + i * stagger ? char : glyph(cycle + i)}
              </span>
            )
          })}
        </span>
      ))}
    </span>
  ))
}

function Warp({ text, delay, duration, stagger }) {
  return (
    <span style={{ display: 'block', whiteSpace: 'pre-wrap' }}>
      {text.split(/(\s+)/).map((word, i) => !word.trim() ? word : (
        <motion.span
          key={i}
          style={{ display: 'inline-block', transformOrigin: '0% 50%', transformPerspective: 800 }}
          initial={{ opacity: 0, z: -495, rotateY: 35.75, filter: 'blur(6.6px)' }}
          animate={{ opacity: 1, z: 0, rotateY: 0, filter: 'blur(0px)' }}
          transition={{ duration, delay: delay + (i / 2) * stagger, ease: [0.22, 1, 0.36, 1] }}
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}
