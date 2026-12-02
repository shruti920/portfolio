import {
  SiNextdotjs, SiReact, SiTypescript, SiJavascript, SiTailwindcss, SiFramer,
  SiNodedotjs, SiExpress, SiPython, SiFastapi, SiPostgresql, SiSupabase, SiFirebase,
  SiMongodb, SiAppwrite, SiGooglegemini, SiRazorpay, SiCloudflare, SiVercel,
  SiGithubactions, SiVitest, SiGit, SiFigma,
} from "react-icons/si";

export const categories = [
  { id: "front", label: "Frontend" },
  { id: "back", label: "Backend & data" },
  { id: "ai", label: "AI" },
  { id: "ship", label: "Ship & design" },
];

const QTC = "Quest to Crown";
const CY = "CollegeYaari";
const HG = "Hostel Portal";
const SV = "Sieve";
const EB = "EduBatch";
const GE = "GrowEasy";

// usedIn lists only projects whose code uses the tool.
export const tools = [
  { name: "Next.js", icon: SiNextdotjs, cat: "front", usedIn: [QTC, CY, HG, SV, GE] },
  { name: "React", icon: SiReact, cat: "front", usedIn: [QTC, CY, HG, SV, EB, GE] },
  { name: "TypeScript", icon: SiTypescript, cat: "front", usedIn: [QTC, CY, HG, SV, GE] },
  { name: "JavaScript", icon: SiJavascript, cat: "front", usedIn: [EB, "this portfolio"] },
  { name: "Tailwind CSS", icon: SiTailwindcss, cat: "front", usedIn: [QTC, CY, HG, EB, GE] },
  { name: "Framer Motion", icon: SiFramer, cat: "front", usedIn: [QTC, CY, GE] },
  { name: "Node.js", icon: SiNodedotjs, cat: "back", usedIn: [EB] },
  { name: "Express", icon: SiExpress, cat: "back", usedIn: [EB] },
  { name: "Python", icon: SiPython, cat: "back", usedIn: [SV] },
  { name: "FastAPI", icon: SiFastapi, cat: "back", usedIn: [SV] },
  { name: "PostgreSQL", icon: SiPostgresql, cat: "back", usedIn: [QTC, SV] },
  { name: "Supabase", icon: SiSupabase, cat: "back", usedIn: [QTC, SV] },
  { name: "Firebase", icon: SiFirebase, cat: "back", usedIn: [CY] },
  { name: "MongoDB", icon: SiMongodb, cat: "back", usedIn: [EB] },
  { name: "Appwrite", icon: SiAppwrite, cat: "back", usedIn: [HG] },
  { name: "Gemini", icon: SiGooglegemini, cat: "ai", usedIn: [CY, SV, GE] },
  { name: "Groq", icon: null, cat: "ai", usedIn: [SV] },
  { name: "pgvector", icon: null, cat: "ai", usedIn: [SV] },
  { name: "Razorpay", icon: SiRazorpay, cat: "ship", usedIn: [QTC, CY, EB] },
  { name: "Cloudflare", icon: SiCloudflare, cat: "ship", usedIn: [QTC, CY] },
  { name: "Vercel", icon: SiVercel, cat: "ship", usedIn: [HG, SV, EB, GE] },
  { name: "GitHub Actions", icon: SiGithubactions, cat: "ship", usedIn: [CY] },
  { name: "Vitest", icon: SiVitest, cat: "ship", usedIn: [CY] },
  { name: "Git", icon: SiGit, cat: "ship", usedIn: ["every project"] },
  { name: "Figma", icon: SiFigma, cat: "ship", usedIn: ["design work"] },
];
