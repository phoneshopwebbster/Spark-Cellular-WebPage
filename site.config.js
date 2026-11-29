/**
 * ============================================================================
 * BUSINESS & THEME TEMPLATE CONFIGURATION
 * ============================================================================
 * To reuse this landing page for a new store:
 *   1. Duplicate the project folder
 *   2. Update the values in `siteConfig` below
 *   3. (Optional) Replace `/public/logo.svg` and `/public/favicon.svg`
 *
 * All business info, phone/SMS links, addresses, hours, and theme colors
 * automatically update across index.html, thank-you.html, privacy-policy.html,
 * and terms-conditions.html.
 * ============================================================================
 */
export const siteConfig = {
  brand: {
    name: "Spark Cellular",
    shortName: "Spark Cellular",
    tagline: "Local Electronics & Device Services",
    city: "Webster",
    state: "TX",
    country: "United States",
    area: "Webster, Clear Lake & Houston Bay Area",
    logo: "/spark-logo.svg",
    favicon: "/favicon.svg"
  },

  theme: {
    primary: "#005CE6",
    primaryDark: "#0048B3",
    primaryHover: "#084ED2",
    primaryLight: "#2575FC",
    heroBg: "#0056D6",
    tint: "#EBF3FF",
    onDarkAccent: "#60A5FA",
    dark: "#0F172A"
  },

  contact: {
    phone: "(346) 644-5044",
    phoneTel: "+13466445044",
    sms: "+13466445044",
    whatsapp: "13466445044",
    address: {
      street: "501 El Dorado Blvd #C",
      city: "Webster",
      state: "TX",
      zip: "77598",
      full: "501 El Dorado Blvd #C, Webster, TX 77598"
    },
    googleMapsDirectionsUrl:
      "https://maps.google.com/?q=Spark+Cellular,+501+El+Dorado+Blvd+%23C,+Webster,+TX+77598",
    googleReviewsUrl:
      "https://maps.google.com/?q=Spark+Cellular,+501+El+Dorado+Blvd+%23C,+Webster,+TX+77598"
  },

  hours: {
    weekday: "10:00 am – 8:00 pm",
    saturday: "10:00 am – 8:00 pm",
    sunday: "10:00 am – 7:00 pm",
    summary: "Mon–Sat 10:00 am – 8:00 pm · Sun 10:00 am – 7:00 pm"
  },

  stats: {
    rating: "4.9",
    ratingCount: "700+"
  }
};
