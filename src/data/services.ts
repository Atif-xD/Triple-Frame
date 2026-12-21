import manifest from "./images.json";

export type Img = { src: string; w: number; h: number };
export type Faq = { q: string; a: string };

export type Service = {
  id: string;
  slug: string;
  /** Short label, e.g. "Corporate Events" */
  name: string;
  /** Search keyword, e.g. "Corporate Event Photographer" */
  keyword: string;
  blurb: string;
  answer: string;
  covered: string[];
  faqs: Faq[];
  /** 1-based index of the cover image inside the service's folder */
  cover: number;
  video?: boolean;
};

const images = manifest as Record<string, Img[]>;

export const services: Service[] = [
  {
    id: "corporate",
    slug: "corporate-event-photographer-kl",
    name: "Corporate Events",
    keyword: "Corporate Event Photographer",
    blurb: "Conferences, launches, dinners and award nights.",
    answer:
      "Triple Frame is a corporate event photographer in Kuala Lumpur and Petaling Jaya covering conferences, seminars, product launches, gala dinners and award nights, with instant or 24-hour photo delivery.",
    covered: [
      "Conferences, seminars and AGMs",
      "Product launches and press events",
      "Gala dinners and award nights",
      "Team building and staff events",
      "Executive portraits at your venue",
    ],
    faqs: [
      {
        q: "How long should corporate event coverage be?",
        a: "Most corporate events need 2 to 4 hours of coverage. Share your schedule on WhatsApp and coverage is planned around your key moments.",
      },
      {
        q: "Can I get event photos while the event is running?",
        a: "Yes. Instant delivery sends unedited photos on the day so your team can post live.",
      },
    ],
    cover: 2,
  },
  {
    id: "wedding",
    slug: "wedding-photographer-kl",
    name: "Weddings",
    keyword: "Wedding Photographer",
    blurb: "Nikah, ROM, tea ceremonies and receptions.",
    answer:
      "Triple Frame is a wedding photographer and videographer in Kuala Lumpur and Petaling Jaya covering akad nikah and solemnisations, ROM, tea ceremonies, receptions and wedding dinners, with edited photos delivered within 24 hours.",
    covered: [
      "Akad nikah, solemnisation and ROM",
      "Tea ceremonies and family portraits",
      "Receptions, sanding and wedding dinners",
      "Couple portraits on the day",
      "Highlight video on request",
    ],
    faqs: [
      {
        q: "Do you cover both the ceremony and the reception?",
        a: "Yes. Coverage can run from the ceremony through to the reception or dinner. Share your itinerary on WhatsApp and the hours are planned around it.",
      },
      {
        q: "Can we get a few wedding photos on the same day?",
        a: "Yes. Instant delivery sends unedited photos on the day, and the edited set follows within 24 hours.",
      },
    ],
    cover: 1,
    video: true,
  },
  {
    id: "birthday",
    slug: "birthday-photographer-kl",
    name: "Birthdays",
    keyword: "Birthday Photographer",
    blurb: "Candid, joyful party photography for all ages.",
    answer:
      "Triple Frame photographs birthday parties and milestone celebrations in Kuala Lumpur and Petaling Jaya, from kids’ parties to 70th birthdays, at homes, restaurants, halls and hotels.",
    covered: [
      "Kids’ parties and milestone birthdays",
      "Cake cutting and speeches",
      "Family and group portraits",
      "Candid guest moments",
      "Venue and decor details",
    ],
    faqs: [
      {
        q: "Do you cover birthdays at home?",
        a: "Yes. Triple Frame shoots at homes, restaurants, halls and hotels anywhere in KL and Petaling Jaya.",
      },
      {
        q: "Can birthday photos be edited?",
        a: "Choose 24-hour delivery for colour-adjusted photos, with retouching on request.",
      },
    ],
    cover: 3,
  },
  {
    id: "real-estate",
    slug: "real-estate-photographer-kl",
    name: "Real Estate",
    keyword: "Real Estate Photographer",
    blurb: "Bright, sharp interiors that make listings stand out.",
    answer:
      "Triple Frame offers real estate photography in Kuala Lumpur and Petaling Jaya for condos, landed homes, offices and retail spaces, with colour-corrected, listing-ready photos.",
    covered: [
      "Condos, landed homes and offices",
      "Wide, level interior shots",
      "Balcony and skyline views",
      "Detail shots of finishes",
      "Colour-corrected, listing-ready files",
    ],
    faqs: [
      {
        q: "What real estate photos work best for listings?",
        a: "Bright, level wide shots of every room plus a view shot. Choose 24-hour delivery for colour-corrected files.",
      },
      {
        q: "Which KL areas do you cover for property shoots?",
        a: "All of Kuala Lumpur and Petaling Jaya, including KLCC, Bangsar, Mont Kiara and Damansara.",
      },
    ],
    cover: 3,
  },
  {
    id: "automotive",
    slug: "automotive-photographer-kl",
    name: "Automotive",
    keyword: "Automotive Photographer",
    blurb: "Photo and video for cars, bikes and dealerships.",
    answer:
      "Triple Frame provides automotive photo and video in Kuala Lumpur and Petaling Jaya for dealerships, owners, car clubs and brands, including short clips for Instagram and TikTok.",
    covered: [
      "Static and location shoots",
      "Rolling and motion shots",
      "Interior and detail photos",
      "Short reels for social media",
      "Dealership stock photography",
    ],
    faqs: [
      { q: "Do you shoot video of cars?", a: "Yes. Triple Frame can supply short vertical clips alongside photos." },
      {
        q: "Where do automotive shoots happen?",
        a: "At your chosen KL or PJ location, such as rooftop car parks or scenic roads.",
      },
    ],
    cover: 4,
    video: true,
  },
  {
    id: "food-beverage",
    slug: "food-and-beverage-photographer-kl",
    name: "Food & Beverage",
    keyword: "F&B Photographer",
    blurb: "Menus, dishes and drinks that make people hungry.",
    answer:
      "Triple Frame shoots food and beverage photo and video in Kuala Lumpur and Petaling Jaya for restaurants, cafés, bars and food brands, including menu and delivery-app photos.",
    covered: [
      "Menu and delivery-app photos",
      "Short food videos and reels",
      "Café and restaurant ambience",
      "Chef and team portraits",
      "Launch and promo content",
    ],
    faqs: [
      {
        q: "Can you shoot menus for delivery apps?",
        a: "Yes. Clean, bright dish photos sized for delivery apps are a common request.",
      },
      {
        q: "Do you shoot inside my restaurant?",
        a: "Yes, on location in KL or PJ with available light and portable lighting.",
      },
    ],
    cover: 2,
    video: true,
  },
  {
    id: "concert",
    slug: "concert-photographer-kl",
    name: "Concerts",
    keyword: "Concert Photographer",
    blurb: "Live energy captured in photo and video.",
    answer:
      "Triple Frame covers concerts and live music in Kuala Lumpur and Petaling Jaya with photo and video for artists, promoters and venues, with fast delivery.",
    covered: [
      "Live performance photography",
      "Crowd and atmosphere shots",
      "Backstage and artist portraits",
      "Highlight videos",
      "Fast delivery for promoters",
    ],
    faqs: [
      {
        q: "Can you deliver concert photos the same night?",
        a: "Yes. Instant delivery supplies unedited photos on the day for fast social posting.",
      },
      {
        q: "Do you work with promoters and bands?",
        a: "Yes, for events of any size across KL and Petaling Jaya.",
      },
    ],
    cover: 1,
    video: true,
  },
  {
    id: "sports",
    slug: "sports-photographer-kl",
    name: "Sports",
    keyword: "Sports Photographer",
    blurb: "Action, tournaments and team moments, captured sharp.",
    answer:
      "Triple Frame is a sports photographer in Kuala Lumpur and Petaling Jaya covering matches, tournaments, school and corporate sports days and athlete portraits, with photo and video and instant or 24-hour delivery.",
    covered: [
      "Matches and tournaments",
      "School and corporate sports days",
      "Team and athlete portraits",
      "Action and highlight video",
      "Fast delivery for social posts",
    ],
    faqs: [
      {
        q: "Can you cover tournaments and league matches?",
        a: "Yes. Triple Frame covers team sports, racket sports and running events across KL and PJ. Share the schedule on WhatsApp.",
      },
      { q: "Do you shoot sports video?", a: "Yes. Highlight clips can be supplied alongside photos." },
    ],
    cover: 1,
    video: true,
  },
].filter((s) => (images[s.id] ?? []).length > 0);

