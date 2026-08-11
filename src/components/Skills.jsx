import { motion, useReducedMotion } from "motion/react";
import {
  Coffee,
  FileCode,
  Binary,
  Code2,
  SquareTerminal,
  Zap,
  Server,
  Route,
  Network,
  Database,
  Leaf,
  GitBranch,
  LayoutGrid,
} from "lucide-react";
import { skills } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { GitHubIcon } from "./icons";

const ICONS = {
  coffee: Coffee,
  "file-code": FileCode,
  binary: Binary,
  code2: Code2,
  "square-terminal": SquareTerminal,
  zap: Zap,
  server: Server,
  route: Route,
  network: Network,
  database: Database,
  leaf: Leaf,
  "git-branch": GitBranch,
  "layout-grid": LayoutGrid,
  github: GitHubIcon,
};

function SkillRow({ name, icon, primary = false, delay = 0 }) {
  const Icon = ICONS[icon];
  return (
    <motion.div
      className="group relative flex items-center justify-between gap-3 border-b border-line px-5 py-3.5 transition-colors duration-200 last:border-b-0 hover:bg-paper-2"
      initial={{ opacity: 0, x: 14 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-5% 0px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1], delay }}
    >
      <div className="flex items-center gap-3">
        <span
          className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-200 ${
            primary ? "bg-accent" : "bg-line-2 group-hover:bg-accent"
          }`}
          aria-hidden="true"
        />
        <span
          className="h-px w-5 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100"
          aria-hidden="true"
        />
        <span
          className={`text-[14px] font-medium transition-colors duration-200 ${
            primary ? "text-accent-deep" : "text-ink group-hover:text-ink"
          }`}
        >
          {name}
        </span>
        {primary && (
          <span className="ml-1 border border-accent/40 bg-accent-soft px-1.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-accent-deep">
            primary
          </span>
        )}
      </div>
      {Icon && (
        <Icon
          className={`h-4 w-4 shrink-0 transition-colors duration-200 ${
            primary ? "text-accent" : "text-line-2 group-hover:text-accent"
          }`}
        />
      )}
    </motion.div>
  );
}

function SkillPanel({ category, index, delay = 0 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="border border-line bg-paper"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
    >
      <div className="flex items-center gap-3 border-b border-line px-5 py-3.5">
        <span className="font-mono text-[10px] text-accent">{category.code}</span>
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink">
          {category.label}
        </span>
        <span className="relative flex-1 overflow-hidden">
          <span className="block h-px w-full bg-line" aria-hidden="true" />
          <motion.span
            className="absolute inset-y-0 left-0 block h-full w-full origin-left bg-accent"
            initial={reduce ? { opacity: 0 } : { scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: delay + 0.2 }}
            aria-hidden="true"
          />
        </span>
        <span className="font-mono text-[10px] text-mute">/{index + 1}</span>
      </div>
      <div>
        {category.skills.map((s, i) => (
          <SkillRow key={s.name} {...s} delay={0.05 * i} />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 lg:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading index={skills.index} title={skills.title} dir="right" intro={skills.intro} />

              <Reveal delay={0.3} className="mt-8">
                <div className="inline-flex items-center gap-2.5 border border-line bg-paper-2 px-3.5 py-2.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-2">
                    {skills.note}
                  </span>
                </div>
              </Reveal>

              <Reveal delay={0.4} className="mt-12 hidden lg:block">
                <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-mute">
                  node <span className="text-accent">↳</span> skills.map
                </p>
              </Reveal>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {skills.categories.map((cat, i) => (
              <SkillPanel key={cat.label} category={cat} index={i} delay={0.06 * i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
