import { motion } from "motion/react";
import { EASE_OUT } from "../lib/motion";

/**
 * Section heading — mono index, expanding rule, display title.
 * `dir` controls which direction the title reveals from.
 */
export default function SectionHeading({
  index,
  title,
  intro,
  dir = "left",
  className = "",
}) {
  const clipFrom =
    dir === "left" ? "inset(0 100% 0 0)" : dir === "right" ? "inset(0 0 0 100%)" : "inset(100% 0 0 0)";
  const clipTo = "inset(0 0% 0 0%)";

  return (
    <div className={`mb-12 md:mb-16 ${className}`}>
      <motion.div
        className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-mute"
        initial={{ opacity: 0, x: dir === "right" ? 16 : -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
      >
        <span className="text-accent">{index}</span>
        <span aria-hidden="true">/</span>
        <span>{title}</span>
        <span
          className="hidden h-px flex-1 origin-left bg-line-2 sm:block"
          style={{ marginInlineStart: "0.5rem" }}
        />
      </motion.div>

      <motion.h2
        className="text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-ink sm:text-5xl lg:text-6xl"
        initial={{ clipPath: clipFrom, opacity: 0 }}
        whileInView={{ clipPath: clipTo, opacity: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: 0.75, ease: EASE_OUT, delay: 0.1 }}
      >
        {title}
      </motion.h2>

      {intro && (
        <motion.p
          className="mt-5 max-w-xl text-[15px] leading-relaxed text-mute"
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10% 0px" }}
          transition={{ duration: 0.55, ease: EASE_OUT, delay: 0.25 }}
        >
          {intro}
        </motion.p>
      )}
    </div>
  );
}
