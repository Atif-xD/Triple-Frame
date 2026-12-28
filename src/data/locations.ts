import type { Faq } from "./services";

export type Location = {
  slug: string;
  name: string;
  /** Parent area id from `areas` in services.ts */
  area: "kuala-lumpur" | "petaling-jaya" | "selangor";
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
    places: [
      "1 Mont Kiara",
      "163 Retail Park",
      "Plaza Mont Kiara",
      "Publika, Solaris Dutamas",
      "Condo function rooms and sky lounges",
    ],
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
    places: [
      "Jalan Telawi",
      "Bangsar Village",
      "Bangsar Shopping Centre",
      "APW Bangsar",
      "Landed homes around Bukit Bandaraya",
    ],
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
      "KLCC is where most of the city’s conferences and gala dinners happen. Triple Frame covers events at the convention centre and the surrounding hotels, plus skyline-view property shoots.",
    places: [
      "Kuala Lumpur Convention Centre",
      "Suria KLCC",
      "KLCC Park",
      "Five-star hotels along Jalan Pinang and Jalan Ampang",
      "Serviced residences with Twin Towers views",
    ],
    services: ["corporate", "real-estate", "concert"],
    faqs: [
      {
        q: "Do you cover conferences at the Kuala Lumpur Convention Centre?",
        a: "Yes. Conferences, exhibitions and seminars are covered for a few hours or the full day, with instant photos for your social team if needed.",
      },
      {
        q: "Do you photograph serviced residences around KLCC?",
        a: "Yes. Units and show suites are shot wide and level, including the skyline view, and delivered within 24 hours.",
      },
    ],
  },
  {
    slug: "photographer-bukit-bintang",
    name: "Bukit Bintang",
    area: "kuala-lumpur",
    intro:
      "Bukit Bintang mixes hotel ballrooms, rooftop bars, malls and live venues. Triple Frame covers corporate dinners, product launches, nightlife and concert shoots here, including late finishes.",
    places: [
      "Pavilion Kuala Lumpur",
      "Lot 10 and Jalan Bukit Bintang",
      "Changkat Bukit Bintang",
      "Jalan Alor",
      "Hotel ballrooms around the Golden Triangle",
    ],
    services: ["corporate", "concert", "food-beverage"],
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
      "Cheras is family territory: birthdays, full-moon parties, family dinners in restaurants and halls, and plenty of sports courts. Triple Frame covers celebrations and tournaments across the area.",
    places: [
      "Sunway Velocity",
      "EkoCheras Mall",
      "Cheras Leisure Mall",
      "Taman Connaught",
      "Badminton and futsal centres",
    ],
    services: ["birthday", "sports", "food-beverage"],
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
      "In Kepong, Triple Frame mostly shoots family celebrations, restaurant dinners and small-business content for shops and eateries, along with outdoor portraits at the lakeside park.",
    places: [
      "Kepong Metropolitan Park",
      "AEON Metro Prima",
      "Desa ParkCity",
      "Restaurants and banquet halls along Jalan Kepong",
    ],
    services: ["birthday", "food-beverage", "real-estate"],
    faqs: [
      {
        q: "Do you shoot outdoor family or couple photos in Kepong?",
        a: "Yes. Kepong Metropolitan Park and Desa ParkCity are both good for relaxed outdoor portraits.",
      },
      {
        q: "Can you cover a family dinner or celebration at a Kepong restaurant?",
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
    places: [
      "Desa Sri Hartamas",
      "Hartamas Shopping Centre",
      "Plaza Damas",
      "Condos along Jalan Sri Hartamas",
    ],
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
    places: [
      "The Vertical",
      "Nexus Bangsar South",
      "The Sphere",
      "Connexion Conference & Event Centre",
      "The Horizon office towers",
    ],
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
    places: [
      "Taman Rimba Kiara",
      "Glo Damansara",
      "Cafés around Jalan Tun Mohd Fuad",
      "Landed homes across TTDI",
    ],
    services: ["birthday", "food-beverage", "real-estate"],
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
    places: [
      "Pavilion Damansara Heights",
      "Plaza Damansara",
      "DC Mall",
      "Bungalows around Bukit Damansara",
    ],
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
    places: [
      "SS2 square and shop lots",
      "SS2 Mall",
      "Restaurants and dessert shops around Jalan SS 2/64",
      "Terrace homes across SS2",
    ],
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
    places: [
      "Damansara Uptown offices",
      "The Starling Mall",
      "Cafés and restaurants around Jalan SS 21",
      "Co-working and event spaces",
    ],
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
      "Bandar Utama has the mall, a major hotel ballroom and office towers in one place. Triple Frame covers conferences, annual dinners and retail launches here.",
    places: [
      "1 Utama Shopping Centre",
      "One World Hotel",
      "First Avenue",
      "Central Park Bandar Utama",
    ],
    services: ["corporate", "birthday", "concert"],
    faqs: [
      {
        q: "Do you cover annual dinners at hotels in Bandar Utama?",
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
    places: [
      "Paradigm Mall",
      "Kelana Jaya Lake Park",
      "MBPJ Stadium",
      "Offices around Kelana Business Centre",
    ],
    services: ["sports", "corporate", "birthday"],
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
    places: [
      "Jaya One",
      "The School at Jaya One",
      "Jaya33",
      "Showrooms and offices along Jalan Kemajuan",
    ],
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
      "Tropicana is golf-course homes, a country club and newer mall-side condos. Triple Frame photographs dinners and functions at the club, property listings and family events here.",
    places: [
      "Tropicana Golf & Country Resort",
      "Tropicana Gardens Mall",
      "Tropicana Avenue",
      "Gated homes around the golf course",
    ],
    services: ["real-estate", "birthday", "corporate"],
    faqs: [
      {
        q: "Do you cover dinners and functions at the Tropicana clubhouse?",
        a: "Yes. Corporate dinners, club events and private functions are covered, with a highlight video available on request.",
      },
      {
        q: "Do you photograph homes in Tropicana for listings?",
        a: "Yes. Landed homes and condos are shot with bright, level interiors and delivered within 24 hours.",
      },
    ],
  },
  {
    slug: "photographer-subang-jaya",
    name: "Subang Jaya",
    area: "selangor",
    intro:
      "Subang Jaya runs on cafés, colleges and family neighbourhoods. Triple Frame shoots café and restaurant content around SS15, birthdays and family events, and corporate functions at the malls and hotels.",
    places: [
      "SS15 cafés and shop lots",
      "Subang Parade",
      "Empire Shopping Gallery",
      "Taylor's University Lakeside Campus",
      "Terrace homes across SS12 to SS19",
    ],
    services: ["food-beverage", "birthday", "corporate", "real-estate"],
    faqs: [
      {
        q: "Can you shoot content for a café in SS15?",
        a: "Yes. Drinks, food and interiors are shot on location, with short vertical clips for Instagram and TikTok.",
      },
      {
        q: "Do you cover birthdays at homes in Subang Jaya?",
        a: "Yes. Home parties, restaurant bookings and hall events are all covered.",
      },
    ],
  },
  {
    slug: "photographer-usj",
    name: "USJ",
    area: "selangor",
    intro:
      "USJ is Subang Jaya's southern half, with the Taipan business centre at its heart. Triple Frame covers shop and restaurant content, family celebrations and company events here.",
    places: [
      "USJ Taipan",
      "Da Men Mall",
      "Main Place Mall",
      "One City, USJ 25",
      "Homes across USJ 1 to USJ 27",
    ],
    services: ["food-beverage", "birthday", "corporate", "real-estate"],
    faqs: [
      {
        q: "Do you shoot for shops and restaurants at USJ Taipan?",
        a: "Yes. Menu photos, storefront and interior shots and short reels are done at your outlet.",
      },
      {
        q: "Can you photograph a house in USJ for sale?",
        a: "Yes. Listings are shot bright and level and delivered colour-corrected within 24 hours.",
      },
    ],
  },
  {
    slug: "photographer-bandar-sunway",
    name: "Bandar Sunway",
    area: "selangor",
    intro:
      "Bandar Sunway packs a mall, a theme park, hotels, a convention centre and a university into one township. Triple Frame covers conferences, concerts, campus events and brand activations here.",
    places: [
      "Sunway Pyramid",
      "Sunway Pyramid Convention Centre",
      "Sunway Lagoon",
      "Sunway Resort hotels",
      "Sunway University",
    ],
    services: ["corporate", "concert", "birthday", "food-beverage"],
    faqs: [
      {
        q: "Do you cover conferences at the convention centre in Sunway?",
        a: "Yes. Conferences, exhibitions and dinners are covered for a few hours or the full day.",
      },
      {
        q: "Can you photograph concerts and festivals in Sunway?",
        a: "Yes. Live shows are covered with stage, crowd and atmosphere shots and fast delivery.",
      },
    ],
  },
  {
    slug: "photographer-shah-alam",
    name: "Shah Alam",
    area: "selangor",
    intro:
      "Shah Alam is the state capital: government offices, universities, convention halls and large family neighbourhoods. Triple Frame covers conferences, convocation-season events, family celebrations and property shoots.",
    places: [
      "IDCC Shah Alam",
      "Shah Alam Lake Gardens",
      "i-City",
      "UiTM Shah Alam",
      "Seksyen 7 and Seksyen 13 commercial centres",
    ],
    services: ["corporate", "birthday", "real-estate", "sports"],
    faqs: [
      {
        q: "Do you cover events at convention centres in Shah Alam?",
        a: "Yes. Seminars, expos and dinners are covered with instant or 24-hour delivery.",
      },
      {
        q: "Can you shoot outdoor photos at the lake gardens?",
        a: "Yes. The lake gardens are good for relaxed family photos in the morning or late afternoon.",
      },
    ],
  },
  {
    slug: "photographer-setia-alam",
    name: "Setia Alam",
    area: "selangor",
    intro:
      "Setia Alam is a newer township built around a big mall and a convention centre. Triple Frame shoots company events, family celebrations and property listings here.",
    places: [
      "Setia City Mall",
      "Setia City Convention Centre",
      "Setia City Park",
      "Landed homes across Setia Alam and Setia Eco Park",
    ],
    services: ["corporate", "real-estate", "birthday", "food-beverage"],
    faqs: [
      {
        q: "Do you cover dinners and events at the convention centre in Setia Alam?",
        a: "Yes. Annual dinners, launches and seminars are covered from arrivals to the last performance.",
      },
      {
        q: "Do you photograph new homes in Setia Alam?",
        a: "Yes. Interiors and exteriors are delivered listing-ready within 24 hours.",
      },
    ],
  },
  {
    slug: "photographer-bukit-jelutong",
    name: "Bukit Jelutong",
    area: "selangor",
    intro:
      "Bukit Jelutong is a leafy residential pocket of Shah Alam with a busy commercial centre. Triple Frame shoots home celebrations, property listings and café content here.",
    places: [
      "Bukit Jelutong commercial centre",
      "Masjid Tengku Ampuan Jemaah",
      "Radia Bukit Jelutong",
      "Bungalows and semi-detached homes",
    ],
    services: ["real-estate", "birthday", "food-beverage", "corporate"],
    faqs: [
      {
        q: "Do you cover kenduri and birthdays at homes in Bukit Jelutong?",
        a: "Yes. Home events are covered with candid photos, family portraits and details of the food and decor.",
      },
      {
        q: "Can you photograph a bungalow in Bukit Jelutong for listing?",
        a: "Yes. Wide interiors, exteriors and detail shots are delivered within 24 hours.",
      },
    ],
  },
  {
    slug: "photographer-glenmarie",
    name: "Glenmarie",
    area: "selangor",
    intro:
      "Glenmarie is where the car showrooms, industrial parks and a golf resort sit side by side. Triple Frame shoots automotive photo and video, corporate events and product content here.",
    places: [
      "Car showrooms along Jalan Kontraktor and Persiaran Kerjaya",
      "Hicom-Glenmarie Industrial Park",
      "Glenmarie golf and hotel",
      "Temasya Glenmarie",
    ],
    services: ["automotive", "corporate", "real-estate", "food-beverage"],
    faqs: [
      {
        q: "Can you shoot cars at a showroom in Glenmarie?",
        a: "Yes. Stock photos, detail shots, handover photos and short reels are done on site.",
      },
      {
        q: "Do you cover factory or office events in Glenmarie?",
        a: "Yes. Launches, open days and staff events are covered with instant or 24-hour delivery.",
      },
    ],
  },
  {
    slug: "photographer-kota-kemuning",
    name: "Kota Kemuning",
    area: "selangor",
    intro:
      "Kota Kemuning is a lakeside township in the south of Shah Alam. Triple Frame shoots family events, restaurant content at the walk and property listings here.",
    places: [
      "Gamuda Walk",
      "Kota Kemuning Lakeside Park",
      "Kota Permai Golf & Country Club",
      "Homes across Kota Kemuning and Kemuning Utama",
    ],
    services: ["birthday", "food-beverage", "real-estate", "sports"],
    faqs: [
      {
        q: "Do you cover golf days in Kota Kemuning?",
        a: "Yes. Corporate golf days and tournaments are covered with action shots, group photos and prize-giving.",
      },
      {
        q: "Can you shoot a restaurant at Gamuda Walk?",
        a: "Yes. Food, drinks and interiors are shot before or during service.",
      },
    ],
  },
  {
    slug: "photographer-klang",
    name: "Klang",
    area: "selangor",
    intro:
      "Klang is the royal town, known for its food, its Little India and the newer Bukit Tinggi township. Triple Frame shoots restaurant content, family celebrations and business events here.",
    places: [
      "Bandar Bukit Tinggi",
      "AEON Bukit Tinggi",
      "Jalan Tengku Kelana (Little India)",
      "Klang Parade",
      "Bak kut teh restaurants around the old town",
    ],
    services: ["food-beverage", "birthday", "corporate", "real-estate"],
    faqs: [
      {
        q: "Can you photograph food for a restaurant in Klang?",
        a: "Yes. Menu and delivery-app photos and short food videos are shot at your restaurant.",
      },
      {
        q: "Do you cover family dinners and birthdays in Bukit Tinggi?",
        a: "Yes. Restaurant private rooms, halls and homes are all covered.",
      },
    ],
  },
  {
    slug: "photographer-port-klang",
    name: "Port Klang",
    area: "selangor",
    intro:
      "Port Klang is the country's main seaport, with seafood restaurants along the water. Triple Frame shoots industrial and corporate content, seafood restaurant menus and events here.",
    places: [
      "Port Klang Cruise Terminal",
      "Pulau Ketam jetty",
      "Seafood restaurants along the waterfront",
      "Logistics and port offices",
    ],
    services: ["corporate", "food-beverage", "real-estate", "automotive"],
    faqs: [
      {
        q: "Do you shoot corporate photos for logistics companies in Port Klang?",
        a: "Yes. Site visits, team photos and company events are covered. Any port access passes need to be arranged by you.",
      },
      {
        q: "Can you photograph a seafood restaurant in Port Klang?",
        a: "Yes. Dishes, the dining area and the waterfront view can all be shot in one visit.",
      },
    ],
  },
  {
    slug: "photographer-puchong",
    name: "Puchong",
    area: "selangor",
    intro:
      "Puchong stretches along the LDP, with Bandar Puteri as its dining and office hub. Triple Frame shoots restaurant content, company events, birthdays and property listings here.",
    places: [
      "Bandar Puteri Puchong",
      "IOI Mall Puchong",
      "SetiaWalk",
      "Hotels and offices in Bandar Puteri",
    ],
    services: ["food-beverage", "corporate", "birthday", "real-estate"],
    faqs: [
      {
        q: "Do you shoot for restaurants in Bandar Puteri Puchong?",
        a: "Yes. Menu photos, interiors and short reels are shot on location.",
      },
      {
        q: "Can you cover an office event in Puchong?",
        a: "Yes. Town halls, launches and celebrations are covered with instant photos if needed.",
      },
    ],
  },
  {
    slug: "photographer-seri-kembangan",
    name: "Seri Kembangan",
    area: "selangor",
    intro:
      "Seri Kembangan and Serdang hold some of the state's biggest exhibition halls and a major university. Triple Frame covers expos, conferences, campus events and sports here.",
    places: [
      "The Mines Shopping Mall",
      "MIECC at The Mines",
      "MAEPS Serdang",
      "Universiti Putra Malaysia",
      "Restaurants around Serdang Raya",
    ],
    services: ["corporate", "sports", "concert", "food-beverage"],
    faqs: [
      {
        q: "Do you cover expos and trade shows in Seri Kembangan?",
        a: "Yes. Booth photos, stage coverage and crowd shots are delivered on the day or within 24 hours.",
      },
      {
        q: "Can you photograph university events at UPM?",
        a: "Yes. Campus events, sports days and performances are covered.",
      },
    ],
  },
  {
    slug: "photographer-cyberjaya",
    name: "Cyberjaya",
    area: "selangor",
    intro:
      "Cyberjaya is a tech and university town, so most shoots are corporate. Triple Frame covers company events, office and headshot sessions, campus events and property listings.",
    places: [
      "Tech company campuses and offices",
      "Multimedia University",
      "Tamarind Square",
      "DPULZE Shopping Centre",
      "Cyberjaya Lake Gardens",
    ],
    services: ["corporate", "real-estate", "food-beverage", "sports"],
    faqs: [
      {
        q: "Do you shoot staff headshots and office photos in Cyberjaya?",
        a: "Yes. Headshots, team photos and workplace shots are done at your office.",
      },
      {
        q: "Can you photograph a condo in Cyberjaya for rent?",
        a: "Yes. Units are shot wide and level and delivered within 24 hours.",
      },
    ],
  },
  {
    slug: "photographer-kajang",
    name: "Kajang",
    area: "selangor",
    intro:
      "Kajang is an old town with a growing ring of new townships. Triple Frame shoots restaurant content, family celebrations, sports events and property listings here.",
    places: [
      "Kajang town centre and its satay restaurants",
      "Stadium Kajang",
      "Plaza Metro Kajang",
      "Townships around Sungai Long and Jade Hills",
    ],
    services: ["food-beverage", "birthday", "sports", "real-estate"],
    faqs: [
      {
        q: "Can you shoot food photos for a satay restaurant in Kajang?",
        a: "Yes. Dishes, grilling action and the dining area can be shot in one session.",
      },
      {
        q: "Do you cover school and club sports days in Kajang?",
        a: "Yes. Sports days and matches are covered with action photos and team shots.",
      },
    ],
  },
  {
    slug: "photographer-bangi",
    name: "Bangi",
    area: "selangor",
    intro:
      "Bandar Baru Bangi is a university town with its own convention centre and a strong café scene. Triple Frame covers seminars, campus events, family celebrations and food content here.",
    places: [
      "Bangi Avenue Convention Centre",
      "Bangi Gateway",
      "Universiti Kebangsaan Malaysia",
      "Evo Mall",
      "Cafés and restaurants around Seksyen 9",
    ],
    services: ["corporate", "birthday", "food-beverage", "real-estate"],
    faqs: [
      {
        q: "Do you cover seminars and dinners at the convention centre in Bangi?",
        a: "Yes. Seminars, award nights and dinners are covered with instant or 24-hour delivery.",
      },
      {
        q: "Can you shoot content for a café in Bangi?",
        a: "Yes. Photos and short vertical clips of your menu and space are shot on location.",
      },
    ],
  },
  {
    slug: "photographer-semenyih",
    name: "Semenyih",
    area: "selangor",
    intro:
      "Semenyih mixes new landed townships with a university campus and the hills at Broga. Triple Frame shoots property listings, family events and outdoor sessions here.",
    places: [
      "Broga Hill",
      "University of Nottingham Malaysia",
      "Setia EcoHill",
      "Eco Majestic",
    ],
    services: ["real-estate", "birthday", "sports", "corporate"],
    faqs: [
      {
        q: "Do you photograph new homes in Semenyih townships?",
        a: "Yes. Show units and completed homes are shot and delivered listing-ready.",
      },
      {
        q: "Can you cover a trail run or outdoor event near Broga?",
        a: "Yes. Runs and outdoor events are covered with action photos and highlight clips.",
      },
    ],
  },
  {
    slug: "photographer-ampang",
    name: "Ampang",
    area: "selangor",
    intro:
      "Ampang sits on the Selangor side of the KL border, with malls, hillside homes and embassies close by. Triple Frame shoots family events, restaurant content and property listings here.",
    places: [
      "Ampang Point",
      "Spectrum Shopping Mall",
      "Pandan Indah",
      "Hillside homes around Bukit Antarabangsa",
    ],
    services: ["birthday", "food-beverage", "real-estate", "corporate"],
    faqs: [
      {
        q: "Do you cover birthdays and family events in Ampang?",
        a: "Yes. Homes, restaurants and halls across Ampang and Pandan Indah are covered.",
      },
      {
        q: "Can you photograph a hillside home in Ampang for listing?",
        a: "Yes. Interiors and the view are shot and delivered within 24 hours.",
      },
    ],
  },
  {
    slug: "photographer-taman-melawati",
    name: "Taman Melawati",
    area: "selangor",
    intro:
      "Taman Melawati sits at the foot of the quartz ridge on the Ampang–Gombak side. Triple Frame shoots family celebrations, café content and home listings here.",
    places: [
      "Melawati Mall",
      "Zoo Negara",
      "Shop lots around Jalan Bandar Melawati",
      "Homes across Taman Melawati and Wangsa Melawati",
    ],
    services: ["birthday", "food-beverage", "real-estate", "sports"],
    faqs: [
      {
        q: "Do you cover birthday parties in Taman Melawati?",
        a: "Yes. Parties at home, at restaurants or in function rooms are covered.",
      },
      {
        q: "Can you shoot a café or bakery in Taman Melawati?",
        a: "Yes. Menu photos, interiors and short reels are shot at your outlet.",
      },
    ],
  },
  {
    slug: "photographer-batu-caves",
    name: "Batu Caves",
    area: "selangor",
    intro:
      "Batu Caves and Selayang lie on the northern edge of the city. Triple Frame covers festivals and community events, family celebrations and small-business content here.",
    places: [
      "Batu Caves temple complex",
      "Selayang Mall",
      "Taman Sri Gombak",
      "Industrial and commercial lots around Batu Caves",
    ],
    services: ["birthday", "corporate", "food-beverage", "real-estate"],
    faqs: [
      {
        q: "Do you cover festivals and community events at Batu Caves?",
        a: "Yes. Public festivals and community events are covered. Photography rules inside temple areas are followed.",
      },
      {
        q: "Can you photograph a shop or restaurant in Selayang?",
        a: "Yes. Storefront, interior and product or food photos are shot on site.",
      },
    ],
  },
  {
    slug: "photographer-rawang",
    name: "Rawang",
    area: "selangor",
    intro:
      "Rawang is a fast-growing town north of the city, surrounded by new townships and forest parks. Triple Frame shoots property listings, family events and business content here.",
    places: [
      "AEON Mall Rawang",
      "Templer Park",
      "Bandar Country Homes",
      "Townships along the Rawang bypass",
    ],
    services: ["real-estate", "birthday", "corporate", "food-beverage"],
    faqs: [
      {
        q: "Do you photograph homes in Rawang townships?",
        a: "Yes. New and sub-sale homes are shot bright and level and delivered within 24 hours.",
      },
      {
        q: "Do you travel to Rawang for a birthday or family event?",
        a: "Yes. Send the date and address on WhatsApp for availability.",
      },
    ],
  },
  {
    slug: "photographer-sungai-buloh",
    name: "Sungai Buloh",
    area: "selangor",
    intro:
      "Sungai Buloh is known for its plant nurseries and the new Kwasa Damansara township. Triple Frame shoots property, small-business content and family events here.",
    places: [
      "Plant nurseries along Jalan Sungai Buloh",
      "Kwasa Damansara",
      "Bukit Rahman Putra",
      "Industrial parks around Sungai Buloh",
    ],
    services: ["real-estate", "corporate", "birthday", "food-beverage"],
    faqs: [
      {
        q: "Can you shoot product and shop photos for a nursery in Sungai Buloh?",
        a: "Yes. Plants, the shop floor and staff at work can be shot in one visit.",
      },
      {
        q: "Do you photograph new developments around Kwasa Damansara?",
        a: "Yes. Show units and completed homes are covered.",
      },
    ],
  },
  {
    slug: "photographer-kota-damansara",
    name: "Kota Damansara",
    area: "selangor",
    intro:
      "Kota Damansara is offices, colleges and one of the busiest dining strips on this side of the Klang Valley. Triple Frame shoots F&B content, company events and property listings here.",
    places: [
      "Sunway Giza",
      "The Strand",
      "Encorp Strand Mall",
      "SEGi University",
      "Kota Damansara Community Forest",
    ],
    services: ["food-beverage", "corporate", "real-estate", "birthday"],
    faqs: [
      {
        q: "Can you shoot a restaurant or bar at The Strand or Sunway Giza?",
        a: "Yes. Food, drinks and ambience photo and video are shot before or during service.",
      },
      {
        q: "Do you cover company events in Kota Damansara?",
        a: "Yes. Launches, seminars and team events are covered with instant or 24-hour delivery.",
      },
    ],
  },
  {
    slug: "photographer-mutiara-damansara",
    name: "Mutiara Damansara",
    area: "selangor",
    intro:
      "Mutiara Damansara is a retail and office hub built around a cluster of big malls. Triple Frame covers store launches, roadshows, corporate events and restaurant content here.",
    places: [
      "The Curve",
      "IKEA Damansara",
      "IPC Shopping Centre",
      "Office towers along Jalan PJU 7",
    ],
    services: ["corporate", "food-beverage", "birthday", "real-estate"],
    faqs: [
      {
        q: "Do you cover roadshows and launches at malls in Mutiara Damansara?",
        a: "Yes. Activations are covered with instant delivery for same-day posting. Mall photography permits need to be arranged by the organiser.",
      },
      {
        q: "Can you shoot a restaurant at The Curve?",
        a: "Yes. Menu, interior and promotional content is shot on location.",
      },
    ],
  },
  {
    slug: "photographer-ara-damansara",
    name: "Ara Damansara",
    area: "selangor",
    intro:
      "Ara Damansara mixes condos and offices near the old Subang airport. Triple Frame shoots property listings, café and restaurant content and office events here.",
    places: [
      "Citta Mall",
      "Oasis Square",
      "Evolve Concept Mall",
      "Condos around the Ara Damansara LRT station",
    ],
    services: ["real-estate", "food-beverage", "corporate", "birthday"],
    faqs: [
      {
        q: "Do you photograph condos in Ara Damansara?",
        a: "Yes. Units for sale or rent are shot wide and level and delivered within 24 hours.",
      },
      {
        q: "Can you cover an office event at Oasis Square?",
        a: "Yes. Town halls, launches and celebrations are covered.",
      },
    ],
  },
  {
    slug: "photographer-damansara-perdana",
    name: "Damansara Perdana",
    area: "selangor",
    intro:
      "Damansara Perdana is a compact hillside area of offices, condos and lifestyle retail. Triple Frame shoots corporate events, F&B content and property listings here.",
    places: [
      "Empire Damansara",
      "PJ Trade Centre",
      "Metropolitan Square",
      "Condos along Jalan PJU 8",
    ],
    services: ["corporate", "food-beverage", "real-estate", "birthday"],
    faqs: [
      {
        q: "Do you cover corporate events at offices in Damansara Perdana?",
        a: "Yes. Seminars, launches and team events are covered at your office or event space.",
      },
      {
        q: "Can you shoot a café at Empire Damansara?",
        a: "Yes. Drinks, food and interiors are shot on location, with reels on request.",
      },
    ],
  },
  {
    slug: "photographer-sepang",
    name: "Sepang",
    area: "selangor",
    intro:
      "Sepang is the airport district and home to the country's main motor racing circuit. Triple Frame covers track days and motorsport, automotive shoots and corporate events here.",
    places: [
      "Sepang International Circuit",
      "Hotels around KLIA",
      "Mitsui Outlet Park KLIA Sepang",
      "Bagan Lalang beach",
    ],
    services: ["automotive", "sports", "corporate", "real-estate"],
    faqs: [
      {
        q: "Do you cover track days at the Sepang circuit?",
        a: "Yes. Track days and club events are covered with action shots, paddock photos and short clips. Circuit access is arranged by the organiser.",
      },
      {
        q: "Can you shoot a corporate retreat near KLIA?",
        a: "Yes. Meetings, team activities and dinners are covered for a half or full day.",
      },
    ],
  },
  {
    slug: "photographer-kuala-selangor",
    name: "Kuala Selangor",
    area: "selangor",
    intro:
      "Kuala Selangor is a river-mouth town known for seafood, fireflies and the hill fort. Triple Frame travels here for restaurant shoots, tourism content and family events.",
    places: [
      "Bukit Melawati",
      "Seafood restaurants at Pasir Penambang",
      "Firefly jetties at Kampung Kuantan",
      "Sky Mirror tour jetties",
    ],
    services: ["food-beverage", "corporate", "birthday", "real-estate"],
    faqs: [
      {
        q: "Do you travel to Kuala Selangor for a shoot?",
        a: "Yes. Send the date and venue on WhatsApp for availability and a rate.",
      },
      {
        q: "Can you shoot promotional content for a seafood restaurant or tour operator?",
        a: "Yes. Photos and short videos are shot on location for menus, websites and social media.",
      },
    ],
  },
  {
    slug: "photographer-sekinchan",
    name: "Sekinchan",
    area: "selangor",
    intro:
      "Sekinchan is paddy-field country in the north of Selangor, busy with visitors on weekends. Triple Frame travels here for tourism content, homestay and restaurant shoots.",
    places: [
      "Paddy fields around Sekinchan",
      "Pantai Redang",
      "Seafood restaurants at the fishing village",
      "Homestays and cafés along the paddy roads",
    ],
    services: ["food-beverage", "real-estate", "corporate", "birthday"],
    faqs: [
      {
        q: "Do you photograph homestays in Sekinchan?",
        a: "Yes. Rooms, exteriors and the surrounding views are shot and delivered listing-ready.",
      },
      {
        q: "When is the best time for photos in the paddy fields?",
        a: "The fields are greenest in the weeks before each harvest. Message on WhatsApp and the timing can be planned around the season.",
      },
    ],
  },
  {
    slug: "photographer-banting",
    name: "Banting",
    area: "selangor",
    intro:
      "Banting is the main town of Kuala Langat, close to the coast at Morib. Triple Frame travels here for family events, restaurant content and business shoots.",
    places: [
      "Banting town centre",
      "Morib beach",
      "Jugra Hill",
      "Tanjung Sepat",
    ],
    services: ["birthday", "food-beverage", "corporate", "real-estate"],
    faqs: [
      {
        q: "Do you travel to Banting for family events?",
        a: "Yes. Birthdays, kenduri and family gatherings are covered. Send the date and address on WhatsApp.",
      },
      {
        q: "Can you shoot content for a business in Banting or Tanjung Sepat?",
        a: "Yes. Product, shop and food photos are shot on site.",
      },
    ],
  },
  {
    slug: "photographer-kuala-kubu-bharu",
    name: "Kuala Kubu Bharu",
    area: "selangor",
    intro:
      "Kuala Kubu Bharu is a small hill-foot town in Hulu Selangor, popular for outdoor sports. Triple Frame travels here for outdoor events, tourism content and family shoots.",
    places: [
      "Kuala Kubu Bharu old town",
      "Sungai Selangor Dam",
      "Paragliding site at Bukit Batu Pahat",
      "White-water rafting on Sungai Selangor",
    ],
    services: ["sports", "corporate", "food-beverage", "birthday"],
    faqs: [
      {
        q: "Do you cover outdoor and adventure events in Kuala Kubu Bharu?",
        a: "Yes. Runs, rafting trips and team-building days are covered with photos and highlight clips.",
      },
      {
        q: "Do you travel this far for a shoot?",
        a: "Yes. Send the date and location on WhatsApp for availability and a rate.",
      },
    ],
  },
];

export const locationPath = (l: Location) => `/${l.slug}/`;
export const locationsIn = (area: string) =>
  locations.filter((l) => l.area === area);
