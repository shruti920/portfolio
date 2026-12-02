import { Container, Eyebrow } from "@/components/ui/primitives";
import Halftone from "@/components/motion/Halftone";
import WordReveal from "@/components/motion/WordReveal";
import CountUp from "@/components/motion/CountUp";

const LINES = [
  {
    say: "I design it.",
    proof: "Product and UI design in Figma. Secretary of IIT Bhubaneswar's Web & Design Society.",
  },
  {
    say: "I build it.",
    proof: "Full stack, end to end. Sole developer on Quest to Crown, CollegeYaari and the hostel portal.",
  },
  {
    say: "I get it used.",
    proof: "Reached 1,000+ companies, raised ₹2L+ in sponsorships, closed 20 sales in 2 months.",
  },
];

const NUMBERS = [
  { value: 3000, suffix: "+", label: "students use the hostel grievance portal I built" },
  { value: 100, label: "students enrolled in Quest to Crown's first week" },
  { value: 2, prefix: "₹", suffix: "L+", label: "raised in sponsorships for college events" },
];

export default function Manifesto() {
  return (
    <section id="about" data-theme="dark" className="bg-night text-paper" aria-labelledby="what-i-do">
      <div className="motion-safe:hidden">
        <Halftone from="paper" to="night" />
      </div>
      <Container className="py-24 md:py-32">
        <Eyebrow className="text-mute-dark">
          <span id="what-i-do">What I do</span>
        </Eyebrow>

        <div className="mt-12 flex flex-col gap-12 md:gap-16">
          {LINES.map((l) => (
            <div key={l.say} className="grid grid-cols-1 items-end gap-4 md:grid-cols-12 md:gap-8">
              <WordReveal
                as="h2"
                text={l.say}
                className="text-48 font-bold tracking-[-0.03em] md:col-span-7 md:text-76"
              />
              <p className="measure font-mono text-14 text-mute-dark md:col-span-5 md:pb-3">{l.proof}</p>
            </div>
          ))}
        </div>

        <dl className="mt-24 grid grid-cols-1 gap-8 border-t border-line-dark pt-12 sm:grid-cols-3">
          {NUMBERS.map((n) => (
            <div key={n.label}>
              <dt className="sr-only">{n.label}</dt>
              <dd>
                <span className="block font-mono text-48 font-medium tracking-tight text-yellow">
                  <CountUp value={n.value} prefix={n.prefix} suffix={n.suffix} />
                </span>
                <span className="mt-2 block max-w-[28ch] text-16 text-mute-dark">{n.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
