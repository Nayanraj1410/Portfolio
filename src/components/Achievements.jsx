import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { achievements } from "../data/portfolio";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import { EASE_OUT } from "../lib/motion";

function TimelineItem({ item, index, isEven }) {
  return (
    <li className="relative grid gap-2 pl-12 md:grid-cols-2 md:pl-0">
      <div
        className={`${
          isEven ? "md:pr-14 md:text-right" : "md:col-start-2 md:pl-14"
        }`}
      >
        <Reveal delay={index * 0.05} className="pb-2">
          <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-accent">
            {item.year}
          </div>
          <div className="mt-2 text-[15px] font-semibold leading-snug text-ink">
            {item.label}
          </div>
        </Reveal>
      </div>

      <motion.span
        className="absolute left-5 top-1.5 block h-3 w-3 -translate-x-1/2 rounded-full border border-line-2 bg-paper md:left-1/2"
        initial={{ scale: 0.5, borderColor: "var(--color-line-2)" }}
        whileInView={{ scale: 1, borderColor: "var(--color-accent)" }}
        viewport={{ once: true, margin: "-20% 0px" }}
        transition={{ duration: 0.4, ease: EASE_OUT }}
        aria-hidden="true"
      >
        <motion.span
          className="absolute inset-[2.5px] block rounded-full bg-accent"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-20% 0px" }}
          transition={{ duration: 0.3, delay: 0.2 }}
        />
      </motion.span>
    </li>
  );
}

export default function Achievements() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.45"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 28 });

  return (
    <section id="achievements" className="relative scroll-mt-24 border-t border-line">
      <div className="mx-auto max-w-6xl px-5 py-24 lg:px-8 lg:py-32">
        <SectionHeading
          index={achievements.index}
          title={achievements.title}
          dir="right"
          intro={achievements.intro}
        />

        <div ref={ref} className="relative">
          {/* base rail */}
          <div
            className="absolute left-5 top-1 bottom-1 w-px -translate-x-1/2 bg-line md:left-1/2"
            aria-hidden="true"
          />
          {/* scroll-progress rail */}
          <motion.svg
            className="absolute left-5 top-1 bottom-1 w-px -translate-x-1/2 md:left-1/2"
            viewBox="0 0 1 100"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <motion.path
              d="M0 0 L0 100"
              stroke="var(--color-accent)"
              strokeWidth="1"
              style={{ pathLength: progress }}
            />
          </motion.svg>

          <ul className="space-y-10 md:space-y-12">
            {achievements.timeline.map((item, i) => (
              <TimelineItem key={`${item.year}-${item.label}`} item={item} index={i} isEven={i % 2 === 0} />
            ))}
          </ul>

          {/* endpoint node */}
          <motion.span
            className="absolute bottom-1 left-5 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border border-accent bg-paper md:left-1/2"
            initial={{ scale: 0.5 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, margin: "-20% 0px" }}
            transition={{ duration: 0.4, ease: EASE_OUT }}
            aria-hidden="true"
          >
            <span className="block h-1.5 w-1.5 rounded-full bg-accent" />
          </motion.span>
        </div>

        <Reveal delay={0.2} className="mt-14">
          <div className="inline-flex max-w-md items-start gap-3 border border-line bg-paper-2 px-5 py-4 md:ml-auto">
            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-ink-2">
              <span className="font-semibold text-ink">{achievements.note}</span> — helping run the
              college community and coordinate events alongside the work above.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
