import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'

const panels = {
  Overview: [
    'Performance overview',
    ['Accuracy', '94.8%', 'F1 score', '0.92', 'Avg. latency', '128 ms'],
  ],
  Experiments: [
    'Experiment history',
    ['Run 030', '94.8%', 'Run 029', '94.1%', 'Run 028', '93.6%'],
  ],
  Datasets: [
    'Dataset split',
    ['Training', '8,000', 'Validation', '1,000', 'Test', '1,000'],
  ],
  Settings: [
    'Run configuration',
    ['Model', 'Forest', 'Trees', '120', 'Seed', '42'],
  ],
  Pipeline: [
    'Evaluation pipeline',
    ['Load', '18 ms', 'Transform', '30 ms', 'Predict', '80 ms'],
  ],
}

function Graph() {
  return (
    <>
      <div className="row chartTitle">
        <strong>Evaluation performance</strong>Last 30 runs
      </div>
      <svg
        viewBox="0 0 410 105"
        role="img"
        aria-label="Example evaluation scores trend upward over 30 runs"
      >
        <path d="M0 15H410 M0 56H410 M0 98H410" stroke="black" opacity=".12" />
        <motion.path
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.8 }}
          d="M0 100 C35 96 47 80 78 85 S130 97 159 66 S206 81 240 43 S289 61 329 21 S366 34 410 8"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
        />
        <circle cx="410" cy="8" r="4" fill="currentColor" />
      </svg>
      <div className="row axis">
        Earlier<span>Latest</span>
      </div>
    </>
  )
}

export default function Dashboard() {
  const [view, setView] = useState('Overview')
  const [title, values] = panels[view]
  const control = (name) => (
    <button
      key={name}
      aria-pressed={view === name}
      onClick={() => setView(name)}
    >
      {name}
    </button>
  )
  return (
    <div className="stack">
      <div className="studio">
        <div className="row studioHead">
          <strong>modelkit / studio</strong>
          <i />
        </div>
        <div className="workspace">
          <aside>
            <b>Workspace</b>
            {Object.keys(panels).slice(0, 4).map(control)}
          </aside>
          <div className="panel">
            <b>Model evaluation / demo</b>
            <h2>{title}</h2>
            <div className="tabs">{['Overview', 'Pipeline'].map(control)}</div>
            <AnimatePresence mode="wait">
              <motion.div
                key={view}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.14 }}
              >
                <div className="metrics">
                  {[0, 2, 4].map((i) => (
                    <div key={i}>
                      {values[i]}
                      <strong>{values[i + 1]}</strong>
                    </div>
                  ))}
                </div>
                {view === 'Overview' ? (
                  <Graph />
                ) : (
                  <div className="readout">
                    {{
                      Pipeline: [
                        '01   Load validation set',
                        '02   Normalize feature columns',
                        '03   Generate predictions',
                      ],
                      Experiments: [
                        '030   Random forest · 120 trees',
                        '029   Random forest · 90 trees',
                        '028   Random forest · 60 trees',
                      ],
                      Datasets: [
                        'Source · sample.csv',
                        'Split strategy · stratified',
                        'Target · class label',
                      ],
                      Settings: [
                        'Criterion · Gini impurity',
                        'Maximum depth · 12',
                        'Minimum leaf size · 2',
                      ],
                    }[view].map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        <div className="row studioFoot">
          <span>Interactive product illustration</span>
          <span>
            Built for clarity <ArrowUpRight size={9} />
          </span>
        </div>
      </div>
      <small>Illustrative UI · Not an actual product</small>
    </div>
  )
}
