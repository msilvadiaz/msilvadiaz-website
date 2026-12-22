export const profile = {
  "name": "Martin Silva-Diaz",
  "initials": "MS",
  "affiliation": "Waterloo Engineering",
  "github": "https://github.com/msilvadiaz",
  "linkedin": "https://www.linkedin.com/in/martinsilvadiaz/",
  "email": "martin.eduardo.silva.diaz@gmail.com",
  "resume": "/Resume_Martin_Silva-Diaz.pdf",
  "focus": [
    "Artificial intelligence",
    "Data science",
    "Software development",
    "Finance"
  ],
  "tagline": "Management Engineering · University of Waterloo",
  "headline": [
    "Martin",
    "Silva-Diaz",
    "."
  ],
  "intro": "I study Management Engineering at the University of Waterloo, specializing in artificial intelligence. I build software to analyze financial data and automate everyday tasks.",
  "facts": [
    "Waterloo Engineering",
    "AI specialization",
    "From Peru"
  ],
  "experience": [
    {
      "role": "Data Science Intern",
      "company": "Scotiabank",
      "description": "Built a Python pipeline for Scotiabank’s Colombia operations that automated AI quality assessments and improved model accuracy by 11%.",
      "date": "Sep 2026 – Dec 2026",
      "logo": "/scotiabank.png",
      "logoAlt": "Scotiabank logo",
      "link": "https://www.scotiabank.com/ca/en/about.html",
      "stack": [
        "Python",
        "LLM orchestration"
      ]
    },
    {
      "role": "Business Analyst Intern",
      "company": "Scotia Wealth Management",
      "description": "Automated Excel reports with VBA and built a tool to group monthly trades for analysis. Reviewed trading activity and client records with compliance and anti-money laundering teams.",
      "date": "Jan 2026 – Apr 2026",
      "logo": "/scotiabank.png",
      "logoAlt": "Scotiabank logo",
      "link": "https://www.scotiawealthmanagement.com/ca/en/about-us.html",
      "stack": [
        "Excel VBA",
        "Trade analysis",
        "AML"
      ]
    },
    {
      "role": "Compliance Analyst Intern",
      "company": "IPEX by Aliaxis",
      "description": "Developed quality plans for over 500 thermoplastic products used in municipal water systems. Worked with engineers across plants to document defects and standardize compliance checks.",
      "date": "May 2025 – Aug 2025",
      "logo": "/IPEX.png",
      "logoAlt": "IPEX logo",
      "link": "https://ipexna.com/",
      "stack": [
        "Quality assurance",
        "Risk assessment"
      ]
    }
  ],
  "about": "I’m originally from Peru. My interests span data science, software development, and finance. My work has taken me from quality planning for water infrastructure products to automating documentation and monitoring trades in wealth management.",
  "contact": "Interested in working together? I’d love to hear about opportunities in data science, software development, and finance."
}

export const projects = [
  {
    "title": "AI QA Assessment System",
    "category": "Automation",
    "problem": "How can QA teams automate model inference and improve assessment accuracy?",
    "steps": ["Process", "Infer", "Assess"],
    "visual": "workflow",
    "approach": "Built an end-to-end Python pipeline to process data and orchestrate LLM calls. A custom standalone interface runs the pipeline and automates inference through Copilot in the browser.",
    "result": "Improved model accuracy by 11% over the previous model.",
    "stack": ["Python", "Copilot", "LLM orchestration"]
  },
  {
    "title": "Stock Portfolio Analysis Tool",
    "category": "Finance",
    "problem": "How can investors compare portfolio performance and choose an allocation that fits their risk preferences?",
    "steps": [
      "Track",
      "Analyze",
      "Allocate"
    ],
    "visual": "forecast",
    "approach": "Developed a full-stack portfolio analysis platform that tracks customized portfolios, visualizes performance, computes the efficient frontier and recommends allocations based on risk preferences.",
    "stack": [
      "Pandas",
      "Python Flask",
      "React"
    ],
    "demo": "https://portfolio-metrics-analyzer.vercel.app/"
  },
  {
    "title": "Loan Risk Machine Learning Model",
    "category": "Machine learning",
    "problem": "How well can different models predict loan defaults when defaults are a minority of the training data?",
    "steps": [
      "Prepare",
      "Train",
      "Compare"
    ],
    "visual": "workflow",
    "approach": "Created a loan default prediction workflow using LendingClub data, including exploratory analysis, feature engineering, class imbalance handling, and model comparison across Logistic Regression, XGBoost, and Random Forest.",
    "stack": [
      "Pandas",
      "Scikit-learn",
      "XGBoost"
    ],
    "github": "https://github.com/msilvadiaz/Loan-Risk-Machine-Learning-Model"
  },
  {
    "title": "Financial Budgeting & Planning Tool",
    "category": "Automation",
    "problem": "How can a budget stay accurate as new expenses are entered?",
    "steps": [
      "Record",
      "Validate",
      "Visualize"
    ],
    "visual": "bars",
    "approach": "Developed an Excel VBA budgeting tool that automates expense tracking and visualization and incorporates real-time data validation for reliable calculations.",
    "stack": [
      "VBA",
      "Excel"
    ],
    "demo": "https://1drv.ms/x/c/97312058463c78a7/EZD8pGZI12dJu1apDoR1V9MBy-U9vMZ0jaTrpHZwkfI0WQ?e=WLXfC5"
  }
]
