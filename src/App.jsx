import AnimatedText from './components/AnimatedText'
import { useState, useRef, useEffect } from 'react'
import {
  motion,
  MotionConfig,
  useInView,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react'
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react'
import Work, { Experience } from './Work'
import { profile as person } from './data'
import './App.css'

const links = {
  experience: 'Experience',
  work: 'Projects',
  about: 'About',
  contact: 'Get in touch',
}
function Navbar() {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark')
  useEffect(() => {
    const theme = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    localStorage.setItem('theme', theme)
  }, [dark])

  const [open, toggle] = useState(false)
  const [active, setActive] = useState('')
  const trigger = useRef(null)
  const { scrollY, scrollYProgress } = useScroll()
  const shadow = useTransform(
    scrollY,
    [0, 80],
    ['0 3px 18px #0000', '0 3px 18px #0000000a'],
  )
  useMotionValueEvent(scrollY, 'change', (y) => {
    const bottom = y + innerHeight >= document.documentElement.scrollHeight - 2
    setActive(
      bottom
        ? 'contact'
        : Object.keys(links).findLast(
            (id) =>
              document.getElementById(id)?.getBoundingClientRect().top <=
              innerHeight * 0.35,
          ) || '',
    )
  })
  useEffect(() => {
    function escape(e) {
      if (open && e.key === 'Escape') {
        toggle(false)
        trigger.current.focus()
      }
    }
    document.addEventListener('keydown', escape)
    return () => document.removeEventListener('keydown', escape)
  }, [open])
  return (
    <motion.header
      style={{ boxShadow: shadow }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false)
      }}
    >
      <div className="wrap row">
        <a className="brand" href="#home" onClick={() => toggle(false)}>
          <span>{person.initials}</span>
          {person.name}
        </a>
        <button
          className="theme-toggle"
          aria-label="Dark mode"
          aria-pressed={dark}
          onClick={() => setDark(!dark)}
        >
          {dark ? <Sun size={17} /> : <Moon size={17} />}
          <span>{dark ? 'Light' : 'Dark'}</span>
        </button>
        <button
          className="menu"
          ref={trigger}
          aria-expanded={open}
          aria-controls="nav"
          aria-label="Navigation menu"
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" className={open ? 'open' : ''}>
          {Object.entries(links).map(([id, label]) => (
            <a
              key={id}
              aria-current={active === id ? 'location' : undefined}
              href={'#' + id}
              onClick={() => toggle(false)}
            >
              {label}
              {id === 'contact' && <ArrowUpRight size={12} strokeWidth={3} />}
            </a>
          ))}
          {person.resume && <a href={person.resume}>Resume</a>}
        </nav>
      </div>
      <motion.div className="progress" style={{ scaleX: scrollYProgress }} />
    </motion.header>
  )
}

function Hero() {
  const enter = (delay) => ({
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.55, delay, ease: [0.2, 0.7, 0.25, 1] },
  })
  return (
    <section className="hero">
      <span className="scene-caption">
        <span className="lima">Lima, Peru</span>
        <span className="toronto">Toronto, Canada</span>
      </span>
      <div className="wrap">
        <div className="hero-copy">
          <motion.b {...enter(0)}>{person.tagline}</motion.b>
          <motion.h1 {...enter(0.05)}>
            <AnimatedText
              text={person.headline[0] + '\n' + person.headline.slice(1).join('')}
              preset="scramble"
              trigger="onMount"
              delay={0.18}
            >
              {person.headline[0]}
              <br />
              {person.headline[1]}<span className="period">{person.headline[2]}</span>
            </AnimatedText>
          </motion.h1>
          <motion.p {...enter(0.12)}>{person.intro}</motion.p>
          <motion.div {...enter(0.18)} className="actions">
            <a href="#work">
              Explore projects <ArrowUpRight />
            </a>
            <a href="#about">
              A little about me <ArrowUpRight />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

function Section({ id, title, description, children }) {
  const heading = useRef(null)
  const visible = useInView(heading, { once: true })
  const trigger = visible ? 'onMount' : 'pending'

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
    >
      <div className="wrap block split">
        <h2 ref={heading}><AnimatedText text={title} trigger={trigger} /></h2>
        <div>
          <p><AnimatedText text={description} trigger={trigger} delay={0.14} /></p>
          {children}
        </div>
      </div>
    </motion.section>
  )
}

export default function App() {
  const reduce = useReducedMotion()
  return (
    <MotionConfig
      reducedMotion="user"
      transition={reduce ? { duration: 0 } : { duration: 0.35 }}
    >
      <Navbar />
      <main id="home">
        <Hero />
        <Experience roles={person.experience} />
        <Work />
        <Section id="about" title="About me" description={person.about} />
        <Section id="contact" title="Get in touch" description={person.contact}>
          {person.email && (
            <a href={'mailto:' + person.email}>{person.email} ↗</a>
          )}
          {person.github && <a href={person.github}>GitHub ↗</a>}
          {person.linkedin && <a href={person.linkedin}>LinkedIn ↗</a>}
          {!person.github && !person.linkedin && !person.email && (
            <small>Contact details coming soon.</small>
          )}
        </Section>
      </main>
      <footer className="wrap row">
        © {person.name}
        <a href="#home">Back to top ↑</a>
      </footer>
    </MotionConfig>
  )
}
