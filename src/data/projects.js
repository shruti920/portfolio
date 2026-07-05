const projects = [
  {
    id: 1,
    slug: "hostel-grievance-portal",

    title: "Hostel Grievance Portal",

    subtitle:
      "Institute-wide grievance management system — IIT Bhubaneswar",

    year: "2025",

    accent: "red",

    image: "/images/projects/hostel.png",

    overview:
      "Designed and built an institute-wide grievance platform replacing manual complaint workflows across six hostels with automated routing, real-time tracking, and role-based approvals.",

    description:
      "Designed and built an end-to-end digital grievance system replacing manual complaint workflows across six institute hostels. Implemented a four-level role-based approval pipeline, Google OAuth authentication, automated complaint routing, and real-time complaint tracking.",

    problem:
      "Students relied on manual complaint handling, resulting in delayed responses, poor visibility, and inefficient communication between hostel offices, wardens, and the chief warden.",

    solution:
      "Built a centralized grievance platform with automated category-based routing, Google OAuth authentication, and a four-level approval workflow that streamlined complaint resolution across the institute.",

    features: [
      "Google OAuth Authentication",
      "4-Level Role-Based Access Control",
      "Automated Complaint Routing",
      "Real-Time Complaint Tracking",
      "Admin Dashboard",
    ],

    highlights: [
      "4-Level RBAC",
      "Google OAuth",
      "Real-Time Tracking",
      "Automated Routing",
      "Institute Deployment",
    ],

    tech: [
      "Next.js",
      "Google OAuth",
      "MongoDB",
      "Tailwind CSS",
      "RBAC",
    ],

    challenges: [
  "Designed a secure 4-level role hierarchy without privilege escalation.",
  "Implemented automated routing logic for multiple complaint categories.",
  "Maintained real-time status updates across different user roles."
],

learnings: [
  "Designing scalable RBAC systems",
  "Building production-ready authentication flows",
  "Structuring large Next.js applications"
],

results: [
  "Currently under testing across 6 IIT Bhubaneswar hostels",
  "Eliminated manual complaint forwarding",
  "Improved transparency with live complaint tracking"
],

    github: "",

    live: "https://hostel-grievance-gamma.vercel.app",
  },

  {
    id: 2,

    slug: "finova",

    title: "Finova",

    subtitle:
      "Personal finance dashboard with live cashflow tracking",

    year: "2025",

    accent: "blue",

    image: "/images/projects/finova.png",

    overview:
      "A modern finance dashboard helping users understand spending habits using live analytics, smart categorization, and proactive financial insights.",

    description:
      "Built a finance dashboard featuring live cashflow visualization, intelligent expense categorization, threshold-based budget alerts, recurring bill prediction, and savings goal tracking.",

    problem:
      "Managing personal finances across multiple accounts often lacks automation, clear visualization, and actionable insights for smarter spending.",

    solution:
      "Developed a personal finance dashboard that categorizes expenses automatically, predicts recurring bills, visualizes cashflow, and sends intelligent budget alerts.",

    features: [
      "Live Cashflow Dashboard",
      "Expense Categorization",
      "Recurring Bill Detection",
      "Budget Alerts",
      "Savings Goal Tracking",
    ],

    highlights: [
      "Live Analytics",
      "Budget Alerts",
      "Bill Prediction",
      "Savings Goals",
      "Expense Categorization",
    ],

    tech: [
      "Next.js",
      "REST APIs",
      "Recharts",
      "Tailwind CSS",
    ],

    challenges: [
  "Categorizing transactions accurately.",
  "Detecting recurring bills automatically.",
  "Visualizing large financial datasets."
],

learnings: [
  "Financial dashboard UX",
  "Advanced chart visualization",
  "Efficient REST API integration"
],

results: [
  "Real-time dashboard updates",
  "Automated savings insights",
  "Interactive budgeting experience"
],

    github: "",

    live: "https://finova-snowy.vercel.app",
  },

  {
    id: 3,

    slug: "cryptobyte",

    title: "CryptoByte",

    subtitle:
      "Crypto trading dashboard with sentiment-driven insights",

    year: "2025",

    accent: "yellow",

    image: "/images/projects/cryptobyte.png",

    overview:
      "Real-time crypto intelligence platform combining market data, sentiment analysis, and on-chain monitoring.",

    description:
      "Built a crypto dashboard integrating Binance market data, NLP-based sentiment aggregation from social platforms, portfolio analytics, and on-chain anomaly detection.",

    problem:
      "Crypto traders often need to switch between multiple platforms to monitor prices, sentiment, and on-chain activity before making investment decisions.",

    solution:
      "Created a unified trading dashboard that combines Binance market data, AI-powered sentiment analysis, portfolio monitoring, and on-chain anomaly detection into a single experience.",

    features: [
      "Live Binance API Integration",
      "AI Sentiment Analysis",
      "Portfolio Tracking",
      "On-chain Monitoring",
      "Volatility Alerts",
    ],

    highlights: [
      "Binance API",
      "NLP",
      "Portfolio Tracking",
      "On-chain Analytics",
      "Real-Time Dashboard",
    ],

    tech: [
      "Next.js",
      "Binance API",
      "NLP",
      "Chart.js",
    ],

    challenges: [
  "Handling high-frequency Binance API updates.",
  "Combining sentiment data from multiple platforms.",
  "Detecting on-chain anomalies."
],

learnings: [
  "Streaming APIs",
  "NLP integration",
  "Blockchain analytics"
],

results: [
  "Real-time market monitoring",
  "Unified crypto intelligence dashboard",
  "AI-assisted trading insights"
],

    github: "",

    live: "https://cryptobyte-xi.vercel.app",
  },
];

export default projects;