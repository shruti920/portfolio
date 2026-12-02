import Image from "next/image";
import { Container, Eyebrow } from "@/components/ui/primitives";
import { more } from "@/data/projects";
import SplitText from "@/components/motion/SplitText";
import Reveal from "@/components/motion/Reveal";

export default function MoreWork() {
  return (
    <section data-theme="dark" className="bg-night text-paper" aria-labelledby="more-title">
      <Container className="pb-24 pt-16 md:pb-32 md:pt-24">
        <div className="flex items-end justify-between gap-6 border-t border-line-dark pt-12">
          <div>
            <Eyebrow className="text-mute-dark">More work</Eyebrow>
            <SplitText id="more-title" text="Smaller builds." className="mt-4 text-39 font-bold tracking-[-0.03em] md:text-48" />
          </div>
          <a
            href="https://github.com/shruti920"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-12 items-center font-mono text-12 uppercase tracking-wider text-mute-dark underline underline-offset-4 hover:text-paper"
          >
            All on GitHub ↗
          </a>
        </div>

        <Reveal as="ul" className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {more.map((m) => (
            <li key={m.title} className="group flex flex-col">
              <a
                href={m.live}
                target="_blank"
                rel="noreferrer"
                data-cursor="Open"
                className="relative block aspect-[16/10] overflow-hidden rounded-[16px] border border-line-dark bg-card"
                aria-label={`${m.title} live site`}
              >
                {m.image ? (
                  <Image
                    src={m.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 280px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-top grayscale transition duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] group-hover:grayscale-0"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col justify-between bg-paper p-4 text-ink transition-transform duration-700 group-hover:scale-[1.04]">
                    <span className="text-25 font-bold tracking-tight">{m.title}</span>
                    <div className="flex flex-wrap gap-1 font-mono text-12">
                      {["Batches", "Fees", "Attendance", "Notices"].map((t) => (
                        <span key={t} className="rounded-full bg-yellow px-2">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </a>
              <h3 className="mt-4 text-20 font-semibold">{m.title}</h3>
              <p className="mt-1 text-14 text-mute-dark">{m.oneLiner}</p>
              <p className="mt-2 font-mono text-12 text-mute-dark">{m.stack.join(" · ")}</p>
              <div className="mt-2 flex gap-4 font-mono text-12">
                <a href={m.live} target="_blank" rel="noreferrer" className="inline-flex h-8 items-center underline underline-offset-4">
                  Live ↗
                </a>
                <a href={m.code} target="_blank" rel="noreferrer" className="inline-flex h-8 items-center underline underline-offset-4">
                  Code ↗
                </a>
              </div>
            </li>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
