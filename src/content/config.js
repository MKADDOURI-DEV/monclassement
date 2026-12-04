/**
 * CENTRAL CONFIGURATION — everything a hotelier or the agency owner edits lives here.
 * Replace every value marked (placeholder) with the company's real details.
 */
export const config = {
  brand: {
    name: "MONCLASSEMENT",
    suffix: { fr: "Conseil hôtelier", en: "Hotel consulting", ar: "استشارات فندقية" },
    monogram: "MC",
    // No image logo: the brand is set as a typographic wordmark with a star mark.
    // Upload a logo and paste its URL here to replace the wordmark everywhere.
    logo: "",
    // Public address of the site, used for canonical, hreflang, Open Graph,
    // sitemap.xml and robots.txt. It is set at build time from the VITE_SITE_URL
    // environment variable (see vite.config.js and .env.example): the final
    // domain once confirmed, otherwise the Vercel production URL of the project.
    siteUrl: import.meta.env.VITE_SITE_URL || "https://monclassement.vercel.app",
    // Social sharing picture (Open Graph / Twitter), served from public/images.
    shareImage: "/images/hero.jpg",
  },
  contact: {
    // Adresse e-mail officielle du cabinet.
    email: "contact@monclassement.ma",
    // Téléphone fixe (affichage et appel) distinct du numéro WhatsApp. Un champ vide n'est jamais affiché sur le site.
    phone: "05 22 23 65 86",
    phoneHref: "+212522236586",
    whatsapp: "212689800017",
    whatsappMessage: {
      fr: "Bonjour, je souhaite un accompagnement qualité pour mon hôtel.",
      en: "Hello, I would like quality consulting support for my hotel.",
      ar: "مرحباً، أرغب في الحصول على استشارة جودة لفندقي.",
    },
    address: {
      fr: "Casablanca, Maroc",
      en: "Casablanca, Morocco",
      ar: "الدار البيضاء، المغرب",
    },
    hours: {
      fr: "Lundi à vendredi · 9h00 à 18h00 · Heure de Casablanca",
      en: "Monday to Friday · 09:00 to 18:00 · Casablanca time",
      ar: "الاثنين إلى الجمعة · 09:00 إلى 18:00 · توقيت الدار البيضاء",
    },
    mapQuery: "Casablanca Maroc",
    // The contact form and booking requests open WhatsApp on contact.whatsapp
    // with a prefilled message: nothing is stored by the site.
  },
  /**
   * RENDEZ-VOUS: availability rules.
   * Every slot shown on the booking page is generated from these values, and the
   * server re-checks them on each request, so changing them updates the calendar.
   */
  booking: {
    /** Public Calendly scheduling page embedded on the booking page. */
    calendlyUrl: "https://calendly.com/sforhetcasablanca/30min",
    /** Appointment follow-ups use the same official contact.whatsapp number. */
    /** Africa/Casablanca — the only time zone the calendar works in. */
    timezone: "Africa/Casablanca",
    /** 0 = Sunday … 6 = Saturday. The firm's working week is Monday to Friday. */
    workingDays: [1, 2, 3, 4, 5],
    /** Opening and closing time of the bookable day. */
    workingHours: { start: "09:00", end: "17:00" },
    /** Length of one appointment, in minutes. */
    slotDurationMinutes: 30,
    /** No gap between two appointments: 09:00–17:00 gives a slot every 30 minutes. */
    breakMinutes: 0,
    // The Google Calendar checked for availability is configured server-side only
    // (GOOGLE_CALENDAR_ID, see src/lib/google-calendar.server.js).
  },
  social: {
    linkedin: "https://www.linkedin.com/",
    instagram: "https://www.instagram.com/",
  },
};

export function whatsappHref(lang = "fr") {
  const text = config.contact.whatsappMessage[lang] || config.contact.whatsappMessage.fr;
  return `https://wa.me/${config.contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function mapEmbedSrc() {
  return `https://www.google.com/maps?q=${encodeURIComponent(config.contact.mapQuery)}&output=embed`;
}