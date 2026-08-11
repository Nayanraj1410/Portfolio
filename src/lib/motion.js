export const EASE_OUT = [0.22, 1, 0.36, 1];
export const EASE_IN_OUT = [0.83, 0, 0.17, 1];
export const DUR_QUICK = 0.2;
export const DUR_BASE = 0.35;
export const DUR_SLOW = 0.55;
export const DUR_REVEAL = 0.75;

export const containerStagger = (delayChildren = 0.08, stagger = 0.07) => ({
  hidden: {},
  show: {
    transition: { delayChildren, staggerChildren: stagger },
  },
});

export const fadeUp = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DUR_SLOW, ease: EASE_OUT },
  },
};

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: DUR_BASE, ease: "easeOut" } },
};
