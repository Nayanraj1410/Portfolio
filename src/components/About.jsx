import { motion } from "motion/react";
import { about } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { Net } from "./SystemField";

const FRAGMENTS = {
  nodes: [
    { id: "a", x: 120, y: 30, kind: "dot" },
    { id: "b", x: 260, y: 20, kind: "in" },
    { id: "c", x: 200, y: 90, kind: "node" },
    { id: "d", x: 60, y: 100, kind: "dot" },
    { id: "e", x: 330, y: 110, kind: "in" },
  ],
  edges: [
    ["a", "b"],
    ["b", "c"],
    ["d", "c"],
    ["c", "e"],
  ],
};

export default function About() {
  return (
    <section id="about" className="relative scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 lg:px-8 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* left — index + heading + note */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading index={about.index} title={about.title} dir="left" />

              <Reveal delay={0.15} className="mt-6 max-w-sm">
                <p className="text-[15px] leading-relaxed text-mute">
                  <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">/ philosophy</span>
                  <br />
                  <br />
                  {about.note}
                </p>
              </Reveal>

              <Reveal delay={0.3} className="mt-12 hidden lg:block" aria-hidden="true">
                <div className="relative h-28 w-80">
                  <Net nodes={FRAGMENTS.nodes} edges={FRAGMENTS.edges} viewBox="0 0 380 140" className="h-28 w-80" />
                </div>
              </Reveal>
            </div>
          </div>

          {/* right — editorial paragraph + facts grid */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-[1.75rem]">
                {about.paragraph}
              </p>
            </Reveal>

            <div className="mt-12 grid grid-cols-2 gap-px bg-line sm:grid-cols-3">
              {about.facts.map((fact, i) => (
                <motion.div
                  key={fact.label}
                  className="group relative bg-paper p-5 transition-transform duration-300 hover:-translate-y-0.5"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-8% 0px" }}
                  transition={{
                    duration: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.08 * i,
                  }}
                >
                  <span
                    className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                  <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">{fact.label}</div>
                  <div
                    className={`mt-2 text-[15px] font-semibold ${
                      fact.label === "Exploring" ? "text-accent" : "text-ink"
                    }`}
                  >
                    {fact.value}
                  </div>
                </motion.div>
              ))}
            </div>

            <Reveal delay={0.2} className="mt-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-mute">
                bca <span className="text-accent">·</span> hazaribagh, jharkhand, india
              </p>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
