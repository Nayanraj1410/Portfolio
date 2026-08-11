import { useMemo, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { EASE_OUT, DUR_SLOW } from "../lib/motion";

export default function Reveal({
  children,
  as = "div",
  y = 26,
  x = 0,
  delay = 0,
  duration = DUR_SLOW,
  once = true,
  className = "",
  margin = "-10% 0px -10% 0px",
  ...props
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const distance = reduce ? 0 : y;
  const MotionTag = useMemo(() => motion(as), [as]);

  return (
    <MotionTag
      ref={ref}
      initial={{ opacity: 0, y: distance, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once, margin }}
      transition={{ duration, ease: EASE_OUT, delay }}
      className={className}
      {...props}
    >
      {children}
    </MotionTag>
  );
}

export function RevealDirection({
  children,
  from = "left",
  once = true,
  delay = 0,
  className = "",
  duration = DUR_SLOW,
  ...props
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const hidden = reduce
    ? { opacity: 0 }
    : from === "left"
      ? { opacity: 0, clipPath: "inset(0 100% 0 0)" }
      : from === "right"
        ? { opacity: 0, clipPath: "inset(0 0 0 100%)" }
        : { opacity: 0, y: 26 };
  const shown = { opacity: 1, clipPath: "inset(0 0% 0 0%)", y: 0 };

  return (
    <motion.div
      ref={ref}
      initial={hidden}
      whileInView={shown}
      viewport={{ once, margin: "-8% 0px -8% 0px" }}
      transition={{ duration, ease: EASE_OUT, delay }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}
