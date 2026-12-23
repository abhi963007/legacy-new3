import LogoMark from "./LogoMark";
const EXPLORE = [
  [`Home`, `/`],
  [`About`, `/#about`],
  [`Residences`, `/residences`],
  [`Amenities`, `/#amenities`],
  [`Location`, `/#location`],
  [`Contact us`, `/contact-us`],
];
const PROJECTS = [
  [`2 BHK residences`, `/residences?type=2-bhk`],
  [`2.5 BHK residences`, `/residences?type=2-5-bhk`],
  [`3 BHK residences`, `/residences?type=3-bhk`],
  [`All residences`, `/residences`],
];
const LEGAL = [
  [`Project brochure`, `https://drive.google.com/file/d/1hY_gQ5Wjkj-oUrBVb15z6xKbILupXSl5/view?usp=sharing`],
  [`EC document`, `https://drive.google.com/file/d/1EhdmwwiNRyJdQbf77e-3icviyxs8RmhE/view?usp=sharing`],
  [`TS RERA`, `https://rera.telangana.gov.in/`],
];
function Icon({ d }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={16}
      height={16}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      {d.map((p, i) => (
        <path d={p} key={i} />
      ))}
    </svg>
  );
}
const IG = [
  `M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z`,
  `M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z`,
  `M17.5 6.5h.01`,
];
const YT = [
  `M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8z`,
  `M10 9.5v5l4.5-2.5z`,
];
const LI = [
  `M4 9h4v11H4zM6 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4z`,
  `M10 9h3.8v1.6c.6-1.1 2-1.9 3.7-1.9 3 0 3.5 2 3.5 4.6V20h-4v-5.8c0-1.4 0-2.6-1.6-2.6s-1.8 1.2-1.8 2.5V20h-4z`,
];
const FB = [
  `M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1z`,
];
const list = (rows) => (
  <ul>
    {rows.map(([t, h], i) => (
      <li key={i}>
        <a href={h}>{t}</a>
      </li>
    ))}
  </ul>
);

/* Site footer: four aligned columns, then the wave sign-off panel. */
function SiteFooter() {
  return (
    <footer className="sf" aria-label="The Legacey by Ananda Homes">
      <div className="sf-in">
        <div className="sf-grid">
          <div className="sf-intro">
            <div className="sf-intro-top">
              <img src="/brand/logo-full-white.png" alt="The Legacey by Ananda Homes" width={447} height={455} className="sf-logo" />
              <p className="sf-lead">
                Luxury 2, 2.5 &amp; 3 BHK residences in Manikonda, Hyderabad.
                TS RERA No: P02400008615.
              </p>
            </div>
            <a href={`/contact-us`} className="sf-btn">
              Enquire now
            </a>
          </div>
          <nav className="sf-col" aria-label="Explore">
            <p className="sf-h">Explore</p>
            {list(EXPLORE)}
          </nav>
          <nav className="sf-col" aria-label="Residences">
            <p className="sf-h">Residences</p>
            {list(PROJECTS)}
          </nav>
          <div className="sf-col">
            <p className="sf-h">Contact</p>
            <ul>
              <li>
                <a href="tel:+917679777888">+91-7679777888</a>
              </li>
              <li>
                <a href="https://wa.me/917679777888" target="_blank" rel="noopener">WhatsApp</a>
              </li>
              <li>
                <a href="mailto:info@anandahomes.co.in" className="sf-mail">
                  info@anandahomes.co.in
                </a>
              </li>
            </ul>
            <p className="sf-addr">
              Ananda Homes Office, Dev n Dev Layout, Plot No. 17 &amp; 18, beside Allu Studios, Kokapet, Hyderabad 500075
            </p>
            <div className="sf-social sf-legal">
              {LEGAL.map(([t, h]) => (
                <a key={t} href={h} target="_blank" rel="noopener">
                  {t} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* sign-off panel: wave artwork with the lock-up drawn over it (artwork is 1910 x 634) */}
      <div className="lgf">
        <svg className="lgf-lock" viewBox="0 0 1910 634" role="img" aria-label="The Legacey by Ananda Homes">
          <path className="lgf-rule" d="M666 133H821M1088 133H1243" />
          <text className="lgf-the" x="887" y="147" textLength="131" lengthAdjust="spacing">THE</text>
          <text className="lgf-word" x="501" y="317" textLength="909" lengthAdjust="spacingAndGlyphs">LEGACEY</text>
          <text className="lgf-by" x="785" y="384" textLength="343" lengthAdjust="spacing">by Ananda Homes</text>
        </svg>
        <div className="lgf-bar">
          <p>© 2026 The Legacey by Ananda Homes – TS RERA P02400008615</p>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({
                top: 0,
                behavior: `smooth`,
              });
            }}
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
export default SiteFooter;
