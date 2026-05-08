export const GYM = {
  name: "Awasthi Fitness Club",
  shortName: "AFC",
  tagline: "Strength Has a Home.",
  description:
    "Jabalpur's premier unisex gym — CrossFit, Powerlifting & Weight Training since 2002.",
  founded: 2002,
  rating: 4.6,
  reviewCount: 158,

  /* ── Contact ─────────────────────────────────────────────── */
  phone: "+91 XXXXXXXXXX",           // [TBC] replace with real number
  phoneRaw: "+91XXXXXXXXXX",         // [TBC] for tel: links
  whatsapp: "91XXXXXXXXXX",          // [TBC] for wa.me/ links
  email: "info@awasthifitnessclub.in", // [TBC]

  /* ── Location ────────────────────────────────────────────── */
  address: {
    street: "Shastri Nagar",
    city: "Jabalpur",
    state: "Madhya Pradesh",
    pin: "482003",
    full: "Shastri Nagar, Jabalpur, Madhya Pradesh 482003",
  },

  /* ── Hours ───────────────────────────────────────────────── */
  hours: [
    { days: "Mon – Sat", time: "6:00 AM – 10:00 PM" },
    { days: "Sunday",    time: "7:00 AM – 1:00 PM"  },
  ],

  /* ── Social ──────────────────────────────────────────────── */
  instagram: "awasthifitnessclub",
  instagramUrl: "https://www.instagram.com/awasthifitnessclub/",
  googleMapsUrl: "https://maps.google.com/?q=Awasthi+Fitness+Club+Shastri+Nagar+Jabalpur",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3668.0!2d79.94!3d23.18!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sAwasthi+Fitness+Club!5e0!3m2!1sen!2sin!4v1", // [TBC] real embed URL

  /* ── Second branch ───────────────────────────────────────── */
  branch2Instagram: "https://www.instagram.com/soulfitjabalpur/",

  /* ── URLs ────────────────────────────────────────────────── */
  siteUrl: "https://awasthifitnessclub.in", // [TBC] update after domain purchase
} as const;

/* Convenience links */
export const LINKS = {
  whatsapp: `https://wa.me/${GYM.whatsapp}?text=Hi%2C%20I%27d%20like%20to%20book%20a%20free%20trial%20session%20at%20Awasthi%20Fitness%20Club.`,
  call:      `tel:${GYM.phoneRaw}`,
  instagram: GYM.instagramUrl,
  directions: GYM.googleMapsUrl,
  trialWhatsapp: `https://wa.me/${GYM.whatsapp}?text=Hi%2C%20I%27d%20like%20to%20book%20a%20free%20trial%20session.`,
  membershipWhatsapp: `https://wa.me/${GYM.whatsapp}?text=Hi%2C%20I%27d%20like%20to%20know%20about%20the%20membership%20plans.`,
} as const;
