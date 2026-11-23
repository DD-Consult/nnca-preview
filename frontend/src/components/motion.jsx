import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export const EASE = [0.22, 1, 0.36, 1];
const VIEW = { once: true, margin: "0px 0px -8% 0px" };

export const Reveal = ({ children, delay = 0, y = 24, as = "div", ...rest }) => {
  const reduce = useReducedMotion();
  if (reduce) {
    const Plain = as;
    return <Plain {...rest}>{children}</Plain>;
  }
  const Comp = motion[as];
  return (
    <Comp initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={VIEW}
      transition={{ duration: 0.8, ease: EASE, delay }} {...rest}>
      {children}
    </Comp>
  );
};

export const Intro = ({ children, delay = 0, y = 20, as = "div", ...rest }) => {
  const reduce = useReducedMotion();
  if (reduce) {
    const Plain = as;
    return <Plain {...rest}>{children}</Plain>;
  }
  const Comp = motion[as];
  return (
    <Comp initial={{ opacity: 0, y }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE, delay }} {...rest}>
      {children}
    </Comp>
  );
};

// Masked line rise: text slides up from behind a clipped edge
export const MaskLine = ({ children, delay = 0, onLoad = false, className = "" }) => {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  if (reduce) return <span className={`block ${className}`}>{children}</span>;
  return (
    <span ref={ref} className="block overflow-hidden pb-[0.16em] -mb-[0.16em]">
      <motion.span className={`block ${className}`} initial={{ y: "115%" }} animate={{ y: onLoad || seen ? 0 : "115%" }}
        transition={{ duration: 1, ease: EASE, delay }}>
        {children}
      </motion.span>
    </span>
  );
};

// Horizontal rule that draws left to right
export const DrawRule = ({ className = "", delay = 0, origin = "left" }) => {
  const reduce = useReducedMotion();
  if (reduce) return <span className={className} aria-hidden="true" />;
  return (
    <motion.span className={className} aria-hidden="true" style={{ transformOrigin: origin }}
      initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={VIEW}
      transition={{ duration: 1, ease: EASE, delay }} />
  );
};