export const imagesFor = (id: string): Img[] => images[id] ?? [];
export const coverFor = (s: Service): Img => imagesFor(s.id)[s.cover - 1] ?? imagesFor(s.id)[0];
export const servicePath = (s: Service) => `/${s.slug}/`;

export type Area = {
  id: string;
  slug: string;
  name: string;
  short: string;
  answer: string;
  districts: string[];
  faqs: Faq[];
};

export const areas: Area[] = [
  {
    id: "kuala-lumpur",
    slug: "photographer-kuala-lumpur",
    name: "Kuala Lumpur",
    short: "KL",
    answer:
      "Triple Frame is a photographer and videographer in Kuala Lumpur covering corporate events, weddings, birthdays, real estate, automotive, F&B, concerts and sports, with instant or 24-hour delivery.",
    districts: ["KLCC", "Bukit Bintang", "Bangsar", "Mont Kiara", "Cheras", "Kepong", "Sri Hartamas", "Bangsar South", "TTDI", "Damansara Heights"],
    faqs: [
      {
        q: "Which parts of Kuala Lumpur do you cover?",
        a: "All of Kuala Lumpur, including KLCC, Bukit Bintang, Bangsar, Mont Kiara, Cheras, Kepong, Sri Hartamas, Bangsar South, TTDI and Damansara Heights.",
      },
      {
        q: "Do you travel outside KL?",
        a: "Triple Frame focuses on Kuala Lumpur and Petaling Jaya. Message on WhatsApp for other locations.",
      },
    ],
  },
  {
    id: "petaling-jaya",
    slug: "photographer-petaling-jaya",
    name: "Petaling Jaya",
    short: "PJ",
    answer:
      "Triple Frame is a photographer and videographer in Petaling Jaya covering corporate events, weddings, birthdays, real estate, automotive, F&B, concerts and sports, with instant or 24-hour delivery.",
    districts: ["SS2", "Damansara Utama", "Bandar Utama", "Kelana Jaya", "Section 13", "Tropicana"],
    faqs: [
      {
        q: "Which parts of Petaling Jaya do you cover?",
        a: "All of Petaling Jaya, including SS2, Damansara Utama, Bandar Utama, Kelana Jaya, Section 13 and Tropicana.",
      },
      {
        q: "Can you cover both KL and PJ in one booking?",
        a: "Yes. Message on WhatsApp with your locations and times.",
      },
    ],
  },
];
export const areaPath = (a: Area) => `/${a.slug}/`;

