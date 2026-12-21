export const profile = {
  name: 'Jordan Lee',
  initials: 'JL',
  affiliation: 'Waterloo Engineering',
  email: '',
  github: '',
  linkedin: '',
  resume: '',
  focus: [
    'Machine learning',
    'Data science',
    'Software engineering',
    'Thoughtful product design',
  ],
  tagline: 'Software · Machine learning · Data science',
  headline: ['Make complex', 'things', 'simple.'],
  intro:
    'Engineering systems that are reliable under the hood and intuitive on the surface. Studying engineering at the University of Waterloo.',
  facts: [
    'University of Waterloo',
    'Engineering undergraduate',
    'ML / Data / SWE',
  ],
  experience: [
    [
      'University of Waterloo',
      'Engineering undergraduate',
      'My interests span applied machine learning, data analysis and the backend systems that connect models to applications.',
    ],
    [
      'Technical focus',
      'Software and data systems',
      'I’m exploring how to make experiments reproducible, validate incoming data and design APIs that are easy to debug.',
    ],
  ],
  about:
    'I like working on both sides of an interface. When a prediction changes, I want to trace it back to the inputs and give the person using the tool a clear way to see what changed.',
  contact:
    'I’d love to hear about engineering opportunities in software, machine learning and data.',
}

export const projects = [
  {
    title: 'ML Workflow Platform',
    category: 'Machine learning',
    problem:
      'Comparing model runs gets difficult when inputs and settings live in separate notebooks.',
    approach:
      'Save a versioned task definition for each run. A Python worker executes the steps and returns scores through an API so the interface can compare runs side by side.',
    stack: ['Python', 'React', 'REST API'],
    steps: ['Configure', 'Run', 'Evaluate'],
    visual: 'workflow',
  },
  {
    title: 'Data Quality Pipeline',
    category: 'Data science',
    problem: 'Missing fields and duplicate records can quietly skew a report.',
    approach:
      'Validate field types and required values in batches. Write rejected rows to a separate table with a reason code so they can be corrected and replayed.',
    stack: ['Python', 'Pandas', 'SQL'],
    steps: ['Ingest', 'Validate', 'Publish'],
    visual: 'checks',
  },
  {
    title: 'Analytics Workspace',
    category: 'Software engineering',
    problem:
      'A static report makes it hard to isolate the source of a traffic spike.',
    approach:
      'Translate date and segment filters into parameterized queries. Return aggregated counts and cancel stale requests when the selection changes.',
    stack: ['React', 'JavaScript', 'SQL'],
    steps: ['Filter', 'Aggregate', 'Render'],
    visual: 'bars',
  },
  {
    title: 'Demand Forecasting',
    category: 'Machine learning',
    problem:
      'Random train and test splits can make a forecast look more reliable than it is.',
    approach:
      'Use rolling time windows to test on unseen weeks. Compare each forecast with a seasonal baseline and plot residuals by day of the week.',
    stack: ['Python', 'Scikit-learn', 'Matplotlib'],
    steps: ['Prepare', 'Forecast', 'Backtest'],
    visual: 'forecast',
  },
]
