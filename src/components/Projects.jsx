import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { Net } from "./SystemField";

function LinkButton({ href, label, download = false }) {
  return (
    <a
      href={href}
      download={download}
      target={download ? undefined : "_blank"}
      rel={download ? undefined : "noreferrer"}
      className="group inline-flex items-center gap-2 border border-ink px-5 py-3 text-[13px] font-semibold text-ink transition-colors duration-200 hover:bg-ink hover:text-paper"
    >
      {label}
      <ArrowUpRight
        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
    </a>
  );
}

function TechChip({ tech, delay = 0 }) {
  return (
    <motion.span
      className="border border-line-2 bg-paper px-2.5 py-1 font-mono text-[11px] text-ink-2 transition-colors duration-200 hover:border-accent hover:text-accent"
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-5% 0px" }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {tech}
    </motion.span>
  );
}

function PipelineDiagram({ diagram, delay = 0 }) {
  const reduce = useReducedMotion();

  return (
    <div className="border border-line bg-paper">
      <div className="flex items-center gap-3 border-b border-line px-4 py-3">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink">
          {diagram.title}
        </span>
        <span className="ml-auto font-mono text-[10px] text-mute">data-flow</span>
      </div>
      <div className="p-2 sm:p-4">
        <Net
          nodes={diagram.nodes}
          edges={diagram.edges}
          viewBox="0 0 1000 360"
          className="w-full"
          delay={delay}
        >
          {diagram.nodes.map((n) => {
            const below = n.kind === "core" || n.kind === "out";
            return (
              <motion.text
                key={`label-${n.id}`}
                x={n.x}
                y={n.y + (below ? 26 : -18)}
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="10.5"
                letterSpacing="0.08em"
                fill={n.kind === "core" ? "var(--color-accent-deep)" : "var(--color-mute)"}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                  delay: delay + 0.5 + n.x / 1200,
                }}
                style={{ pointerEvents: "none" }}
              >
                {n.label}
              </motion.text>
            );
          })}
        </Net>
      </div>
    </div>
  );
}

function TerminalPanel({ lines }) {
  const reduce = useReducedMotion();
  return (
    <div className="overflow-hidden border border-line bg-code">
      <div className="flex items-center gap-3 border-b border-ink/30 px-4 py-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/70">
          agent.pay · simulated UPI vault
        </span>
        <span className="ml-auto font-mono text-[10px] text-paper/40">mcp · rest</span>
      </div>
      <div className="px-4 py-4 font-mono text-[12px] leading-[1.9] sm:px-5">
        {lines.map((line, i) => {
          if (line.cursor) {
            return (
              <div key={i} className="flex items-center gap-2 text-paper/80">
                <span className="select-none text-paper/30">{String(i + 1).padStart(2, "0")}</span>
                <span className="cursor-blink inline-block h-4 w-2 bg-accent" aria-hidden="true" />
              </div>
            );
          }
          return (
            <motion.div
              key={i}
              className="flex items-center gap-2 text-paper/85"
              initial={reduce ? { opacity: 0 } : { opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-5% 0px" }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1], delay: 0.08 * i }}
            >
              <span className="select-none text-paper/25">{String(i + 1).padStart(2, "0")}</span>
              {line.prompt ? (
                <>
                  <span className="shrink-0 text-accent">$</span>
                  <span className="text-paper">{line.text}</span>
                </>
              ) : (
                <span className={line.text === "" ? "text-paper/25" : "text-paper/60"}>
                  {line.text === "" ? "· · · · · · · · · ·" : line.text}
                </span>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

export default function Projects() {
  const { featured, secondary } = projects;

  return (
    <section id="projects" className="relative scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 lg:px-8 lg:py-32">
        <SectionHeading
          index={projects.index}
          title={projects.title}
          dir="left"
          intro={projects.intro}
        />

        {/* ——— Featured project ——— */}
        <div className="relative">
          {/* oversized editorial number — reserved whitespace zone at the top-left */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 z-0 block h-[1em] select-none overflow-hidden font-mono text-[4.5rem] font-semibold leading-none text-line-2 sm:text-[7rem] lg:text-[10rem]"
          >
            {featured.number}
          </span>

          <div className="relative z-10 grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="pt-24 sm:pt-32 lg:col-span-5 lg:pt-48">
              <Reveal className="relative">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">
                  {featured.tag}
                </span>
                <span className="border border-accent/40 bg-accent-soft px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent-deep">
                  {featured.badge}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h3 className="mt-5 text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-4xl">
                {featured.title}
              </h3>
            </Reveal>

            <Reveal delay={0.18}>
              <p className="mt-5 text-[15px] leading-relaxed text-ink-2">{featured.oneLiner}</p>
            </Reveal>

            <ul className="mt-6 space-y-2.5">
              {featured.details.map((d, i) => (
                <Reveal key={i} delay={0.24 + i * 0.08} as="li" className="flex gap-3">
                  <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span className="text-sm leading-relaxed text-mute">{d}</span>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.4}>
              <div className="mt-7 flex flex-wrap gap-2">
                {featured.tech.map((t, i) => (
                  <TechChip key={t} tech={t} delay={0.44 + i * 0.05} />
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.5}>
              <div className="mt-8">
                <LinkButton href={featured.github} label="View GitHub" />
              </div>
            </Reveal>
          </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.15} className="h-full">
                <PipelineDiagram diagram={featured.diagram} delay={0.25} />
              </Reveal>
              <Reveal delay={0.3} className="mt-3 flex justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-mute">
                <span>input → model → advisory</span>
                <span>tensorflow · openweather · llama 3.1</span>
              </Reveal>
            </div>
          </div>
        </div>

        {/* ——— Secondary project ——— */}
        <div className="mt-28 border-t border-line pt-14">
          <div className="relative">
            {/* oversized editorial number — reserved whitespace zone at the top-left */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 z-0 block h-[1em] select-none overflow-hidden font-mono text-[4rem] font-semibold leading-none text-line-2 sm:text-[6rem] lg:text-[8.5rem]"
            >
              {secondary.number}
            </span>

            <div className="relative z-10 flex justify-end">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">
                fastapi · firestore · ai agents
              </span>
            </div>

            <div className="relative z-10 grid gap-12 pt-24 sm:pt-32 lg:grid-cols-12 lg:gap-14 lg:pt-40">
              <div className="order-2 lg:order-1 lg:col-span-5">
              <Reveal>
                <h3 className="text-2xl font-extrabold uppercase tracking-tight text-ink sm:text-3xl">
                  {secondary.title}
                </h3>
              </Reveal>
              <Reveal delay={0.1}>
                <p className="mt-5 text-[15px] leading-relaxed text-ink-2">{secondary.oneLiner}</p>
              </Reveal>
              <Reveal delay={0.18}>
                <p className="mt-4 text-sm leading-relaxed text-mute">{secondary.details}</p>
              </Reveal>
              <Reveal delay={0.26}>
                <div className="mt-7 flex flex-wrap gap-2">
                  {secondary.tech.map((t, i) => (
                    <TechChip key={t} tech={t} delay={0.3 + i * 0.05} />
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.36}>
                <div className="mt-8">
                  <LinkButton href={secondary.github} label="View GitHub" />
                </div>
              </Reveal>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7">
              <Reveal delay={0.15}>
                <PipelineDiagram diagram={secondary.diagram} delay={0.25} />
              </Reveal>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