export type Package = {
  id: string;
  name: string;
  hours: string;
  /** e.g. "RM 600". Leave null to show "Rates on WhatsApp". */
  price: string | null;
  bestFor: string;
  includes: string[];
};

export const packages: Package[] = [
  {
    id: "essential",
    name: "Essential",
    hours: "Up to 2 hours",
    price: null,
    bestFor: "Birthdays, ROM, small launches, a single property or menu shoot.",
    includes: [
      "One photographer, one location",
      "Instant unedited photos on the day",
      "Or colour-adjusted photos in 24 hours",
      "Digital delivery of all selected photos",
    ],
  },
  {
    id: "event",
    name: "Event",
    hours: "Up to 4 hours",
    price: null,
    bestFor: "Conferences, gala dinners, receptions, concerts and match days.",
    includes: [
      "Coverage planned around your run sheet",
      "Instant unedited photos on the day",
      "Colour-adjusted photos in 24 hours",
      "Retouching on request",
    ],
  },
  {
    id: "full-day",
    name: "Full Day",
    hours: "Up to 8 hours",
    price: null,
    bestFor: "Full-day conferences, weddings, tournaments and multi-venue shoots.",
    includes: [
      "Coverage across KL and PJ venues",
      "Instant unedited photos on the day",
      "Colour-adjusted photos in 24 hours",
      "Retouching on request",
    ],
  },
];

export const addOns = [
  { name: "Video", detail: "Highlight video or short vertical clips for Instagram and TikTok, shot alongside your photos." },
  { name: "Retouching", detail: "Photoshop and retouching work on the photos you choose, on request." },
  { name: "Extra hours", detail: "Extend any package by the hour when your event runs long." },
];

export const generalFaqs: Faq[] = [
  {
    q: "How fast will I get my photos?",
    a: "Two options: instant delivery of unedited photos on the day, or 24-hour delivery of colour-adjusted photos, with retouching and Photoshop work on request.",
  },
  { q: "Which areas does Triple Frame cover?", a: "All of Kuala Lumpur and Petaling Jaya." },
  {
    q: "How do I book Triple Frame?",
    a: "Tap any WhatsApp button or message +60 18-210 7425 with your date, location and event type.",
  },
  {
    q: "How much does a photographer in KL cost?",
    a: "It depends on the hours of coverage and whether you need video. Send your date and venue on WhatsApp for a rate for the Essential, Event or Full Day package.",
  },
  { q: "Do you shoot video as well as photos?", a: "Yes. Highlight videos and short vertical clips can be added to any package." },
  { q: "Where can I see more work?", a: "On Instagram at @tripleframe.my." },
];
