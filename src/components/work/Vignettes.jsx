"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

// Small looping demos that play over a project's screenshot while it is hovered (or in view on touch).
// The data in them is illustrative, and each card says so.

function useStep(active, count, ms) {
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => setStep((s) => (s + 1) % count), ms);
    return () => {
      clearInterval(id);
      setStep(0);
    };
  }, [active, count, ms]);
  return active ? step : 0;
}

function Card({ label, children }) {
  return (
    <div className="w-[272px] rounded-[16px] bg-paper p-4 text-ink shadow-[0_24px_48px_-16px_rgba(0,0,0,0.55)]">
      <div className="mb-3 flex items-center justify-between font-mono text-12 text-mute">
        <span>{label}</span>
        <span className="rounded-full bg-[#e8e3d8] px-2">demo</span>
      </div>
      {children}
    </div>
  );
}

const ease = [0.16, 1, 0.3, 1];

/* Quest to Crown: one question flips English ⇄ Hindi, an answer is picked, +4 marks. */
function Qtc({ active }) {
  const step = useStep(active, 5, 1300);
  const hi = step === 1 || step === 2;
  const picked = step >= 2;
  const scored = step >= 3;
  const q = hi
    ? { text: "एक ट्रेन 5 घंटे में 300 किमी चलती है। उसकी गति क्या है?", opts: ["50 किमी/घंटा", "60 किमी/घंटा", "65 किमी/घंटा", "75 किमी/घंटा"] }
    : { text: "A train covers 300 km in 5 hours. What is its speed?", opts: ["50 km/h", "60 km/h", "65 km/h", "75 km/h"] };
  return (
    <Card label="Q 14 / 25 · SSC CGL">
      <div className="mb-2 flex gap-1 font-mono text-12">
        <span className={`rounded-full px-2 ${!hi ? "bg-yellow" : "bg-[#e8e3d8]"}`}>EN</span>
        <span className={`rounded-full px-2 ${hi ? "bg-yellow" : "bg-[#e8e3d8]"}`}>हिं</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.p
          key={hi ? "hi" : "en"}
          initial={{ opacity: 0, rotateX: -60 }}
          animate={{ opacity: 1, rotateX: 0 }}
          exit={{ opacity: 0, rotateX: 60 }}
          transition={{ duration: 0.35, ease }}
          className="min-h-[48px] text-14 font-medium leading-snug"
        >
          {q.text}
        </motion.p>
      </AnimatePresence>
      <ul className="mt-2 grid grid-cols-2 gap-1">
        {q.opts.map((o, i) => (
          <li
            key={i}
            className={`rounded-[8px] border px-2 py-1 text-12 transition-colors duration-300 ${
              picked && i === 1 ? "border-ink bg-yellow" : "border-line"
            }`}
          >
            <span className="font-mono">{"ABCD"[i]}</span> {o}
          </li>
        ))}
      </ul>
      <div className="mt-3 flex items-center justify-between font-mono text-12">
        <span className="text-mute">−1 if wrong</span>
        <AnimatePresence>
          {scored && (
            <motion.span
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="rounded-full bg-ink px-2 text-paper"
            >
              +4 marks
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </Card>
  );
}

/* CollegeYaari: a rank goes in, three college bands fan out. */
function CollegeYaari({ active }) {
  const step = useStep(active, 4, 1400);
  const rank = "12,480";
  const typed = step === 0 ? rank.slice(0, active ? 3 : 0) : rank;
  const bands = [
    { label: "Safe", n: 14, w: "88%" },
    { label: "Moderate", n: 9, w: "58%" },
    { label: "Reach", n: 5, w: "32%" },
  ];
  return (
    <Card label="College predictor">
      <label className="font-mono text-12 text-mute">JEE Main rank</label>
      <div className="mt-1 flex h-9 items-center rounded-[8px] border border-line px-2 font-mono text-14">
        {typed}
        <span className="ml-px h-4 w-px animate-pulse bg-ink" />
      </div>
      <ul className="mt-3 flex flex-col gap-2">
        {bands.map((b, i) => (
          <motion.li
            key={b.label}
            initial={false}
            animate={step >= 1 ? { opacity: 1, x: 0, rotate: 0 } : { opacity: 0, x: -16, rotate: -4 }}
            transition={{ duration: 0.5, delay: step >= 1 ? i * 0.12 : 0, ease }}
            className="text-12"
          >
            <div className="flex justify-between">
              <span className="font-medium">{b.label}</span>
              <span className="font-mono text-mute">{b.n} colleges</span>
            </div>
            <div className="mt-1 h-1.5 rounded-full bg-[#e8e3d8]">
              <motion.div
                initial={false}
                animate={{ width: step >= 1 ? b.w : "0%" }}
                transition={{ duration: 0.6, delay: step >= 1 ? 0.1 + i * 0.12 : 0, ease }}
                className={`h-full rounded-full ${i === 0 ? "bg-ink" : i === 1 ? "bg-yellow" : "bg-red"}`}
              />
            </div>
          </motion.li>
        ))}
      </ul>
    </Card>
  );
}

/* Hostel portal: a complaint routes itself and moves through the status pipeline. */
function Hostel({ active }) {
  const step = useStep(active, 4, 1300);
  const statuses = ["Pending", "In progress", "Resolved"];
  const s = Math.min(step, 2);
  const roles = ["Student", "Hall Office", "Warden", "Chief Warden"];
  const handler = step === 0 ? 0 : 1;
  return (
    <Card label="Complaint #2041">
      <p className="text-14 font-medium">Ceiling fan not working</p>
      <p className="font-mono text-12 text-mute">Room 214 · Electrical</p>
      <div className="mt-3 flex items-center gap-1">
        {statuses.map((st, i) => (
          <div key={st} className="flex-1">
            <div className={`h-1.5 rounded-full transition-colors duration-500 ${i <= s ? (i === 2 ? "bg-ink" : "bg-yellow") : "bg-[#e8e3d8]"}`} />
            <p className={`mt-1 font-mono text-12 transition-colors ${i === s ? "text-ink" : "text-mute"}`}>{st}</p>
          </div>
        ))}
      </div>
      <p className="mt-3 font-mono text-12 text-mute">Routed to</p>
      <div className="mt-1 flex flex-wrap gap-1">
        {roles.map((r, i) => (
          <span
            key={r}
            className={`rounded-full px-2 font-mono text-12 transition-colors duration-300 ${
              i === handler ? "bg-ink text-paper" : "bg-[#e8e3d8] text-mute"
            }`}
          >
            {r}
          </span>
        ))}
      </div>
    </Card>
  );
}

/* Sieve: jobs drop through the sieve; misfits fall out with their dealbreaker, fits stay with a reason. */
const JOBS = [
  { t: "Backend Intern · Bengaluru", ok: true, why: "Python + SQL in your projects" },
  { t: "Senior SRE · Remote", ok: false, why: "Dealbreaker: 5+ years" },
  { t: "Frontend Intern · Remote", ok: true, why: "React in 4 of your projects" },
  { t: "Sales Executive · Mumbai", ok: false, why: "Dealbreaker: not a fit for SDE" },
];

function Sieve({ active }) {
  const step = useStep(active, JOBS.length + 2, 1000);
  return (
    <Card label="Today's matches">
      <div className="relative">
        <div className="mb-2 h-px w-full bg-[repeating-linear-gradient(90deg,var(--color-ink)_0_6px,transparent_6px_10px)]" />
        <ul className="flex min-h-[176px] flex-col gap-2">
          <AnimatePresence initial={false}>
            {JOBS.map((j, i) =>
              step > i && !(step > i + 1 && !j.ok) ? (
                <motion.li
                  key={j.t}
                  layout
                  initial={{ opacity: 0, y: -24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 80, rotate: 8, transition: { duration: 0.4 } }}
                  transition={{ duration: 0.4, ease }}
                  className={`rounded-[8px] border px-2 py-1 ${j.ok ? "border-ink" : "border-red"}`}
                >
                  <p className="text-12 font-medium">{j.t}</p>
                  <p className={`font-mono text-12 ${j.ok ? "text-mute" : "text-red"}`}>
                    {j.ok ? "✓ " : "✕ "}
                    {j.why}
                  </p>
                </motion.li>
              ) : null
            )}
          </AnimatePresence>
        </ul>
      </div>
    </Card>
  );
}

const MAP = { qtc: Qtc, collegeyaari: CollegeYaari, hostel: Hostel, sieve: Sieve };

export default function Vignette({ kind, active }) {
  const C = MAP[kind];
  return (
    <motion.div
      initial={false}
      animate={active ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
      transition={{ duration: 0.45, ease }}
      className="pointer-events-none"
      aria-hidden="true"
    >
      <C active={active} />
    </motion.div>
  );
}
