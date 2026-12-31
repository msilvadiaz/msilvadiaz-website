import AnimatedText from './components/AnimatedText'
import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowUpRight,
  ArrowRight,
  RotateCcw,
  Boxes,
  Play,
  ChartLine,
} from 'lucide-react'
import { motion, useReducedMotion, useSpring } from 'motion/react'
import { projects } from './data'


function Workflow({ steps }) {
  return (
    <div className="flow">
      {steps.map((step, i) => {
        const Icon = [Boxes, Play, ChartLine][i]
        return (
          <div key={step}>
            {i > 0 && <ArrowRight size={16} />}
            <span>
              <Icon size={20} />
              {step}
            </span>
          </div>
        )
      })}
    </div>
  )
}

function Preview({ project }) {
  const { visual } = project
  if (visual === 'portfolio') {
    return (
      <img
        className="preview portfolio-preview"
        src="/stock-portfolio.png"
        alt="Historical portfolio value ending at $7,893.81 and efficient frontier comparing return with volatility"
      />
    )
  }
  if (visual === 'loan') {
    return (
      <div className="preview loan-preview" role="img" aria-label="Loan feature correlations and interest rate distributions for fully paid and charged-off loans">
        <img src="/loan-correlation.png" alt="" />
        <img src="/loan-interest.png" alt="" />
      </div>
    )
  }
  if (visual === "qa") {
    return (
      <img
        className="preview qa-preview"
        src="/qa-workflow.png"
        alt="QA workflow from workbook preparation through Copilot evidence collection, validation, scoring and export"
      />
    )
  }
  return (
    <div className="preview" aria-hidden="true">
      <div>
        {visual === 'checks' ? (
          <div className="checks">
            {['Schema', 'Required fields', 'Unique keys'].map((label, i) => (
              <div className="row" key={label}>
                {label}
                <meter min="0" max="100" value={[100, 95, 86][i]} />
                {[100, 95, 86][i]}%
              </div>
            ))}
          </div>
        ) : (
          <svg viewBox="0 0 300 110">
            <path
              d="M0 10H300M0 40H300M0 70H300M0 100H300"
              stroke="var(--ink)"
              opacity=".12"
            />
            {visual === 'bars' ? (
              [20, 38, 30, 56, 43, 69, 58, 81, 60, 70, 90, 78].map((h, i) => (
                <rect
                  key={i}
                  x={i * 25 + 5}
                  y={100 - h}
                  width="15"
                  height={h}
                  rx="3"
                  fill={i === 10 ? 'currentColor' : 'var(--ink)'}
                />
              ))
            ) : (
              <>
                <path
                  d="M0 84L30 78L60 46L90 66L120 38L150 53L180 25L210 39L240 18L270 31L300 8"
                  fill="none"
                  stroke="var(--ink)"
                  strokeWidth="2"
                />
                <path
                  d="M0 92L30 71L60 55L90 59L120 46L150 41L180 32L210 29L240 25L270 19L300 13"
                  fill="none"
                  stroke="currentColor"
                  strokeDasharray="5 3"
                  strokeWidth="3"
                />
              </>
            )}
          </svg>
        )}
      </div>
    </div>
  )
}

function Badges({ stack }) {
  return (
    <div className="badges">
      {stack.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  )
}

function Detail({ project: p }) {
  return (
    <>
      <h3>Problem</h3>
      <p>{p.problem}</p>
      <Workflow steps={p.steps} />
      <h3>Approach</h3>
      <p>{p.approach}</p>
      <Badges stack={p.stack} />
      {p.result && <p>{p.result}</p>}
      {p.github && <a href={p.github}>GitHub ↗</a>}
      {p.demo && <a href={p.demo}>Open project ↗</a>}
    </>
  )
}

function RoleDetail({ job }) {
  return (
    <>
      <a className="company" href={job.link}>
        <img width="32" height="32" src={job.logo} alt="" />
        {job.company} <ArrowUpRight size={16} />
      </a>
      <p>{job.description}</p>
      <Badges stack={job.stack} />
    </>
  )
}

function Card({ item, index, open, select }) {
  const job = Boolean(item.company)
  const title = item.role ?? item.title
  const front = useRef(null)
  const back = useRef(null)
  const reduced = useReducedMotion()
  const x = useSpring(0)
  const y = useSpring(0)

  function reset() {
    x.set(0)
    y.set(0)
  }

  function tilt(event) {
    if (open || reduced || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set(2 * (event.clientX - rect.left) / rect.width - 1)
    y.set(2 * (event.clientY - rect.top) / rect.height - 1)
  }

  const close = useCallback(() => {
    select(null)
    requestAnimationFrame(() => front.current?.focus({ preventScroll: true }))
  }, [select])

  useEffect(() => {
    if (!open) return
    back.current.scrollTop = 0
    back.current.focus({ preventScroll: true })
    function escape(event) {
      if (event.key === 'Escape') close()
    }
    document.addEventListener('keydown', escape)
    return () => document.removeEventListener('keydown', escape)
  }, [open, close])

  return (
    <motion.article
      className={open ? 'flipped' : ''}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.32, delay: (index % 2) * 0.05 }}
      onPointerMove={tilt} onPointerLeave={reset} onPointerCancel={reset}
      style={{ '--x': x, '--y': y }}
    >
      <div className="turn">
        <div className="face" inert={open}>
          {!job && <Preview project={item} />}
          <div className="copy">
            <b>{item.date ?? item.category}</b>
            <h3>
              <button ref={front} onClick={() => { reset(); select(item) }}>
                {title}<ArrowUpRight />
              </button>
            </h3>
            {job && <span className="company">
              <img width="32" height="32" src={item.logo} alt="" />
              {item.company}
            </span>}
            <p>{job ? item.description.split('. ')[0] + '.' : item.problem}</p>
            <Badges stack={item.stack} />
          </div>
        </div>
        <div className="face reverse" inert={!open}>
          <div className="row">
            <h3>{title}</h3>
            <button aria-label="Back to front" onClick={close}>
              <RotateCcw size={20} />
            </button>
          </div>
          <div className="details" ref={back} tabIndex={0} role="region" aria-label={title}>
            <b>{item.date ?? item.category}</b>
            {job ? <RoleDetail job={item} /> : <Detail project={item} />}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function Work({ roles }) {
  const [selected, select] = useState(null)
  return (
    <>
      {[
        ['experience', 'Experience', 'Where I’ve worked', roles],
        ['work', 'Projects', 'Selected work', projects],
      ].map(([id, label, title, items]) => (
        <section className="wrap block" id={id} key={id}>
          <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <b>{label}</b>
            <h2><AnimatedText text={title} /></h2>
          </motion.div>
          <div className="grid">
            {items.map((item, i) => (
              <Card key={item.title ?? item.company + item.date} item={item} index={i}
                open={selected === item} select={select} />
            ))}
          </div>
        </section>
      ))}
    </>
  )
}
