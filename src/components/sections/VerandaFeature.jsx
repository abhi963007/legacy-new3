import { motion } from "motion/react";

const EASE = [0.25, 1, 0.5, 1];
const view = { once: true, amount: 0.3 };

/* One line of the heading, rising out of a mask. */
function Line({ className, delay, children }) {
  return (
    <span className="vr-mask">
      <motion.span
        className={className}
        variants={{ hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 1, ease: EASE, delay } } }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/* Laid out like the brochure's Verandah page: heading and copy above one wide picture. */
export default function VerandaFeature({ label, titleLead, titleMain, text, notes = [], imageSrc, srcSet, imageAlt }) {
  return (
    <section aria-label={label} className="vr-section">
      <div className="vr-head">
        <motion.h2 className="vr-title" initial="hidden" whileInView="show" viewport={view}>
          <Line className="vr-lead" delay={0}>{titleLead}</Line>{" "}
          <Line className="vr-main" delay={0.12}>{titleMain}</Line>
        </motion.h2>
        <motion.p
          className="vr-copy"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={view}
          transition={{ duration: 1, ease: EASE, delay: 0.25 }}
        >
          {text}
        </motion.p>
      </div>
      <figure className="vr-media">
        <motion.img
          src={imageSrc}
          srcSet={srcSet}
          sizes="100vw"
          alt={imageAlt}
          loading="lazy"
          initial={{ scale: 1.15 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1.8, ease: EASE }}
        />
      </figure>
      <ul className="vr-notes">
        {notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </section>
  );
}
