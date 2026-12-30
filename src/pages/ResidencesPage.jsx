import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "motion/react";
import { RESIDENCES } from "../data/residences";
import { UNIT_TYPES } from "../data/site";
import PageShell from "../components/page/PageShell";
import PageIntro from "../components/inner/PageIntro";
import SectionHeading from "../components/inner/SectionHeading";
import Reveal from "../components/inner/Reveal";
import TiltCard from "../components/inner/TiltCard";
import KineticBand from "../components/inner/KineticBand";
import { REAL } from "../components/inner/images";

const FILTERS = [{ slug: "all", label: "All" }, ...UNIT_TYPES];
const SORTS = [
  { id: "relevance", label: "Featured", fn: (a, b) => a.order - b.order },
  { id: "small", label: "Smallest first", fn: (a, b) => a.areaNum - b.areaNum },
  { id: "large", label: "Largest first", fn: (a, b) => b.areaNum - a.areaNum },
];

export default function ResidencesPage() {
  const [params, setParams] = useSearchParams();
  const type = FILTERS.some((f) => f.slug === params.get("type")) ? params.get("type") : "all";
  const sort = SORTS.some((s) => s.id === params.get("sort")) ? params.get("sort") : "relevance";
  const set = (key, value, fallback) => {
    const next = new URLSearchParams(params);
    if (value === fallback) next.delete(key);
    else next.set(key, value);
    setParams(next, { replace: true });
  };
  const list = useMemo(
    () => RESIDENCES.filter((r) => type === "all" || r.type === type).sort(SORTS.find((s) => s.id === sort).fn),
    [type, sort],
  );

  return (
    <PageShell>
      <PageIntro
        label="The Legacey · Manikonda"
        title="Residences"
        script="2 · 2.5 · 3 BHK"
        text="Nineteen flat sizes across Towers 1–12, from 1,295 to 2,215 sft."
        image={REAL.residencesHero}
        imageAlt="The Legacey central courtyard and towers"
        chips={[`${RESIDENCES.length} flat sizes`, "12 G+24 towers", `RERA P02400008615`]}
      />

      <section id="units" className="ip-section">
        <div className="ip-wrap">
          <div className="ip-head-row">
            <SectionHeading label="Available apartments" title="Find your home" />
            <Reveal variant="slideLeft" className="ip-filters" delay={0.15}>
              {FILTERS.map((f) => (
                <button
                  key={f.slug}
                  type="button"
                  className={`ip-filter${type === f.slug ? " is-active" : ""}`}
                  onClick={() => set("type", f.slug, "all")}
                  aria-pressed={type === f.slug}
                >
                  {type === f.slug && <motion.span layoutId="ip-filter-pill" className="ip-filter-pill" />}
                  <span>{f.label}</span>
                </button>
              ))}
            </Reveal>
          </div>

          <div className="rs-toolbar">
            <p className="ip-label">
              {list.length} {list.length === 1 ? "residence" : "residences"}
            </p>
            <label className="rs-sort">
              <span className="ip-label">Sort</span>
              <select value={sort} onChange={(e) => set("sort", e.target.value, "relevance")}>
                {SORTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="rs-grid">
            {list.map((r, i) => (
              <TiltCard key={r.id} delay={(i % 3) * 0.08}>
                <a href={`/residences/${r.id}`} className="rs-card">
                  <span className="rs-card-media">
                    <img src={r.image} alt={`Floor plan of the ${r.area} ${r.typeLabel}`} loading="lazy" />
                  </span>
                  <span className="rs-card-body">
                    <span className="ip-label">{r.typeLabel}</span>
                    <span className="rs-card-title">{r.area}</span>
                    <span className="rs-card-meta">
                      <span>{r.block}</span>
                      <span>{r.facing}</span>
                      <span>{r.extras}</span>
                    </span>
                    <span className="ip-photo-card-link">View residence →</span>
                  </span>
                </a>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      <KineticBand top="LEGACEY FOR GENERATIONS" bottom="THE LEGACEY · MANIKONDA · HYDERABAD" />
    </PageShell>
  );
}
