import { SmoothScroll } from "../components/kit/SmoothScroll";
import Navbar from "../components/layout/Navbar";
import SiteFooter from "../components/layout/SiteFooter";
import HeroArchPoster from "../components/sections/HeroArchPoster";
import AboutArchCurve from "../components/sections/AboutArchCurve";
import MissionVisionFlip from "../components/sections/MissionVisionFlip";
import VerandaFeature from "../components/sections/VerandaFeature";
import ServicesShowcase from "../components/sections/ServicesShowcase";
import LocationCompact from "../components/sections/LocationCompact";
import ProjectsHScroll from "../components/sections/ProjectsHScroll";
import GalleryWindowMerge from "../components/sections/GalleryWindowMerge";
import CtaPosterPhoto from "../components/sections/CtaPosterPhoto";
import { ENQUIRE_CTA, NAV_ITEMS, SITE_NAME } from "../data/site";
import {
  HERO,
  ABOUT,
  MISSION_VISION,
  VERANDA,
  SERVICES,
  LOCATION,
  AMENITIES,
  PROMISE_GALLERY,
  CTA,
} from "../data/home";

export default function HomePage() {
  return (
    <main
      data-button="outline"
      data-card="frame"
      data-pattern="none"
      className="relative isolate overflow-clip bg-background text-foreground"
    >
      <SmoothScroll />
      <div className="kit-pattern" aria-hidden="true" />
      <Navbar brand={SITE_NAME} navItems={NAV_ITEMS} cta={ENQUIRE_CTA} pillNav={false} />
      <div id="hero" data-section="hero" data-scene className="contents">
        <HeroArchPoster {...HERO} />
      </div>
      <div id="about" data-section="about">
        <AboutArchCurve {...ABOUT} />
      </div>
      <div id="why" data-section="testimonial">
        <MissionVisionFlip {...MISSION_VISION} />
      </div>
      <div id="veranda" data-section="veranda">
        <VerandaFeature {...VERANDA} />
      </div>
      <div id="residences" data-section="statement">
        <ServicesShowcase {...SERVICES} />
      </div>
      <div id="location" data-section="process">
        <LocationCompact {...LOCATION} />
      </div>
      <div id="amenities" data-section="pricing">
        <ProjectsHScroll {...AMENITIES} />
      </div>
      <div id="gallery" data-section="gallery" data-scene data-gallery>
        <GalleryWindowMerge {...PROMISE_GALLERY} />
      </div>
      <div id="cta" data-section="cta" data-scene>
        <CtaPosterPhoto {...CTA} />
      </div>
      <div id="footer" data-section="footer">
        <SiteFooter />
      </div>
    </main>
  );
}
