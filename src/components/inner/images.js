// Renders of The Legacey in /public/images.
const img = (name) => `/images/lg-${name}-1600.webp`;

export const IMAGES = {
  aerial: img("aerial-city"),
  courtyard: img("courtyard"),
  towers: img("towers"),
};

export const REAL = {
  residencesHero: IMAGES.courtyard,
  contactHero: IMAGES.aerial,
  detailHero: IMAGES.towers,
};
