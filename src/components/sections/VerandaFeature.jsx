import { motion } from "motion/react";

const EASE = [0.25, 1, 0.5, 1];

/* The Verandah as one card: the brochure's picture on one side, its copy on the other. */
export default function VerandaFeature({ label, titleLead, titleMain, text, points = [], notes = [], imageSrc, srcSet, imageAlt }) {
  return (
    <section aria-label={label} className="vr-section">
      <motion.div
        className="vr-card"
        initial={{ opacity: 0, y: 56 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 1.1, ease: EASE }}
      >
        <figure className="vr-media">
          <motion.img
            src={imageSrc}
            srcSet={srcSet}
            sizes="(min-width: 960px) 60vw, 100vw"
            alt={imageAlt}
            loading="lazy"
            initial={{ scale: 1.15 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.8, ease: EASE }}
          />
        </figure>
        <div className="vr-text">
          <p className="vr-label">{label}</p>
          <h2 className="vr-title">
            <span className="vr-lead">{titleLead}</span> {titleMain}
          </h2>
          <p className="vr-copy">{text}</p>
          <ul className="vr-points">
            {points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
          <ul className="vr-notes">
            {notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
