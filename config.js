/**
 * ============================================================================
 * SAURABH & ISHA — CENTRAL ENGAGEMENT INVITATION CONFIGURATION
 * ============================================================================
 * Edit any value below to update the website across every section.
 * Save this file and refresh the browser (no build step required).
 *
 * NOTE ON PLACEHOLDERS:
 * - Fields left blank ("") or marked [Editable] are intentionally unpopulated
 *   so no personal details are fabricated. Replace them with your real info.
 * ============================================================================
 */

window.INVITATION_CONFIG = {
  // 1. Page Metadata & Branding
  pageTitle: "Saurabh & Isha | Engagement Celebration",
  monogram: "S & I",
  heroSubtitle: "Together with a Beautiful Beginning",
  heroHeading: "Two Hearts, One Beautiful Beginning",
  invitationHeading: "YOU ARE CORDIALLY INVITED",
  invitationSubheading: "To celebrate the engagement of",
  invitationMessage:
    "With immense joy and love, we invite you to celebrate the beginning of our forever.",

  // 2. Couple Details
  couple: {
    groom: {
      roleLabel: "GROOM",
      name: "Saurabh",
      // Replace with Saurabh's photo (recommended 3:4 portrait, e.g. "assets/images/saurabh.jpg")
      photo: "assets/images/groom-placeholder.jpg",
      photoAlt: "Saurabh — Royal Engagement Aesthetic Placeholder",
      // Optional short introduction (leave "" to keep hidden, or add your own text)
      intro: "",
    },
    bride: {
      roleLabel: "BRIDE",
      name: "Isha",
      // Replace with Isha's photo (recommended 3:4 portrait, e.g. "assets/images/isha.jpg")
      photo: "assets/images/bride-placeholder.jpg",
      photoAlt: "Isha — Royal Engagement Aesthetic Placeholder",
      // Optional short introduction (leave "" to keep hidden, or add your own text)
      intro: "",
    },
  },

  // 3. Family Names (Optional Editable Placeholders — hidden unless showInUI is true)
  families: {
    showInUI: false, // Set to true after filling in real family names below
    groomParentsLabel: "Son of [Editable: Groom's Parents / Family Name]",
    brideParentsLabel: "Daughter of [Editable: Bride's Parents / Family Name]",
    hostsNote: "Together with our loving families",
  },

  // 4. Main Event & Countdown Settings
  event: {
    title: "Engagement Ceremony",
    dateDisplay: "Sunday, 13 December 2026",
    shortDateDisplay: "13 December 2026",
    timeDisplay: "11:00 AM onwards",
    // ISO 8601 timestamp in Asia/Kolkata (+05:30) for accurate countdown & calendar export
    isoDateTime: "2026-12-13T11:00:00+05:30",
    // Approximate end time used when generating calendar events (3 hours after start)
    isoEndDateTime: "2026-12-13T14:00:00+05:30",
    timeZone: "Asia/Kolkata",
    countdownCompletedText: "THE CELEBRATION HAS BEGUN!",
  },

  // 5. Venue & Location Details
  venue: {
    name: "Tushar Hotel",
    address: "Tushar Hotel, Nalasopara, Vasai-Virar",
    // Google Maps search & directions links based on the venue name & area (no fabricated coordinates)
    googleMapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Tushar+Hotel+Nalasopara+Vasai-Virar",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=Tushar+Hotel+Nalasopara+Vasai-Virar",
    // Embedded interactive map URL (replace with exact Google Maps Embed src if desired)
    mapEmbedUrl:
      "https://maps.google.com/maps?q=Tushar%20Hotel%2C%20Nalasopara%2C%20Vasai-Virar&t=&z=14&ie=UTF8&iwloc=&output=embed",
  },

  // 6. Event Timeline List (Add more objects to this array anytime to expand the schedule)
  events: [
    {
      id: "engagement-ceremony",
      badge: "Royal Celebration",
      title: "Engagement Ceremony",
      date: "13 December 2026",
      day: "Sunday",
      time: "11:00 AM onwards",
      venue: "Tushar Hotel",
      address: "Nalasopara, Vasai-Virar",
      dressCode: "Royal Indian Festive / Pastel & Gold",
      description:
        "An afternoon of joy, ring exchange, warm blessings, and celebration as Saurabh and Isha begin their forever together.",
    },
  ],

  // 7. Love Story 3D Carousel Photos (Replace src paths with your uploaded couple photos)
  storySection: {
    heading: "EVERY LOVE STORY IS BEAUTIFUL, BUT OURS IS OUR FAVOURITE.",
    autoplayIntervalMs: 4800,
    slides: [
      {
        src: "assets/images/story-1-couple.jpg",
        alt: "Saurabh and Isha — A Spark Under Golden Lights",
        objectPosition: "50% 62%",
        tag: "Chapter I",
        caption: "A Spark Under Golden Lights",
        subtitle: "Two hearts, one unforgettable journey together",
      },
      {
        src: "assets/images/story-2.jpg",
        alt: "Engagement rings with white roses and blush petals — Placeholder 2",
        tag: "Chapter II",
        caption: "A Promise Sealed in Gold",
        subtitle: "Two souls choosing each other for a lifetime of grace",
      },
      {
        src: "assets/images/story-3.jpg",
        alt: "Hands intertwined in ivory and gold attire — Placeholder 3",
        tag: "Chapter III",
        caption: "Hand in Hand, Heart to Heart",
        subtitle: "Every shared smile leading to this celebration",
      },
      {
        src: "assets/images/story-4.jpg",
        alt: "Royal palace celebration setting with candelabras — Placeholder 4",
        tag: "Chapter IV",
        caption: "Forever Begins With You",
        subtitle: "Counting down the moments to 13 December 2026",
      },
    ],
  },

  // 8. Special Moments Cinematic Gallery (Supports full-width feature & lightbox)
  gallerySection: {
    heading: "SPECIAL MOMENTS",
    subheading: "Glimpses of romance, warmth, and timeless elegance",
    photos: [
      {
        src: "assets/images/hero-palace-arch.jpg",
        alt: "Royal floral engagement archway bathed in golden candlelight",
        caption: "Royal Palace Romance",
        featured: true,
      },
      {
        src: "assets/images/story-2.jpg",
        alt: "Engagement rings nestled among ivory roses",
        caption: "Symbols of Eternal Love",
        featured: false,
      },
      {
        src: "assets/images/story-3.jpg",
        alt: "Couple hands intertwined with golden glow",
        caption: "A Promise for Always",
        featured: false,
      },
      {
        src: "assets/images/story-4.jpg",
        alt: "Candlelit floral reception ambiance",
        caption: "Celebration in Bloom",
        featured: false,
      },
    ],
  },

  // 9. RSVP & WhatsApp Configuration
  rsvp: {
    heading: "WE WOULD LOVE TO SEE YOU THERE!",
    // IMPORTANT: Enter the recipient WhatsApp number in international format WITHOUT '+' or spaces.
    // Example for India (+91 98765 43210): "919876543210"
    // Leave "" while unconfigured; the form will show configuration guidance & copyable RSVP text.
    whatsappNumber: "",
    confirmStatuses: [
      { value: "Joyfully Accepting", label: "Joyfully Accepting" },
      { value: "Regretfully Declining", label: "Regretfully Declining" },
    ],
  },

  // 10. Background Music Configuration
  music: {
    // Place an MP3 file in assets/audio/ (e.g. "assets/audio/royal-melody.mp3") and set src below.
    // Leave "" to keep music disabled until an audio file is provided.
    src: "",
    title: "Royal Engagement Melody",
    volume: 0.45,
    startOnFirstInteraction: true,
  },

  // 11. Closing Section
  closing: {
    eyebrow: "A NEW CHAPTER BEGINS...",
    coupleLine: "SAURABH & ISHA",
    message: "Your presence will make our celebration even more special.",
    signOff: "WITH LOVE AND HAPPINESS",
  },
};
