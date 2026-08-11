import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { MapPin } from "lucide-react";
import { profile } from "../data/portfolio";
import { AnimatedLines } from "./AnimatedText";
import { Net } from "./SystemField";

const CLUSTER_A = {
  nodes: [
    { id: "h", x: 200, y: 120, kind: "core" },
    { id: "n1", x: 120, y: 55, kind: "node" },
    { id: "n2", x: 310, y: 45, kind: "in" },
    { id: "n3", x: 85, y: 190, kind: "in" },
    { id: "n4", x: 305, y: 195, kind: "node" },
    { id: "n5", x: 185, y: 275, kind: "dot" },
  ],
  edges: [
    ["h", "n1"],
    ["h", "n2"],
    ["h", "n3"],
    ["h", "n4"],
    ["n4", "n5"],
  ],
};

const CLUSTER_B = {
  nodes: [
    { id: "h", x: 70, y: 200, kind: "node" },
    { id: "n1", x: 175, y: 150, kind: "dot" },
    { id: "n2", x: 55, y: 305, kind: "in" },
    { id: "n3", x: 205, y: 285, kind: "in" },
    { id: "n4", x: 140, y: 85, kind: "node" },
  ],
  edges: [
    ["h", "n1"],
    ["h", "n2"],
    ["h", "n3"],
    ["n4", "h"],
    ["n1", "n3"],
  ],
};

function Fragments() {
  return (
    <svg viewBox="0 0 200 120" className="h-24 w-32" fill="none" aria-hidden="true">
      <line x1="10" y1="30" x2="70" y2="30" stroke="var(--color-line-2)" strokeDasharray="2 4" strokeWidth="1" />
      <line x1="70" y1="30" x2="130" y2="75" stroke="var(--color-line-2)" strokeWidth="1" />
      <line x1="130" y1="75" x2="185" y2="60" stroke="var(--color-line-2)" strokeDasharray="2 4" strokeWidth="1" />
      <circle cx="70" cy="30" r="3" fill="var(--color-ink)" />
      <circle cx="130" cy="75" r="3" fill="none" stroke="var(--color-ink)" strokeWidth="1" />
      <circle cx="10" cy="30" r="2.5" fill="var(--color-line-2)" />
      <circle cx="185" cy="60" r="2.5" fill="var(--color-accent)" />
    </svg>
  );
}

