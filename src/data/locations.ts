import type { Faq } from "./services";

export type Location = {
  slug: string;
  name: string;
  /** Parent area id from `areas` in services.ts */
  area: "kuala-lumpur" | "petaling-jaya";
  /** One or two sentences that are specific to this neighbourhood. */
  intro: string;
  /** Well-known venues and landmarks in or right beside the neighbourhood. */
  places: string[];
  /** Service ids most often needed here, in display order. */
  services: string[];
  faqs: Faq[];
};

export const locations: Location[] = [
  {
    slug: "photographer-mont-kiara",
    name: "Mont Kiara",
    area: "kuala-lumpur",
    intro:
      "Mont Kiara photography usually means condo and serviced-residence listings, family birthdays in function rooms, and brand or café content around the malls. Triple Frame covers all of it, with photos on the day or edited within 24 hours.",
    places: ["1 Mont Kiara", "163 Retail Park", "Plaza Mont Kiara", "Publika, Solaris Dutamas", "Condo function rooms and sky lounges"],
    services: ["real-estate", "birthday", "food-beverage", "corporate"],
    faqs: [
      {
        q: "Do you shoot inside Mont Kiara condos?",
        a: "Yes. Triple Frame photographs units for sale or rent, and covers birthdays and private events in condo function rooms. Check with your management office if a visitor or photography pass is needed.",
      },
      {
        q: "Can you photograph a café or restaurant in Mont Kiara?",
        a: "Yes. Menu, interior and social media content can be shot on location at your outlet in Mont Kiara or Solaris Dutamas.",
      },
    ],
  },
  {
    slug: "photographer-bangsar",
    name: "Bangsar",
    area: "kuala-lumpur",
    intro:
      "Bangsar is cafés, restaurants, boutiques and event spaces packed into a few streets. Triple Frame shoots F&B content, private parties, brand launches and landed-home listings across the neighbourhood.",
    places: ["Jalan Telawi", "Bangsar Village", "Bangsar Shopping Centre", "APW Bangsar", "Landed homes around Bukit Bandaraya"],
    services: ["food-beverage", "birthday", "corporate", "real-estate"],
    faqs: [
      {
        q: "Do you cover launch events and pop-ups in Bangsar?",
        a: "Yes. Store openings, pop-ups and brand launches are covered with instant photo delivery so your team can post during the event.",
      },
      {
        q: "Can you shoot a private dinner or birthday at a Bangsar restaurant?",
        a: "Yes. Send the restaurant name, date and time on WhatsApp and coverage is planned around the booking.",
      },
    ],
  },
  {
    slug: "photographer-klcc",
    name: "KLCC",
    area: "kuala-lumpur",
    intro:
      "KLCC is where most of the city’s conferences, gala dinners and hotel weddings happen. Triple Frame covers events at the convention centre and the surrounding hotels, plus skyline-view property and couple shoots.",
    places: ["Kuala Lumpur Convention Centre", "Suria KLCC", "KLCC Park", "Five-star hotels along Jalan Pinang and Jalan Ampang", "Serviced residences with Twin Towers views"],
    services: ["corporate", "wedding", "real-estate", "concert"],
    faqs: [
      {
        q: "Do you cover conferences at the Kuala Lumpur Convention Centre?",
        a: "Yes. Conferences, exhibitions and seminars are covered for a few hours or the full day, with instant photos for your social team if needed.",
      },
      {
        q: "Can you shoot couple portraits with the Twin Towers in the background?",
        a: "Yes. Portraits around KLCC are usually shot early morning or near sunset for softer light and fewer crowds.",
      },
    ],
  },
  {
    slug: "photographer-bukit-bintang",
    name: "Bukit Bintang",
    area: "kuala-lumpur",
    intro:
      "Bukit Bintang mixes hotel ballrooms, rooftop bars, malls and live venues. Triple Frame covers corporate dinners, product launches, nightlife and concert shoots here, including late finishes.",
    places: ["Pavilion Kuala Lumpur", "Lot 10 and Jalan Bukit Bintang", "Changkat Bukit Bintang", "Jalan Alor", "Hotel ballrooms around the Golden Triangle"],
    services: ["corporate", "concert", "food-beverage", "wedding"],
    faqs: [
      {
        q: "Do you cover evening and late-night events in Bukit Bintang?",
        a: "Yes. Dinners, launches, gigs and bar events are covered at night, with photos delivered on the day or edited within 24 hours.",
      },
      {
        q: "Can you shoot content for a bar or restaurant in Bukit Bintang?",
        a: "Yes. Food, drinks and ambience photo and video can be shot before or during service.",
      },
    ],
  },
  {
    slug: "photographer-cheras",
    name: "Cheras",
    area: "kuala-lumpur",
    intro:
      "Cheras is family territory: birthdays, full-moon parties, wedding dinners in restaurants and halls, and plenty of sports courts. Triple Frame covers celebrations and tournaments across the area.",
    places: ["Sunway Velocity", "EkoCheras Mall", "Cheras Leisure Mall", "Taman Connaught", "Badminton and futsal centres"],
    services: ["birthday", "wedding", "sports", "food-beverage"],
    faqs: [
      {
        q: "Do you cover birthdays and family dinners in Cheras restaurants?",
        a: "Yes. Restaurant private rooms, halls and homes are all fine. Share the venue and time on WhatsApp.",
      },
      {
        q: "Can you photograph badminton or futsal tournaments in Cheras?",
        a: "Yes. Indoor tournaments are covered with action shots, team photos and fast delivery for social posts.",
      },
    ],
  },
  {
    slug: "photographer-kepong",
    name: "Kepong",
    area: "kuala-lumpur",
    intro:
      "In Kepong, Triple Frame mostly shoots family celebrations, wedding dinners and small-business content for shops and eateries, along with outdoor portraits at the lakeside park.",
    places: ["Kepong Metropolitan Park", "AEON Metro Prima", "Desa ParkCity", "Restaurants and banquet halls along Jalan Kepong"],
    services: ["birthday", "wedding", "food-beverage", "real-estate"],
    faqs: [
      {
        q: "Do you shoot outdoor family or couple photos in Kepong?",
        a: "Yes. Kepong Metropolitan Park and Desa ParkCity are both good for relaxed outdoor portraits.",
      },
      {
        q: "Can you cover a wedding dinner at a Kepong restaurant?",
        a: "Yes. Coverage can run from guest arrival to the final toast, with edited photos in 24 hours.",
      },
    ],
  },
  {
    slug: "photographer-sri-hartamas",
    name: "Sri Hartamas",
    area: "kuala-lumpur",
    intro:
      "Sri Hartamas is restaurants, bars and condos side by side. Triple Frame shoots F&B menus and reels, private parties and property listings around Desa Sri Hartamas.",
    places: ["Desa Sri Hartamas", "Hartamas Shopping Centre", "Plaza Damas", "Condos along Jalan Sri Hartamas"],
    services: ["food-beverage", "birthday", "real-estate", "automotive"],
    faqs: [
      {
        q: "Can you shoot a new menu for a restaurant in Sri Hartamas?",
        a: "Yes. Dishes, drinks and interiors are shot on location, with short vertical clips available for social media.",
      },
      {
        q: "Do you photograph condos in Sri Hartamas for rent or sale?",
        a: "Yes. Listings are shot wide and level, and colour-corrected files arrive within 24 hours.",
      },
    ],
  },
  {
    slug: "photographer-bangsar-south",
    name: "Bangsar South",
    area: "kuala-lumpur",
    intro:
      "Bangsar South is an office district, so most shoots here are corporate: town halls, seminars, team events and executive portraits, plus content for the restaurants below the towers.",
    places: ["The Vertical", "Nexus Bangsar South", "The Sphere", "Connexion Conference & Event Centre", "The Horizon office towers"],
    services: ["corporate", "food-beverage", "real-estate", "birthday"],
    faqs: [
      {
        q: "Do you shoot corporate events and headshots in Bangsar South offices?",
        a: "Yes. Town halls, training days and executive portraits are shot at your office or event space.",
      },
      {
        q: "How fast can we get photos for an internal announcement?",
        a: "Instant delivery sends unedited photos on the day. Colour-adjusted photos follow within 24 hours.",
      },
    ],
  },
  {
    slug: "photographer-ttdi",
    name: "TTDI",
    area: "kuala-lumpur",
    intro:
      "Taman Tun Dr Ismail is a neighbourhood of landed homes, cafés and one big park. Triple Frame shoots family celebrations at home, café content and property listings in TTDI.",
    places: ["Taman Rimba Kiara", "Glo Damansara", "Cafés around Jalan Tun Mohd Fuad", "Landed homes across TTDI"],
    services: ["birthday", "food-beverage", "real-estate", "wedding"],
    faqs: [
      {
        q: "Do you cover birthdays and kenduri at homes in TTDI?",
        a: "Yes. Home celebrations are covered with candid photos, family portraits and details of the food and decor.",
      },
      {
        q: "Can you shoot outdoor portraits in TTDI?",
        a: "Yes. The park at Taman Rimba Kiara works well in the morning or late afternoon.",
      },
    ],
  },
  {
    slug: "photographer-damansara-heights",
    name: "Damansara Heights",
    area: "kuala-lumpur",
    intro:
      "Damansara Heights is bungalows, offices and a growing dining scene. Triple Frame photographs high-end homes, private events and corporate functions around Bukit Damansara.",
    places: ["Pavilion Damansara Heights", "Plaza Damansara", "DC Mall", "Bungalows around Bukit Damansara"],
    services: ["real-estate", "corporate", "birthday", "food-beverage"],
    faqs: [
      {
        q: "Do you photograph bungalows and luxury homes in Damansara Heights?",
        a: "Yes. Interiors, exteriors and detail shots are delivered colour-corrected and listing-ready within 24 hours.",
      },
      {
        q: "Can you cover a private event at a home in Damansara Heights?",
        a: "Yes. Private dinners, birthdays and celebrations at home are covered discreetly.",
      },
    ],
  },
  {
    slug: "photographer-ss2",
    name: "SS2",
    area: "petaling-jaya",
    intro:
      "SS2 is one of Petaling Jaya’s busiest food and shop-lot squares. Triple Frame shoots menus and reels for eateries, plus family birthdays and small-business content here.",
    places: ["SS2 square and shop lots", "SS2 Mall", "Restaurants and dessert shops around Jalan SS 2/64", "Terrace homes across SS2"],
    services: ["food-beverage", "birthday", "real-estate", "corporate"],
    faqs: [
      {
        q: "Can you shoot food photos for a shop in SS2?",
        a: "Yes. Menu photos, delivery-app photos and short food videos are shot at your outlet.",
      },
      {
        q: "Do you cover birthday parties at SS2 restaurants and homes?",
        a: "Yes. Send the date and address on WhatsApp to check availability.",
      },
    ],
  },
  {
    slug: "photographer-damansara-utama",
    name: "Damansara Utama",
    area: "petaling-jaya",
    intro:
      "Damansara Utama, or Uptown, is offices above and cafés below. Triple Frame covers company events and headshots, café and restaurant content, and launches at the mall.",
    places: ["Damansara Uptown offices", "The Starling Mall", "Cafés and restaurants around Jalan SS 21", "Co-working and event spaces"],
    services: ["corporate", "food-beverage", "birthday", "real-estate"],
    faqs: [
      {
        q: "Do you cover company events in Damansara Uptown?",
        a: "Yes. Seminars, team events and office celebrations are covered, with instant photos if your team wants to post the same day.",
      },
      {
        q: "Can you shoot content for a café in Damansara Utama?",
        a: "Yes. Photos and short vertical clips of your drinks, food and space are shot on location.",
      },
    ],
  },
  {
    slug: "photographer-bandar-utama",
    name: "Bandar Utama",
    area: "petaling-jaya",
    intro:
      "Bandar Utama has the mall, a major hotel ballroom and office towers in one place. Triple Frame covers conferences, annual dinners, weddings and retail launches here.",
    places: ["1 Utama Shopping Centre", "One World Hotel", "First Avenue", "Central Park Bandar Utama"],
    services: ["corporate", "wedding", "birthday", "concert"],
    faqs: [
      {
        q: "Do you cover annual dinners and weddings at hotels in Bandar Utama?",
        a: "Yes. Ballroom events are covered from arrivals to the last performance, with edited photos in 24 hours.",
      },
      {
        q: "Can you photograph a store launch at the mall?",
        a: "Yes. Launches and roadshows are covered with instant delivery for same-day posting.",
      },
    ],
  },
  {
    slug: "photographer-kelana-jaya",
    name: "Kelana Jaya",
    area: "petaling-jaya",
    intro:
      "Kelana Jaya combines a mall, a lakeside park and a stadium. Triple Frame shoots sports days and matches, family events and corporate functions around the area.",
    places: ["Paradigm Mall", "Kelana Jaya Lake Park", "MBPJ Stadium", "Offices around Kelana Business Centre"],
    services: ["sports", "corporate", "birthday", "wedding"],
    faqs: [
      {
        q: "Do you cover matches and sports days in Kelana Jaya?",
        a: "Yes. Football, athletics and school or corporate sports days are covered with action photos and highlight clips.",
      },
      {
        q: "Can you shoot family photos at the lake park?",
        a: "Yes. Kelana Jaya Lake Park is good for relaxed outdoor family and couple photos.",
      },
    ],
  },
  {
    slug: "photographer-section-13-pj",
    name: "Section 13",
    area: "petaling-jaya",
    intro:
      "Section 13 is Petaling Jaya’s creative and commercial pocket. Triple Frame covers brand events, performances and company functions here, along with showroom and car shoots.",
    places: ["Jaya One", "The School at Jaya One", "Jaya33", "Showrooms and offices along Jalan Kemajuan"],
    services: ["corporate", "concert", "automotive", "food-beverage"],
    faqs: [
      {
        q: "Do you cover brand events and bazaars at Jaya One?",
        a: "Yes. Bazaars, launches and community events are covered with instant or 24-hour delivery.",
      },
      {
        q: "Can you shoot cars at a showroom in Section 13?",
        a: "Yes. Showroom stock photos, detail shots and short reels can be done on site.",
      },
    ],
  },
  {
    slug: "photographer-tropicana",
    name: "Tropicana",
    area: "petaling-jaya",
    intro:
      "Tropicana is golf-course homes, a country club and newer mall-side condos. Triple Frame photographs weddings and dinners at the club, property listings and family events here.",
    places: ["Tropicana Golf & Country Resort", "Tropicana Gardens Mall", "Tropicana Avenue", "Gated homes around the golf course"],
    services: ["wedding", "real-estate", "birthday", "corporate"],
    faqs: [
      {
        q: "Do you cover weddings and dinners at the Tropicana clubhouse?",
        a: "Yes. Ceremonies, receptions and corporate dinners are covered, with a highlight video available on request.",
      },
      {
        q: "Do you photograph homes in Tropicana for listings?",
        a: "Yes. Landed homes and condos are shot with bright, level interiors and delivered within 24 hours.",
      },
    ],
  },
];

export const locationPath = (l: Location) => `/${l.slug}/`;
export const locationsIn = (area: string) => locations.filter((l) => l.area === area);
