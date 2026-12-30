import { motion } from "motion/react";

const EASE = [0.25, 1, 0.5, 1];

/* The Veranda: one picture beside the copy, between "Why The Legacey" and the residences. */
export default function VerandaFeature({ label, title, text, points = [], imageSrc, imageAlt }) {
  const rise = (delay = 0) => ({
    initial: { opacity: 0, y: 48 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: { duration: 1.1, ease: EASE, delay },
  });
  return (
    <section aria-label={label} className="vr-section">
      <div className="vr-wrap">
        <motion.figure className="vr-media" {...rise()}>
          <img src={imageSrc} alt={imageAlt} loading="lazy" />
        </motion.figure>
        <motion.div className="vr-text" {...rise(0.15)}>
          <p className="mv-label">{label}</p>
          <h2 className="mv-title vr-title">{title}</h2>
          <p className="vr-copy">{text}</p>
          <ul className="vr-points">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