function MetaCell({ label, children, delay = 0 }) {
  return (
    <motion.div
      className="border-t border-line py-3.5"
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
    >
      <div className="mb-1 font-mono text-[10px] uppercase tracking-[0.24em] text-mute">{label}</div>
      <div className="text-sm font-medium text-ink">{children}</div>
    </motion.div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 0.5], [0, -160]);
  const nameY = useTransform(scrollYProgress, [0, 0.35], [0, -70]);
  const nameScale = useTransform(scrollYProgress, [0, 0.35], [1, 0.94]);
  const nameOpacity = useTransform(scrollYProgress, [0, 0.4], [1, 0.15]);
  const roleOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0.4]);

  const netAY = useTransform(scrollYProgress, [0, 0.6], [0, 160]);
  const netARotate = useTransform(scrollYProgress, [0, 0.6], [0, -8]);
  const netBX = useTransform(scrollYProgress, [0, 0.6], [0, -120]);
  const netBY = useTransform(scrollYProgress, [0, 0.6], [0, 90]);
  const fragX = useTransform(scrollYProgress, [0, 0.5], [0, 160]);

  const bracketL = useTransform(scrollYProgress, [0, 0.2], [0, -36]);
  const bracketR = useTransform(scrollYProgress, [0, 0.2], [0, 36]);
  const bracketOp = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  const gated = (v) => (reduce ? 0 : v);

  return (
    <section
      ref={ref}
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden"
      aria-label="Introduction"
    >
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-[0.04]" aria-hidden="true" />

      {/* network layers — move independently of content on scroll */}
      <motion.div
        className="pointer-events-none absolute -right-16 top-24 hidden w-[340px] md:block lg:right-2 lg:w-[400px]"
        style={{ y: gated(netAY), rotate: gated(netARotate) }}
        aria-hidden="true"
      >
        <Net nodes={CLUSTER_A.nodes} edges={CLUSTER_A.edges} viewBox="0 0 400 320" delay={0.2} />
      </motion.div>
      <motion.div
        className="pointer-events-none absolute -left-12 bottom-16 hidden w-[240px] opacity-80 md:block"
        style={{ x: gated(netBX), y: gated(netBY) }}
        aria-hidden="true"
      >
        <Net nodes={CLUSTER_B.nodes} edges={CLUSTER_B.edges} viewBox="0 0 240 340" delay={0.35} />
      </motion.div>
      <motion.div
        className="pointer-events-none absolute right-8 top-[42%] hidden lg:block"
        style={{ x: gated(fragX) }}
        aria-hidden="true"
      >
        <Fragments />
      </motion.div>

      {/* name-block wrapper for the scroll exit choreography */}
      <motion.div
        className="relative mx-auto flex w-full max-w-6xl flex-1 flex-col px-5 pt-32 sm:pt-36 lg:px-8 lg:pt-40"
        style={{ y: gated(contentY) }}
      >
        <motion.div
          className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-mute"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <span className="text-ink/70">
            <span className="text-accent">~/</span>nayan-raj
          </span>
          <span className="hidden sm:flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
            exploring: {profile.exploring}
          </span>
        </motion.div>

        <div className="mt-10 grid flex-1 gap-10 md:mt-14 lg:grid-cols-12 lg:gap-16">
          {/* name + role */}
          <div className="relative lg:col-span-8">
            <motion.h1
              className="relative text-[clamp(3.6rem,12.5vw,9.5rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.02em] text-ink"
              style={{
                y: gated(nameY),
                scale: gated(nameScale),
                opacity: gated(nameOpacity),
                transformOrigin: "top left",
              }}
            >
              <span aria-hidden="true" className="pointer-events-none absolute -left-8 top-2 hidden select-none font-mono text-5xl text-line-2 lg:-left-16 lg:block">
                <motion.span style={{ x: gated(bracketL), opacity: gated(bracketOp) }} className="block">
                  [&nbsp;
                </motion.span>
              </span>
              <span aria-hidden="true" className="pointer-events-none absolute -right-8 top-2 hidden select-none font-mono text-5xl text-line-2 lg:-right-16 lg:block">
                <motion.span style={{ x: gated(bracketR), opacity: gated(bracketOp) }} className="block">
                  &nbsp;]
                </motion.span>
              </span>
              <AnimatedLines
                lines={["Nayan", "Raj"]}
                className="relative z-10"
                delay={0.25}
                stagger={0.12}
              />
              <span className="mt-5 block h-1 w-24 bg-accent sm:w-36" aria-hidden="true" />
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.75 }}
            >
              <div
                className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[12px] uppercase tracking-[0.18em] text-ink/80 sm:text-[13px]"
                style={{ opacity: gated(roleOpacity) }}
              >
                {profile.role.map((r, i) => (
                  <span key={r} className="flex items-center gap-3">
                    {i > 0 && <span className="text-accent" aria-hidden="true">/</span>}
                    {r}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.p
              className="mt-8 max-w-xl text-[15px] leading-relaxed text-ink-2 sm:text-base"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.9 }}
            >
              {profile.tagline}
            </motion.p>
          </div>

          {/* meta column */}
          <div className="lg:col-span-4 lg:pt-4">
            <motion.div
              className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-mute"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>{profile.location}</span>
            </motion.div>
            <div className="mt-5">
              <MetaCell label="Degree" delay={1.05}>{profile.status.degree}</MetaCell>
              <MetaCell label="Status" delay={1.12}>{profile.status.semester} · SGPA {profile.status.sgpa}</MetaCell>
              <MetaCell label="Graduation" delay={1.19}>{profile.status.year}</MetaCell>
              <MetaCell label="Currently Exploring" delay={1.26}>
                <span className="text-accent">{profile.exploring}</span>
              </MetaCell>
            </div>
          </div>
        </div>

        {/* scroll cue */}
        <motion.div
          className="mt-14 flex items-center gap-3 pb-6 font-mono text-[10px] uppercase tracking-[0.26em] text-mute"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.3 }}
        >
          <span className="relative block h-12 w-px overflow-hidden bg-line" aria-hidden="true">
            <span className="absolute left-1/2 top-0 -translate-x-1/2">
              <span className="cue-travel block h-2 w-2 rounded-full bg-accent" />
            </span>
          </span>
          scroll
        </motion.div>
      </motion.div>
    </section>
  );
}
