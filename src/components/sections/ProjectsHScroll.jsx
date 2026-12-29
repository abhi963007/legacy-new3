import { useEffect, useRef, useState } from "react";
/* Bougainvillea trailing from the top and bottom of the screen as the panels
   glide past (wide screens only). Safari needs the HEVC .mov for see-through. */
const SAFARI = typeof navigator !== "undefined" && /^((?!chrome|chromium|android|crios|fxios|edg).)*safari/i.test(navigator.userAgent);
const bloom = (clip, place) => (
  <video
    className={`ph-flower ${place}`}
    src={`/videos/bougainvillea-flowers_${clip}.${SAFARI ? "mov" : "webm"}`}
    muted
    loop
    playsInline
    preload="metadata"
    aria-hidden="true"
  />
);
/* A cluster in each corner of the screen; the bottom two are turned over */
const corners = () => (
  <>
    {bloom("01", "ph-flower-tl")}
    {bloom("02", "ph-flower-tr")}
    {bloom("02", "ph-flower-bl")}
    {bloom("01", "ph-flower-br")}
  </>
);
/* Ongoing projects: the section pins while you scroll and the project
   panels glide sideways; each photo un-zooms and its caption lifts in as
   the panel reaches the centre. Below 900px it falls back to stacked cards. */
function ProjectsHScroll({ label, title, script, items = [] }) {
  const sec = useRef(null),
    track = useRef(null),
    bar = useRef(null);
  const [flowers, setFlowers] = useState(() => typeof window !== "undefined" && window.innerWidth >= 900);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    const on = () => setFlowers(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  useEffect(() => {
    if (!flowers || !sec.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((es) =>
      es.forEach((e) => (e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause())),
    );
    sec.current.querySelectorAll("video").forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, [flowers, items.length]);
  useEffect(() => {
    let raf = 0;
    const run = () => {
      raf = 0;
      const s = sec.current,
        tr = track.current;
      if (!s || !tr) {
        return;
      }
      const wide = window.innerWidth >= 900;
      const vh = window.innerHeight;
      if (!wide) {
        document.documentElement.removeAttribute("data-bloom");
        tr.style.transform = ``;
        s.style.height = ``;
        tr.querySelectorAll(`.ph-panel`).forEach((p) =>
          p.style.setProperty(`--p`, `1`),
        );
        return;
      }
      const dist = Math.max(0, tr.scrollWidth - window.innerWidth);
      s.style.height = `${vh + dist}px`;
      const r = s.getBoundingClientRect();
      const prog = Math.min(1, Math.max(0, -r.top / Math.max(1, dist)));
      tr.style.transform = `translate3d(${-prog * dist}px,0,0)`;
      // flowers reach the corners: give the header solid backings while they do
      document.documentElement.toggleAttribute("data-bloom", r.top < vh * 0.15 && r.bottom > vh * 0.15);
      if (bar.current) {
        bar.current.style.transform = `scaleX(${prog})`;
      }
      const cx = window.innerWidth / 2;
      tr.querySelectorAll(`.ph-panel`).forEach((p) => {
        const b = p.getBoundingClientRect();
        const c = b.left + b.width / 2;
        const v = 1 - Math.min(1, Math.abs(c - cx) / (window.innerWidth * 0.9));
        p.style.setProperty(`--p`, v.toFixed(3));
      });
    };
    const req = () => {
      if (!raf) {
        raf = requestAnimationFrame(run);
      }
    };
    run();
    window.addEventListener(`scroll`, req, {
      passive: true,
    });
    window.addEventListener(`resize`, req);
    const imgs = track.current ? track.current.querySelectorAll(`img`) : [];
    imgs.forEach((i) => i.addEventListener(`load`, req));
    return () => {
      window.removeEventListener(`scroll`, req);
      window.removeEventListener(`resize`, req);
      cancelAnimationFrame(raf);
      document.documentElement.removeAttribute("data-bloom");
    };
  }, [items.length]);
  return (
    <section
      ref={sec}
      aria-label={title || `Ongoing projects`}
      className="ph-section"
    >
      <div className="ph-sticky">
        <div ref={track} className="ph-track">
          <div className="ph-intro">
            <p className="ph-label">{label}</p>
            <h2 className="ph-title">
              {title}
              {script ? <span className="ph-script">{script}</span> : null}
            </h2>
            <p className="ph-hint">Scroll to explore →</p>
          </div>
          {items.map((it, i) => (
            <article className="ph-panel" key={i}>
                <div className="ph-media">
                <img
                  src={it.imageSrc}
                  alt={it.imageAlt || it.name}
                  loading="lazy"
                />
                <span className="ph-badge">{it.badge}</span>
              </div>
              <div className="ph-info">
                <p className="ph-count">
                  <span>{String(i + 1).padStart(2, `0`)}</span>
                  {` / ${String(items.length).padStart(2, `0`)}`}
                </p>
                <h3 className="ph-name">{it.name}</h3>
                <p className="ph-loc">{it.location}</p>
                <p className="ph-desc">{it.description}</p>
                <dl className="ph-specs">
                  {(it.specs || []).map((s, k) => (
                    <div key={k}>
                      <dt>{s.label}</dt>
                      <dd>{s.value}</dd>
                    </div>
                  ))}
                </dl>
                {it.cta && (
                  <a href={it.cta.href} className="ph-cta">
                    {it.cta.text} →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
        {/* the four clusters stay put; only the slides move behind them */}
        {flowers && corners()}
        <div className="ph-progress">
          <div ref={bar} className="ph-bar" />
        </div>
      </div>
    </section>
  );
}
export default ProjectsHScroll;
