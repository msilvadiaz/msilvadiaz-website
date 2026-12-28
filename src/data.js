export const profile = {
  "name": "Martin Silva-Diaz",
  "initials": "MS",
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
  "tagline": "Engineering Undergraduate · University of Waterloo",
  "headline": [
    "Martin",
    "Silva-Diaz",
    "."
  ],
  "intro": "Engineering student at the University of Waterloo, specializing in artificial intelligence. Outside of school I like to lift weights & watch sports.",
  "facts": [
    "Waterloo Engineering",
    "AI specialization",
    "From Peru"
  ],
  "experience": [
    {
      "role": "Data Science Intern",
      "company": "Scotiabank",
      "description": "I built a Python pipeline that automated model evaluations through Copilot and improved classification accuracy by 11%. I also analyzed thousands of conversation excerpts to identify recurring themes and built Power BI dashboards to compare A/B test results. I discussed the findings in Spanish with colleagues in Colombia.",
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
      "description": "I used VBA to automate monthly Excel reports and built a tool that grouped trades by category for analysis. This reduced manual work and made reporting more consistent. I also reviewed client trades for quality checks that informed communications with external agencies.",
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
      "description": "I developed risk-based quality and testing plans for more than 500 thermoplastic products used in municipal water systems across North America. I worked with engineers and quality teams across plants to meet regulatory requirements and designed forms to record and measure defects that could pose safety risks.",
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
  "about": "I’m originally from Peru and now study engineering at Waterloo. I enjoy applying what I’ve learned in programming and statistics to machine learning and AI projects. At Scotiabank, I used those skills to evaluate how accurately language models classified conversations.",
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
