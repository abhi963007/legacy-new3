// Home page content for The Legacey by Ananda Homes. Section components live in src/components/sections.

export const HERO = {
  title: `The Legacey`,
  script: `by Ananda Homes`,
  // Company logo, used instead of the script text when public/brand/ananda-homes-logo.png exists.
  scriptLogo: __ANANDA_LOGO__ ? `/brand/ananda-homes-logo.png` : ``,
  labelLeft: `Manikonda`,
  labelRight: `Hyderabad`,
  // Running BHK line hidden at the client's request. To restore: [`2 BHK`, `2.5 BHK`, `3 BHK`]
  marquee: [],
  imageSrc: `/images/lg-towers-1600.webp`,
  imageAlt: `The Legacey: all 12 G+24 towers and the clubhouse in full view`,
  cta: {
    text: `Enquire now`,
    href: `#footer`,
  },
};

export const ABOUT = {
  title: `About The Legacey`,
  label: `About the project`,
  placeTitle: `Manikonda's Biggest Gated Community`,
  description: `Ananda Homes' crowning jewel, planned for timeless living, generous open space and lasting value.`,
  descriptionHighlight: `timeless living,`,
  // Key stats: each appears only here on the home page.
  stats: [
    { value: `18.1`, label: `Acres` },
    { value: `12`, label: `G+24 towers` },
    { value: `2`, label: `Clubhouses · 1 Lakh+ sft` },
    { value: `100+`, label: `Amenities` },
  ],
  items: [
    {
      imageSrc: `/images/lg-aerial-1536.webp`,
      imageAlt: `Aerial view of The Legacey: the G+24 towers and clubhouses with Hyderabad beyond`,
    },
  ],
};

export const MISSION_VISION = {
  label: `Why The Legacey?`,
  title: `Located in the Heart of Manikonda`,
  items: [
    {
      label: `Open, green living`,
      quote: `Landscaped walkways, double-height entrance lobbies and wide open courtyards — room to breathe, every day.`,
      role: `The Legacey by Ananda Homes`,
      images: [`/images/lg-courtyard-1600.webp`, `/images/lg-towers-1600.webp`],
      alt: `The central courtyard and towers of The Legacey`,
    },
    {
      label: `Built to last`,
      quote: `Ananda Homes' flagship project — TS RERA registered and planned for lasting value, for generations.`,
      role: `TS RERA No: P02400008615`,
      images: [`/images/lg-clubhouse-1600.webp`, `/images/lg-architecture-1600.webp`],
      alt: `The clubhouse and towers of The Legacey`,
    },
  ],
};

export const SERVICES = {
  label: `Residences`,
  title: `2, 2.5 & 3 BHK Residences`,
  description: `Efficient layouts, bright living spaces and private balconies — from 1,295 to 2,215 sft.`,
  points: [`2 BHK`, `2.5 BHK`, `3 BHK`],
  items: [
    {
      tag: `2 BHK`,
      title: `2 BHK residences`,
      description: `1,295 — 1,460 sft. Easy everyday living with efficient kitchens.`,
      href: `/residences?type=2-bhk`,
      imageSrc: `/images/lg-cta-1600.webp`,
      imageAlt: `A tower at The Legacey seen from the landscaped walk`,
    },
    {
      tag: `2.5 BHK`,
      title: `2.5 BHK residences`,
      description: `1,445 sft. A dedicated study for work or play.`,
      href: `/residences?type=2-5-bhk`,
      imageSrc: `/images/lg-hero-day-1600.webp`,
      imageAlt: `The Legacey towers and clubhouse across the pool`,
    },
    {
      tag: `3 BHK`,
      title: `3 BHK residences`,
      description: `1,495 — 2,215 sft. Three bedrooms, with a sit-out or balcony.`,
      href: `/residences?type=3-bhk`,
      imageSrc: `/images/lg-aerial-1600.webp`,
      imageAlt: `Aerial view of The Legacey gated community`,
    },
  ],
};

export const LOCATION = {
  mapUrl: `https://www.google.com/maps/search/?api=1&query=17.3943112,78.3784479`,
  reach: {
    label: `Location`,
    title: `Everything Within *Reach*`,
    text: `More than a home. A connected life in Manikonda.`,
    imageSrc: `/images/lg-reach-arch.webp`,
    images: [`/images/lg-reach-it.webp`, `/images/lg-reach-school.webp`, `/images/lg-reach-health.webp`, `/images/lg-reach-mall.webp`, `/images/lg-reach-home.webp`],
    items: [
      { icon: `car`, title: `Easy Access to IT Hubs` },
      { icon: `cap`, title: `Top Schools & Universities` },
      { icon: `plus`, title: `Trusted Healthcare Destinations` },
      { icon: `bag`, title: `Close to Malls & Retail Hubs` },
    ],
    cta: `Explore location`,
  },
};

