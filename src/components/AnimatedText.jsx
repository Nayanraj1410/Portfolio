import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { EASE_OUT } from "../lib/motion";

/**
 * Reveals text word-by-word. Each word slides up from inside a clipped mask
 * line — used for the hero name and other display typography.
 */
export default function AnimatedText({
  text,
  as: Tag = "span",
  className = "",
  wordClassName = "",
  delay = 0,
  stagger = 0.045,
  once = true,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const words = text.split(" ");

  return (
    <Tag ref={ref} className={className} aria-label={text} role="text">
      <span aria-hidden="true">
        {words.map((word, i) => (
          <span
            key={i}
            className="inline-block overflow-hidden align-bottom"
            style={{ paddingBottom: "0.08em", marginBottom: "-0.08em" }}
          >
            <motion.span
              className={`inline-block will-change-transform ${wordClassName}`}
              initial={reduce ? { opacity: 0 } : { y: "110%" }}
              animate={inView ? (reduce ? { opacity: 1 } : { y: 0 }) : undefined}
              transition={{
                duration: 0.7,
                ease: EASE_OUT,
                delay: delay + i * stagger,
              }}
            >
              {word}
            </motion.span>
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </span>
    </Tag>
  );
}

/**
 * Per-line mask reveal. Each line slides up inside its own clip, good for
 * multi-line display type where word-level stagger would feel too twitchy.
 */
export function AnimatedLines({
  lines,
  className = "",
  delay = 0,
  stagger = 0.09,
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();

  return (
    <span ref={ref} className={className}>
      {lines.map((line, i) => (
        <span
          key={i}
          className="block overflow-hidden"
          style={{ paddingBottom: "0.06em", marginBottom: "-0.06em" }}
        >
          <motion.span
            className="block will-change-transform"
            initial={reduce ? { opacity: 0 } : { y: "105%" }}
            animate={inView ? (reduce ? { opacity: 1 } : { y: 0 }) : undefined}
            transition={{
              duration: 0.85,
              ease: EASE_OUT,
              delay: delay + i * stagger,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
