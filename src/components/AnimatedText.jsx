import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'motion/react'
import TextMotion from 'https://framer.com/m/TextMotion-VPcWBf.js@oyQpMWKHoeJxc8eGpqKt'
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
          <TextMotion
            text={text}
            preset={preset}
            trigger="onMount"
            replay={false}
            delay={delay}
            duration={duration}
            stagger={stagger}
            intensity={scramble ? 1 : 0.55}
            style={{ width: '100%' }}
          />
        </span>
      )}
    </span>
  )
}