/** Amenities, shown as the horizontal-scroll cards ("Ongoing projects" slot in the Abinandana template). */
export const AMENITIES = {
  label: `Lifestyle`,
  title: `Amenities`,
  script: `for every age`,
  items: [
    {
      name: `Central Courtyard`,
      href: `/#amenities`,
      location: `3+ acres`,
      imageSrc: `/images/lg-courtyard-1600.webp`,
      badge: `3+ acres`,
      period: `Central courtyard`,
      description: `A 3+ acre landscaped courtyard at the centre of the community, with jogging tracks and quiet seating.`,
      specs: [
        { label: `Walks`, value: `Landscaped` },
        { label: `Lobbies`, value: `Double-height` },
        { label: `Tracks`, value: `Jogging` },
      ],
      cta: { text: `Enquire now`, href: `/contact-us` },
    },
    {
      name: `Club Houses`,
      href: `/#amenities`,
      location: `1 Lakh+ sft`,
      imageSrc: `/images/lg-clubhouse-1600.webp`,
      badge: `2 clubhouses`,
      period: `1 Lakh+ sft`,
      description: `Banquet halls, a study & library, BBQ terrace and a supermarket — across two clubhouses.`,
      specs: [
        { label: `Area`, value: `1 Lakh+ sft` },
        { label: `Halls`, value: `Banquet` },
        { label: `Also`, value: `Library, BBQ` },
      ],
      cta: { text: `Enquire now`, href: `/contact-us` },
    },
    {
      name: `Sports & Pool`,
      href: `/#amenities`,
      location: `Pools & courts`,
      imageSrc: `/images/lg-pool-1600.webp`,
      badge: `Sports`,
      period: `Pools & courts`,
      description: `Swimming and kids' pools, badminton, cricket nets and indoor games.`,
      specs: [
        { label: `Pools`, value: `Adult & kids` },
        { label: `Courts`, value: `Badminton` },
        { label: `Nets`, value: `Cricket` },
      ],
      cta: { text: `Enquire now`, href: `/contact-us` },
    },
    {
      name: `Fitness & Spa`,
      href: `/#amenities`,
      location: `Wellness`,
      imageSrc: `/images/lg-spa-1600.webp`,
      badge: `Wellness`,
      period: `Fitness & spa`,
      description: `A fitness centre, yoga pavilion, spa and lounges for everyday wellbeing.`,
      specs: [
        { label: `Fitness`, value: `Gym` },
        { label: `Yoga`, value: `Pavilion` },
        { label: `Spa`, value: `Lounges` },
      ],
      cta: { text: `Enquire now`, href: `/contact-us` },
    },
    {
      name: `High-Rise Views`,
      href: `/#amenities`,
      location: `G+24`,
      imageSrc: `/images/lg-towers-1600.webp`,
      badge: `G+24`,
      period: `Open views`,
      description: `Upper-floor homes with open, unobstructed views over green surroundings.`,
      specs: [
        { label: `Floors`, value: `G+24` },
        { label: `Views`, value: `Open` },
        { label: `Balconies`, value: `Private` },
      ],
      cta: { text: `Enquire now`, href: `/contact-us` },
    },
  ],
};

export const PROMISE_GALLERY = {
  word: `The Clubhouse`,
  subtitle: `A space for wellness, leisure and community`,
  quote: `A home built to be handed down — Legacey for generations.`,
  credit: `TS RERA No: P02400008615`,
  imageSrc: `/images/lg-clubhouse-gallery.webp`,
  imageAlt: `The Legacey signature clubhouse and G+24 towers`,
  heading: `Gallery`,
  items: [
    {
      title: `The clubhouse`,
      imageSrc: `/images/lg-clubhouse-gallery.webp`,
      imageAlt: `The Legacey signature clubhouse and G+24 towers`,
    },
    {
      title: `Aerial view`,
      imageSrc: `/images/lg-aerial-1600.webp`,
      imageAlt: `Aerial view of The Legacey`,
    },
    {
      title: `Towers`,
      imageSrc: `/images/lg-towers-1600.webp`,
      imageAlt: `The Legacey towers in the evening`,
    },
    {
      title: `Landscaped walk`,
      imageSrc: `/images/lg-cta-wide.webp`,
      imageAlt: `A G+24 tower above the landscaped walk`,
    },
    {
      title: `Clubhouse at dusk`,
      imageSrc: `/images/lg-clubhouse-1600.webp`,
      imageAlt: `The clubhouse and towers at dusk`,
    },
    {
      title: `Sunlit terraces`,
      imageSrc: `/images/lg-cam-02-1600.webp`,
      imageAlt: `A sunlit terrace with seating`,
    },
    {
      title: `Clubhouse & pool`,
      imageSrc: `/images/lg-hero-day-1600.webp`,
      imageAlt: `The clubhouse and pool at sunrise`,
    },
    {
      title: `Courtyard gardens`,
      imageSrc: `/images/lg-courtyard-1600.webp`,
      imageAlt: `The landscaped central courtyard`,
    },
    {
      title: `Wellness`,
      imageSrc: `/images/lg-spa-1600.webp`,
      imageAlt: `The garden and spa pavilion at dusk`,
    },
  ],
};

export const CTA = {
  title: `Schedule a visit today`,
  script: ``,
  contentOffset: `max(0px, min(5.5rem, calc(100svh - 820px)))`,
  description: `Walk the site and explore the homes in person`,
  imageSrc: `/images/lg-cta-1600.webp`,
  wideImageSrc: `/images/lg-cta-wide.webp`,
  poster: `/images/lg-cta-1600.webp`,
  imageAlt: `The Legacey G+24 towers, shaded pergola walkways and landscaped courtyard`,
  primaryButton: {
    text: `Enquire now`,
    href: `#footer`,
  },
};
