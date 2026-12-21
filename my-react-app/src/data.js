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
      "description": "Automation in Scotiabank Colombia operations",
      "date": "Sep 2026 – Dec 2026",
      "logo": "/scotiabank.png",
      "logoAlt": "Scotiabank logo",
      "link": "https://www.scotiabank.com/ca/en/about.html"
    },
    {
      "role": "Business Analyst Intern",
      "company": "Scotia Wealth Management",
      "description": "Automated documentation workflows & monitored trade activity.",
      "date": "Jan 2026 – Apr 2026",
      "logo": "/scotiabank.png",
      "logoAlt": "Scotiabank logo",
      "link": "https://www.scotiawealthmanagement.com/ca/en/about-us.html"
    },
    {
      "role": "Autonomy Software Developer",
      "company": "Waterloo Aerial Robotics Group",
      "description": "Designed parameter verification & data processing system for reliability testing.",
      "date": "Aug 2025 – Dec 2025",
      "logo": "/WARG.png",
      "logoAlt": "Waterloo Aerial Robotics Group logo",
      "link": "https://www.uwarg.com/"
    },
    {
      "role": "Compliance Analyst Intern",
      "company": "IPEX by Aliaxis",
      "description": "Developed product quality documentation to support manufacturing operations across North America.",
      "date": "May 2025 – Aug 2025",
      "logo": "/IPEX.png",
      "logoAlt": "IPEX logo",
      "link": "https://ipexna.com/"
    }
  ],
  "about": "I’m originally from Peru. My interests span data science, software development, and finance. My work has taken me from testing autonomous aircraft software to automating documentation and monitoring trades in wealth management.",
  "contact": "Interested in working together? I’d love to hear about opportunities in data science, software development, and finance."
}

export const projects = [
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
