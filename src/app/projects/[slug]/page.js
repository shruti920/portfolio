import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/layout/Header";
import { Chip, Container, Eyebrow, QuietLink } from "@/components/ui/primitives";
import { featured, getProject } from "@/data/projects";
import SplitText from "@/components/motion/SplitText";
import Reveal from "@/components/motion/Reveal";
import ClipReveal from "@/components/motion/ClipReveal";

export function generateStaticParams() {
  return featured.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return { title: "Not found" };
  return { title: p.title, description: p.oneLiner };
}

function Block({ title, items }) {
  return (
    <Reveal as="section" className="grid grid-cols-1 gap-4 border-t border-line py-12 md:grid-cols-12 md:gap-8">
      <h2 className="text-25 font-semibold md:col-span-4">{title}</h2>
      <ul className="flex flex-col gap-4 md:col-span-8">
        {items.map((it) => (
          <li key={it} className="measure flex gap-3 text-16">
            <span aria-hidden="true" className="mt-[9px] h-1.5 w-1.5 shrink-0 rotate-45 bg-yellow" />
            {it}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  const i = featured.findIndex((x) => x.slug === slug);
  const next = featured[(i + 1) % featured.length];

  return (
    <>
      <Header />
      <main id="main" className="bg-paper pt-16">
        <Container className="pt-12 md:pt-16">
          <Link href="/#work" className="inline-flex h-12 items-center font-mono text-12 uppercase tracking-wider text-mute hover:text-ink">
            ← All work
          </Link>

          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <Reveal trigger="ready" className="flex flex-wrap gap-2">
                <Chip>{p.kind}</Chip>
                <Chip>{p.status}</Chip>
                <Chip>{p.year}</Chip>
              </Reveal>
              <SplitText
                as="h1"
                trigger="ready"
                text={p.title}
                stagger={0.03}
                className="mt-6 text-48 font-bold leading-[0.95] tracking-[-0.04em] md:text-[clamp(4.75rem,8vw,7.5rem)]"
              />
              <Reveal trigger="ready" delay={0.4}>
                <p className="measure mt-6 text-20 md:text-25">{p.oneLiner}</p>
              </Reveal>
            </div>
            <Reveal as="dl" trigger="ready" delay={0.5} className="grid grid-cols-2 gap-6 self-end md:col-span-5">
              <div className="col-span-2">
                <dt className="font-mono text-12 uppercase tracking-wider text-mute">My role</dt>
                <dd className="mt-1 text-16">{p.role}</dd>
              </div>
              <div className="col-span-2">
                <dt className="font-mono text-12 uppercase tracking-wider text-mute">Stack</dt>
                <dd className="mt-1 text-16">{p.stack.join(" · ")}</dd>
              </div>
              <div className="col-span-2 flex flex-wrap gap-6">
                {p.live && <QuietLink href={p.live}>Live site</QuietLink>}
                {p.code && <QuietLink href={p.code}>Code</QuietLink>}
              </div>
            </Reveal>
          </div>

          <ClipReveal delay={0.45} className="mt-12 overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_32px_64px_-32px_rgba(18,18,17,0.35)]">
            <div className="flex h-8 items-center gap-2 border-b border-line px-4">
              <span className="h-2 w-2 rounded-full bg-line" />
              <span className="h-2 w-2 rounded-full bg-line" />
              <span className="h-2 w-2 rounded-full bg-line" />
              <span className="ml-2 font-mono text-12 text-mute">{(p.live || p.code).replace(/^https?:\/\//, "")}</span>
            </div>
            <div className="relative aspect-[16/10]">
              <Image src={p.image} alt={`${p.title} home page`} fill priority sizes="(min-width: 1200px) 1136px, 100vw" className="object-cover object-top" />
            </div>
          </ClipReveal>

          <div className="mt-16">
            <Reveal as="section" className="grid grid-cols-1 gap-4 border-t border-line py-12 md:grid-cols-12 md:gap-8">
              <h2 className="text-25 font-semibold md:col-span-4">The problem</h2>
              <p className="measure text-20 md:col-span-8">{p.details.problem}</p>
            </Reveal>
            <Block title="What I built" items={p.details.built} />
            <Block title="Under the hood" items={p.details.engineering} />
            <Block title="Outcome" items={p.details.outcome} />
          </div>
        </Container>

        <Link href={`/projects/${next.slug}`} data-cursor="Next" className="group relative block overflow-hidden bg-night text-paper">
          <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-red transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
          <Container className="relative flex items-end justify-between gap-6 py-20 md:py-32">
            <div>
              <Eyebrow className="text-mute-dark transition-colors group-hover:text-paper/80">Next project</Eyebrow>
              <p className="mt-4 text-48 font-bold tracking-[-0.04em] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 md:text-95">{next.title}</p>
            </div>
            <span aria-hidden="true" className="text-61 transition-transform duration-500 group-hover:-rotate-45 md:text-95">→</span>
          </Container>
        </Link>
      </main>
    </>
  );
}
