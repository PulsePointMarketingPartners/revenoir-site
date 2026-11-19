import { motion } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

export const introDelay = () => 0.15;

export const Reveal = ({ children, delay = 0, y = 28, className = "", as = "div", ...rest }) => {
  const M = motion[as] || motion.div;
  return (
    <M
      className={className}
      initial={{ opacity: 0.35, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </M>
  );
};

export const MaskLines = ({ lines, className = "", lineClass = "", delay = 0, stagger = 0.12, inView = false }) => {
  const trigger = inView ? { whileInView: "show", viewport: { once: true, amount: 0.1 } } : { animate: "show" };
  return (
    <motion.span className={`block ${className}`} initial="hidden" {...trigger}>
      {lines.map((l, i) => (
        <span key={i} className={`block overflow-hidden pb-[0.08em] ${lineClass}`}>
          <motion.span
            className="block"
            variants={{ hidden: { y: "105%" }, show: { y: "0%" } }}
            transition={{ duration: 1.2, delay: delay + i * stagger, ease: EASE }}
          >
            {l}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
};

export const ClipImage = ({ src, alt, className = "", imgClass = "", testId }) => (
  <motion.div
    className={`relative overflow-hidden ${className}`}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.1 }}
    data-testid={testId}
  >
    <motion.img
      src={src}
      alt={alt}
      loading="lazy"
      className={`h-full w-full object-cover ${imgClass}`}
      variants={{ hidden: { opacity: 0.6 }, show: { opacity: 1 } }}
      transition={{ duration: 1, ease: EASE }}
    />
  </motion.div>
);
