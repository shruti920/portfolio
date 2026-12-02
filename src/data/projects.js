// Facts come from the resume, the repos and the live sites. Client site marketing numbers are never used.

export const featured = [
  {
    slug: "quest-to-crown",
    title: "Quest to Crown",
    kind: "Client work",
    status: "Live",
    year: "2026",
    vignette: "qtc",
    oneLiner: "Exam-prep platform for SSC, Banking, JEE, NEET, CTET, BPSC and RRB aspirants.",
    role: "Built the entire platform for the client, from design to deployment.",
    highlights: [
      "Live with 100 enrolled students in its first week.",
      "Bilingual (English and Hindi) test engine with negative marking and timed sessions.",
      "Four roles (student, teacher, technical, admin) enforced with Supabase row-level security and SECURITY DEFINER functions.",
    ],
    details: {
      problem:
        "Aspirants preparing for government and entrance exams needed affordable practice that feels like the real computer-based test, in the language they think in.",
      built: [
        "A computer-based test arena with English and Hindi on every question, a language switch mid-test, negative marking and timed sessions.",
        "Courses, test series, leaderboards and a master question bank with subject and topic filters.",
        "Separate workspaces for students, teachers, technical staff and admins.",
        "Razorpay checkout with amounts verified on the server and webhook validation.",
      ],
      engineering: [
        "Access control lives in the database: Supabase row-level security plus SECURITY DEFINER functions, so no screen can read or change what its role should not.",
        "Questions are archived instead of deleted, so tests that already use them never break.",
        "CSRF protection and audit logging on sensitive actions.",
        "Runs on Cloudflare Workers with files on Cloudflare R2.",
      ],
      outcome: ["100 enrolled students in the first week after launch."],
    },
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Cloudflare", "Razorpay", "Tailwind CSS"],
    live: "https://questtocrown.com",
    code: null,
    image: "/images/work/qtc.webp",
    full: "/images/work/qtc-full.webp",
    fullHeight: 3500,
  },
  {
    slug: "hostel-grievance-portal",
    title: "Hostel Grievance Portal",
    kind: "IIT Bhubaneswar",
    status: "Live",
    year: "2025",
    vignette: "hostel",
    oneLiner: "Institute-wide complaint system for the six hostels of IIT Bhubaneswar.",
    role: "Sole developer: designed, built and shipped it.",
    highlights: [
      "In production for 3,000+ students across 6 hostels.",
      "Four-tier access: Student → Hall Office → Warden → Chief Warden, with Google sign-in.",
      "Complaints route themselves by category and move Pending → In Progress → Resolved in real time.",
    ],
    details: {
      problem:
        "Hostel complaints were passed around by hand, so students could not see where a complaint was and offices lost track of them.",
      built: [
        "Google sign-in limited to institute accounts.",
        "Automatic routing by category (maintenance, electrical, internet) to the right office.",
        "A live status pipeline that every role can follow: Pending → In Progress → Resolved.",
        "Dashboards for hall offices, wardens and the chief warden.",
      ],
      engineering: [
        "Four-tier role-based access with no way to act above your role; zero access-control incidents since launch.",
        "Manual dispatch removed entirely.",
      ],
      outcome: ["Live for 3,000+ students across 6 hostels."],
    },
    stack: ["Next.js", "TypeScript", "NextAuth", "Google OAuth", "Appwrite"],
    live: "https://hostel-grievance-gamma.vercel.app",
    code: "https://github.com/shruti920/Hostel-Grievance",
    image: "/images/work/hostel.webp",
    full: null,
  },
  {
    slug: "collegeyaari",
    title: "CollegeYaari",
    kind: "Client work",
    status: "Live",
    year: "2026",
    vignette: "collegeyaari",
    oneLiner: "JEE and NEET college guidance: a rank-based predictor, counselling bookings and mentors.",
    role: "Built the entire platform for the client, including the admin panel.",
    highlights: [
      "Rank-based college predictor with Gemini-written analysis under a daily call cap.",
      "Cutoff data pipeline: upload CSV or Excel, check, diff, publish and roll back.",
      "Razorpay counselling plans with coupons, refunds and a signed webhook.",
    ],
    details: {
      problem:
        "Students and parents choosing colleges after JEE or NEET get scattered cutoff data and no one to ask. The client wanted one place for predictions, guidance and mentorship.",
      built: [
        "A predictor that turns a rank into college bands, with an AI-written analysis.",
        "A college directory where every number has a source and a date.",
        "Counselling plans with Razorpay payments, invoices and mentor slot booking.",
        "A counselling calendar with reminders, free study material with an in-browser PDF reader, news and a blog.",
        "A full admin panel: content, colleges (with AI drafting from a brochure), cutoffs, bookings, refunds, roles and an audit log.",
      ],
      engineering: [
        "Phone OTP and Google sign-in through Firebase Authentication, with Cloudflare Turnstile bot checks.",
        "Firestore security rules covered by tests that run in GitHub Actions, alongside lint, type checks and unit tests.",
        "Images and PDFs on Cloudflare R2; a daily scheduled job for reminders.",
        "Privacy tools: parent consent, download my data, delete my account.",
      ],
      outcome: ["Live at collegeyaari.in."],
    },
    stack: ["Next.js", "TypeScript", "Firebase", "Razorpay", "Gemini", "Cloudflare", "GitHub Actions", "Vitest"],
    live: "https://www.collegeyaari.in",
    code: null,
    image: "/images/work/collegeyaari.webp",
    full: "/images/work/collegeyaari-full.webp",
    fullHeight: 3500,
  },
  {
    slug: "sieve",
    title: "Sieve",
    kind: "Personal project",
    status: "In progress",
    year: "2026",
    vignette: "sieve",
    oneLiner: "A job-matching agent that has to justify every yes and every no.",
    role: "Designed and built it alone: ingestion, matching, the agent and the web app.",
    highlights: [
      "Reads ~12.6k jobs from 112 company job boards across 4 applicant tracking systems, every day.",
      "98.6% of jobs are decided by plain rules, with evidence, before any LLM is called.",
      "Every fact the LLM extracts needs a quote from the posting, and code checks it.",
    ],
    details: {
      problem:
        "Job boards show interns and freshers hundreds of roles that do not fit them, with no reason why. Sieve keeps the few that fit and says why for each one.",
      built: [
        "Daily ingestion from Greenhouse, Lever, Ashby and SmartRecruiters boards, kept in sync as jobs open, change and close.",
        "A rules layer that decides most jobs with evidence; an LLM extraction step for the rest using structured outputs.",
        "Hybrid search (keyword and vector, merged with reciprocal rank fusion), then an LLM rerank with grounded reasons and gaps.",
        "An agent with tools and preference memory; dealbreakers are enforced in SQL, so it cannot suggest a job you ruled out.",
        "A web app: landing page, job search, agent chat, “judge my fit” and an evaluation page.",
      ],
      engineering: [
        "Python and FastAPI backend; Postgres with pgvector; local embeddings.",
        "Free Gemini and Groq models with structured outputs.",
        "An evaluation harness with personas and labelled pairs, scored with precision@5 and nDCG@10 across many system variants.",
      ],
      outcome: ["Work in progress. Public on GitHub."],
    },
    stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Gemini", "Groq", "Next.js"],
    live: "https://seive2005.vercel.app",
    code: "https://github.com/shruti920/sieve",
    image: "/images/work/sieve.webp",
    full: null,
  },
];

