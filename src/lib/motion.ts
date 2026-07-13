import type { Variants } from "framer-motion";

/** Container that staggers its children on enter. */
export const staggerContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
};

/** Fade + rise, used for hero lines and section items. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

/** Default viewport config for scroll-triggered reveals. */
export const revealViewport = { once: true, margin: "-80px" } as const;
