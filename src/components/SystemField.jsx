import { motion, useInView, useReducedMotion } from "motion/react";
import { useRef } from "react";
import { EASE_IN_OUT } from "../lib/motion";

const NODE_STYLES = {
  in: { r: 4, fill: "var(--color-ink)", stroke: "none", sw: 0 },
  node: { r: 4, fill: "none", stroke: "var(--color-ink)", sw: 1 },
  core: { r: 8, fill: "none", stroke: "var(--color-accent)", sw: 1.5 },
  out: { r: 4, fill: "var(--color-accent)", stroke: "var(--color-accent)", sw: 1 },
  dot: { r: 2.5, fill: "var(--color-ink)", stroke: "none", sw: 0 },
  line: { r: 3, fill: "none", stroke: "var(--color-line-2)", sw: 1 },
};

/**
 * The recurring geometric motif — a small network of nodes and connectors.
 * Nodes pop in, connectors draw themselves. `edges` are `[fromId, toId]` pairs.
 */
export function Net({
  nodes,
  edges,
  className = "",
  viewBox = "0 0 1000 400",
  delay = 0,
  lineStep = 0.09,
  nodeDelay = 0.15,
  preserveAspectRatio = "xMidYMid meet",
  children,
}) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });

  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));

  return (
    <svg
      ref={ref}
      viewBox={viewBox}
      className={className}
      fill="none"
      preserveAspectRatio={preserveAspectRatio}
      aria-hidden="true"
    >
      {edges.map(([a, b], i) => {
        const A = byId[a];
        const B = byId[b];
        if (!A || !B) return null;
        return (
          <motion.line
            key={`${a}-${b}`}
            x1={A.x}
            y1={A.y}
            x2={B.x}
            y2={B.y}
            stroke="var(--color-line-2)"
            strokeWidth={1}
            initial={reduce ? { opacity: 0 } : { pathLength: 0, opacity: 0 }}
            animate={inView ? (reduce ? { opacity: 1 } : { pathLength: 1, opacity: 1 }) : undefined}
            transition={{
              duration: 0.7,
              ease: EASE_IN_OUT,
              delay: delay + i * lineStep,
            }}
          />
        );
      })}
      {nodes.map((n, i) => {
        const s = NODE_STYLES[n.kind] ?? NODE_STYLES.node;
        return (
          <motion.circle
            key={n.id}
            cx={n.x}
            cy={n.y}
            r={s.r}
            fill={s.fill}
            stroke={s.stroke}
            strokeWidth={s.sw}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.3 }}
            animate={inView ? (reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }) : undefined}
            transition={{
              duration: 0.5,
              ease: EASE_IN_OUT,
              delay: delay + nodeDelay + i * 0.05,
            }}
          />
        );
      })}
      {children}
    </svg>
  );
}

/**
 * Vertical hairline connector used between sections — the system keeps
 * "running" down the page. The line grows on scroll, nodes at each end.
 */
export function Connector({ className = "", height = 110, delay = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();

  return (
    <div
      ref={ref}
      className={`flex flex-col items-center ${className}`}
      aria-hidden="true"
    >
      <span className="block h-2 w-2 rounded-full bg-ink" />
      <motion.span
        className="block w-px bg-line-2"
        style={{ height }}
        initial={reduce ? { opacity: 0 } : { scaleY: 0 }}
        animate={inView ? (reduce ? { opacity: 1 } : { scaleY: 1 }) : undefined}
        transition={{ duration: 0.9, ease: EASE_IN_OUT, delay }}
      />
      <span className="block h-2 w-2 rounded-full border border-accent" />
    </div>
  );
}

/**
 * Contact endpoint — every line of the system converges into a single node.
 */
export function Endpoint({ className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const reduce = useReducedMotion();
  const lines = [
    "M40,10 L40,60",
    "M15,25 L55,40",
    "M70,25 L30,40",
    "M40,110 L40,80",
  ];

  return (
    <svg
      ref={ref}
      viewBox="0 0 80 120"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      {lines.map((d, i) => (
        <motion.path
          key={i}
          d={d}
          stroke="var(--color-line-2)"
          strokeWidth={1}
          initial={reduce ? { opacity: 0 } : { pathLength: 0, opacity: 0 }}
          animate={inView ? (reduce ? { opacity: 1 } : { pathLength: 1, opacity: 1 }) : undefined}
          transition={{ duration: 0.6, ease: EASE_IN_OUT, delay: i * 0.1 }}
        />
      ))}
      <motion.circle
        cx="40"
        cy="80"
        r="6"
        fill="none"
        stroke="var(--color-accent)"
        strokeWidth="1.5"
        initial={reduce ? { opacity: 0 } : { scale: 0.3, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.5, ease: EASE_IN_OUT, delay: 0.45 }}
      />
      <motion.circle
        cx="40"
        cy="80"
        r="2.5"
        fill="var(--color-accent)"
        initial={reduce ? { opacity: 0 } : { scale: 0.3, opacity: 0 }}
        animate={inView ? { scale: 1, opacity: 1 } : undefined}
        transition={{ duration: 0.4, ease: EASE_IN_OUT, delay: 0.6 }}
      />
    </svg>
  );
}