export const more = [
  {
    title: "EduBatch",
    oneLiner: "Batches, fees, attendance and notices for small coaching institutes, with Razorpay payments.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Razorpay"],
    live: "https://edu-batch-shruti.vercel.app",
    code: "https://github.com/shruti920/EduBatch",
    image: null,
  },
  {
    title: "GrowEasy CSV Importer",
    oneLiner: "Turns ad and CRM exports into clean, validated leads with AI column mapping.",
    stack: ["Next.js", "TypeScript", "Gemini", "Framer Motion"],
    live: "https://groweasy-csv-importer-five-xi.vercel.app",
    code: "https://github.com/shruti920/groweasy-csv-importer",
    image: "/images/work/groweasy.webp",
  },
  {
    title: "Finova",
    oneLiner: "Personal finance dashboard with cashflow tracking, budget alerts and bill detection.",
    stack: ["Next.js", "Recharts", "REST APIs"],
    live: "https://finova-snowy.vercel.app",
    code: "https://github.com/shruti920/Finova",
    image: "/images/work/finova.webp",
  },
  {
    title: "CryptoByte",
    oneLiner: "Crypto dashboard with live Binance data and sentiment signals.",
    stack: ["Next.js", "Binance API", "NLP"],
    live: "https://cryptobyte-xi.vercel.app",
    code: "https://github.com/shruti920/CryptoByte",
    image: "/images/work/cryptobyte.webp",
  },
];

export function getProject(slug) {
  return featured.find((p) => p.slug === slug);
}
