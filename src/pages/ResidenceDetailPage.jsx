import { useParams, Navigate } from "react-router-dom";
import { motion } from "motion/react";
import { findResidence, MASTER_PLAN, RESIDENCES } from "../data/residences";
import { RERA_NO } from "../data/site";
import PageShell from "../components/page/PageShell";
import PageIntro from "../components/inner/PageIntro";
import SectionHeading from "../components/inner/SectionHeading";
import ScrollText from "../components/inner/ScrollText";
import Reveal from "../components/inner/Reveal";
import TiltCard from "../components/inner/TiltCard";
import Marquee from "../components/inner/Marquee";
import ParallaxImage from "../components/inner/ParallaxImage";
import { EASE } from "../components/inner/motion";
import { IMAGES } from "../components/inner/images";

export default function ResidenceDetailPage() {
  const { id } = useParams();
  const r = findResidence(id);
  if (!r) return <Navigate to="/residences" replace />;
  const similar = r.similar.map(findResidence).filter(Boolean).slice(0, 3);
  const facts = [
    ["Type", r.typeLabel],
    ["Tower", r.block],
    ["Floors", r.floor],
    ["Saleable area", r.area],
    ["Bedrooms", String(r.bedrooms)],
    ["Also", r.extras],
    ["Facing", r.facing],
    ["Status", `Under construction · RERA ${RERA_NO}`],
  ];
  const idx = RESIDENCES.findIndex((x) => x.id === r.id);
  const next = RESIDENCES[(idx + 1) % RESIDENCES.length];

  return (
    <PageShell>
      <PageIntro
        label={`${r.typeLabel} · ${r.block}`}
        title={r.area}
        script={r.typeLabel}
        image={r.gallery[0] || IMAGES.towers}
        imageAlt={`The Legacey, ${r.typeLabel}`}
        chips={[r.facing, r.floor, `RERA ${RERA_NO}`]}
      />

      <section className="ip-section pd-section pd-overview">
        <div className="ip-wrap pd-overview-grid">
          <div className="pd-overview-text">
            <SectionHeading label="Overview" title={`${r.typeLabel}`} align="left" className="pd-heading" />
            <ScrollText text={r.description} className="pd-lead" />
            <div className="rs-actions">
              <a className="ip-submit" href={`/contact-us?unit=${r.id}`}>
                <span>Submit a request</span>
                <span className="ip-submit-arrow" aria-hidden="true">→</span>
              </a>
              <a className="ip-link-btn" href={r.plans[0].src} target="_blank" rel="noopener">
                Open the full floor plan ↗
              </a>
            </div>
          </div>
          <div className="pd-overview-media">
            <a href={r.image} target="_blank" rel="noopener" className="rs-plan rs-plan-unit" aria-label="Open this floor plan">
              <img src={r.image} alt={`Floor plan of the ${r.area} ${r.typeLabel}`} />
            </a>
          </div>
        </div>
      </section>

      <section className="ip-section pd-section ip-section-deep pd-facts-band">
        <div className="ip-wrap">
          <SectionHeading label="At a glance" title="Residence details" className="pd-heading" />
          <dl className="rs-facts">
            {facts.map(([k, v], i) => (
              <Reveal key={k} variant="flip" className="rs-fact" delay={i * 0.05}>
                <dt className="ip-label">{k}</dt>
                <dd>{v}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="ip-section pd-section rs-typical">
        <div className="ip-wrap">
          <SectionHeading label="Floor plans" title="Typical floor" className="pd-heading" />
          {r.plans.map((p) => (
            <figure key={p.src} className="rs-typical-plan">
              <figcaption className="ip-label">{p.label}</figcaption>
              <a href={p.src} target="_blank" rel="noopener" className="rs-plan" aria-label={`Open the ${p.label} floor plan`}>
                <img src={p.src} alt={`Typical floor plan, ${p.label}`} loading="lazy" width="1600" height="900" />
              </a>
            </figure>
          ))}
        </div>
      </section>

      <section className="ip-section pd-section">
        <div className="ip-wrap ip-two-col">
          <div>
            <SectionHeading label="Lifestyle" title="Community amenities" align="left" className="pd-heading" />
            <ul className="ip-pills pd-pills">
              {r.benefits.map((a, i) => (
                <motion.li
                  key={a}
                  initial={{ opacity: 0, y: 20, scale: 0.9 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: EASE, delay: i * 0.04 }}
                >
                  {a}
                </motion.li>
              ))}
            </ul>
          </div>
          <div className="rs-diagram">
            <p className="ip-label">Master plan · {r.block}</p>
            <a href={MASTER_PLAN} target="_blank" rel="noopener" className="rs-diagram-box" aria-label="Open the master plan">
              <img src={MASTER_PLAN} alt="Master plan of The Legacey showing Towers 1 to 12 and both clubhouses" loading="lazy" width="1600" height="1197" />
            </a>
          </div>
        </div>
        <div className="ip-amenity-ticker">
          <Marquee items={r.benefits} speed={50} />
        </div>
      </section>

      <section className="ip-section pd-section ip-section-tint">
        <div className="ip-wrap">
          <SectionHeading label="Gallery" title="Life at The Legacey" className="pd-heading" />
          <div className="rs-gallery">
            {r.gallery.map((g, i) => (
              <ParallaxImage key={g} src={g} alt="" shape={i % 2 ? "arch" : "round"} />
            ))}
          </div>
        </div>
      </section>

      <section className="ip-section pd-section">
        <div className="ip-wrap">
          <SectionHeading label="Explore more" title="Similar residences" className="pd-heading" />
          <div className="rs-grid">
            {similar.map((s, i) => (
              <TiltCard key={s.id} delay={i * 0.1}>
                <a href={`/residences/${s.id}`} className="rs-card">
                  <span className="rs-card-media">
                    <img src={s.image} alt={`Floor plan of the ${s.area} ${s.typeLabel}`} loading="lazy" />
                  </span>
                  <span className="rs-card-body">
                    <span className="ip-label">{s.typeLabel}</span>
                    <span className="rs-card-title">{s.area}</span>
                    <span className="rs-card-meta">
                      <span>{s.block}</span>
                      <span>{s.facing}</span>
                    </span>
                    <span className="ip-photo-card-link">View residence →</span>
                  </span>
                </a>
              </TiltCard>
            ))}
          </div>
          <p className="rs-next">
            <a className="ip-link-btn" href={`/residences/${next.id}`}>
              Next size · {next.area} →
            </a>{" "}
            <a className="ip-link-btn" href="/residences">
              All residences
            </a>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
