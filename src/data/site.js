// Site-wide details used by the navbar, menu, footer and pages.
export const SITE_NAME = "The Legacey";
export const DEVELOPER = "Ananda Homes";
export const FULL_NAME = "The Legacey by Ananda Homes";
export const TAGLINE = "Legacey for generations";
export const RERA_NO = "P02400008615";
export const RERA_URL = "https://rera.telangana.gov.in/";

export const PHONE = "+91-7679777888";
export const PHONE_HREF = "tel:+917679777888";
export const WHATSAPP_HREF = "https://wa.me/917679777888";
export const EMAIL = "info@anandahomes.co.in";

export const SALES_OFFICE = {
  label: "Ananda Homes Office",
  address: "Dev n Dev Layout, Plot No. 17 & 18, beside Allu Studios, Kokapet, Hyderabad 500075",
  hours: "Daily 09:30 – 19:30",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=Dev%20n%20Dev%20Layout%20Plot%20No.%2017%20%26%2018%20beside%20Allu%20Studios%20Kokapet%20Hyderabad%20500075",
};

export const PROJECT_SITE = {
  label: "Project Site",
  address: "Manikonda, Hyderabad, Telangana 500089",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=17.3943112,78.3784479",
  mapEmbedUrl: "https://maps.google.com/maps?ll=17.3943112,78.3784479&z=16&t=m&hl=en&output=embed",
};

export const LEGAL_LINKS = [
  {
    label: "Project brochure",
    href: "https://drive.google.com/file/d/1hY_gQ5Wjkj-oUrBVb15z6xKbILupXSl5/view?usp=sharing",
  },
  {
    label: "EC document",
    href: "https://drive.google.com/file/d/1EhdmwwiNRyJdQbf77e-3icviyxs8RmhE/view?usp=sharing",
  },
];

/** Main navigation (navbar menu). */
export const NAV_ITEMS = [
  { name: "Home", href: "/" },
  { name: "Residences", href: "/residences" },
  { name: "Amenities", href: "/#amenities" },
  { name: "Location", href: "/#location" },
  { name: "Contact us", href: "/contact-us" },
];

export const ENQUIRE_CTA = { text: "Enquire now", href: "/contact-us" };

/** Unit types (match the `type` field of the residences data). */
export const UNIT_TYPES = [
  { slug: "2-bhk", label: "2 BHK", area: "1,295 — 1,460 sft" },
  { slug: "2-5-bhk", label: "2.5 BHK", area: "1,445 sft" },
  { slug: "3-bhk", label: "3 BHK", area: "1,495 — 2,215 sft" },
];
