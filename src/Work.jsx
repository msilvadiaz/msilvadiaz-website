import AnimatedText from './components/AnimatedText'
import { useRef, useState } from 'react'
import {
  ArrowUpRight,
  ArrowRight,
  X,
  Boxes,
  Play,
  ChartLine,
} from 'lucide-react'
import { motion } from 'motion/react'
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

function DetailDialog({ label, title, close, children }) {
  const ref = useRef(null)
  return (
    <motion.dialog
      ref={(node) => {
        ref.current = node
        node?.showModal()
      }}
      aria-labelledby="title"
      onClose={close}
      onClick={(e) => {
        if (e.target === ref.current) ref.current.close()
      }}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
    >
      <article>
        <div className="row">
          <b>{label}</b>
          <button
            aria-label="Close details"
            onClick={() => ref.current.close()}
          >
            <X />
          </button>
        </div>
        <h2 id="title"><AnimatedText text={title} /></h2>
        {children}
      </article>
    </motion.dialog>
  )
}

function Detail({ project: p, close }) {
  return (
    <DetailDialog label={p.category} title={p.title} close={close}>
      <h3><AnimatedText text="Problem" /></h3>
      <p>{p.problem}</p>
      <Workflow steps={p.steps} />
      <h3><AnimatedText text="Approach" /></h3>
      <p>{p.approach}</p>
      <Badges stack={p.stack} />
      {p.result && <p>{p.result}</p>}
      {p.github && <a href={p.github}>GitHub ↗</a>}
      {p.demo && <a href={p.demo}>Open project ↗</a>}
    </DetailDialog>
  )
}

function RoleDetail({ job, close }) {
  return (
    <DetailDialog label={job.date} title={job.role} close={close}>
      <a className="company" href={job.link}>
        <img width="32" height="32" src={job.logo} alt="" />
        {job.company} <ArrowUpRight size={16} />
      </a>
      <p>{job.description}</p>
      <Badges stack={job.stack} />
    </DetailDialog>
  )
}

export function Experience({ roles }) {
  const [selected, select] = useState(null)
  return (
    <section className="wrap block" id="experience">
      <b>Experience</b>
      <h2><AnimatedText text="Where I’ve worked" /></h2>
      <div className="grid">
        {roles.map((job) => (
          <article className="copy" key={job.company + job.date}>
            <b>{job.date}</b>
            <h3>
              <button onClick={() => select(job)} aria-haspopup="dialog">
                {job.role}
                <ArrowUpRight />
              </button>
            </h3>
            <span className="company">
              <img width="32" height="32" src={job.logo} alt="" />
              {job.company}
            </span>
            <Badges stack={job.stack} />
          </article>
        ))}
      </div>
      {selected && <RoleDetail job={selected} close={() => select(null)} />}
    </section>
  )
}

export default function Work() {
  const [selected, select] = useState(null)
  return (
    <section className="wrap block" id="work">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <b>Projects</b>
        <h2><AnimatedText text="Selected work" /></h2>
      </motion.div>
      <div className="grid">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.32, delay: (i % 2) * 0.05 }}
          >
            <Preview project={p} />
            <div className="copy">
              <b>{p.category}</b>
              <h3>
                <button onClick={() => select(p)} aria-haspopup="dialog">
                  {p.title}
                  <ArrowUpRight />
                </button>
              </h3>
              <p>{p.problem}</p>
              <Badges stack={p.stack} />
            </div>
          </motion.article>
        ))}
      </div>
      {selected && <Detail project={selected} close={() => select(null)} />}
    </section>
  )
}
