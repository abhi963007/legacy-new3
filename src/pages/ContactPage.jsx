import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import {
  EMAIL,
  PHONE,
  PHONE_HREF,
  WHATSAPP_HREF,
  SALES_OFFICE,
  PROJECT_SITE,
  LEGAL_LINKS,
  RERA_NO,
} from "../data/site";
import { findResidence } from "../data/residences";
import PageShell from "../components/page/PageShell";
import PageIntro from "../components/inner/PageIntro";
import SectionHeading from "../components/inner/SectionHeading";
import FancyForm from "../components/inner/FancyForm";
import TiltCard from "../components/inner/TiltCard";
import { REAL } from "../components/inner/images";
import { EASE_IN_OUT } from "../components/inner/motion";

const FIELDS = [
  { name: "name", label: "Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "number", label: "Number", type: "tel", required: true, full: true },
  { name: "message", label: "Message", type: "textarea" },
];

export default function ContactPage() {
  const [params] = useSearchParams();
  const unit = findResidence(params.get("unit") || "");
  const values = useMemo(
    () =>
      unit
        ? { message: `I'm interested in the ${unit.area} ${unit.typeLabel} in ${unit.block}. Please share the details.` }
        : {},
    [unit],
  );
  return (
    <PageShell>
      <PageIntro
        label="Get in touch"
        title="Contact us"
        script="schedule a visit"
        text="Visit our sales office, call us, or send a message about The Legacey's 2, 2.5 & 3 BHK residences."
        chips={["Manikonda, Hyderabad", `RERA ${RERA_NO}`]}
        image={REAL.contactHero}
        imageAlt="Aerial view of The Legacey in Manikonda"
      />

      <section className="ip-section">
        <div className="ip-wrap ip-contact-grid">
          <TiltCard delay={0}>
            <div className="ip-contact-item">
              <span className="ip-label">Talk to us</span>
              <a className="ip-big-link" href={PHONE_HREF}>
                {PHONE}
              </a>
              <a className="ip-big-link ip-big-link-sm" href={WHATSAPP_HREF} target="_blank" rel="noopener">
                WhatsApp ↗
              </a>
            </div>
          </TiltCard>
          <TiltCard delay={0.09}>
            <div className="ip-contact-item">
              <span className="ip-label">Write to us</span>
              <a className="ip-big-link" href={`mailto:${EMAIL}`}>
                {EMAIL}
              </a>
            </div>
          </TiltCard>
          <TiltCard delay={0.18}>
            <div className="ip-contact-item">
              <span className="ip-label">{SALES_OFFICE.label}</span>
              <p className="ip-body-lg">{SALES_OFFICE.address}</p>
              <p className="ip-small">{SALES_OFFICE.hours}</p>
              <a className="ip-link-btn" href={SALES_OFFICE.mapUrl} target="_blank" rel="noopener">
                Open in Google Maps ↗
              </a>
            </div>
          </TiltCard>
          <TiltCard delay={0.27}>
            <div className="ip-contact-item">
              <span className="ip-label">{PROJECT_SITE.label}</span>
              <p className="ip-body-lg">{PROJECT_SITE.address}</p>
              <div className="ip-contact-social">
                {LEGAL_LINKS.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener">
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          </TiltCard>
        </div>
      </section>

      <section className="ip-section ip-section-tint">
        <div className="ip-wrap">
          <SectionHeading label="Send a message" title="Tell us what you are looking for" />
          <div className="ip-contact-split">
            <div className="ip-map-card">
              <motion.div
                className="ip-map ip-map-tall"
                initial={{ clipPath: "inset(0% 0% 99% 0% round 1.25rem)" }}
                whileInView={{ clipPath: "inset(0% 0% 0% 0% round 1.25rem)" }}
                viewport={{ once: true, amount: "some" }}
                transition={{ duration: 1.2, ease: EASE_IN_OUT }}
              >
                <iframe title="The Legacey project site location" src={PROJECT_SITE.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </motion.div>
              <div className="ip-map-foot">
                <span className="ip-label">The Legacey · Manikonda</span>
                <a className="ip-link-btn" href={PROJECT_SITE.mapUrl} target="_blank" rel="noopener">
                  Open in Google Maps ↗
                </a>
              </div>
            </div>
            <div className="cr-form-card">
              <FancyForm id="contact-form" subject="The Legacey enquiry" fields={FIELDS} values={values} button="Send message" />
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
