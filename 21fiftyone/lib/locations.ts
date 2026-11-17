/* ─────────────────────────────────────────────────────────────
   LOCATION DATA — one entry per city landing page.
   Edit copy here; pages under /locations/[city] render from it.
───────────────────────────────────────────────────────────── */

export type Spot = { name: string; tag: string; note: string };
export type Faq = { q: string; a: string };

export type Location = {
  slug: string;
  name: string;          // display name
  altName?: string;      // alternate / official name
  malayalam: string;     // name in Malayalam script
  district: string;
  tagline: string;       // short italic accent line
  coords: { lat: number; lng: number };
  heroVideo: string;
  heroPoster: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  statement: string;     // large statement in the intro section
  highlights: { k: string; v: string }[];
  industries: string[];
  spots: Spot[];
  faqs: Faq[];
};

export const SITE_URL = "https://21fiftyone.com";
export const PHONE = "+91 8281610051";
export const PHONE_HREF = "tel:+918281610051";
export const EMAIL = "hello@21fiftyone.com";

export const SERVICES = [
  { title: "Commercial Production", slug: "commercial-production", desc: "TV commercials, digital ads and product films built around one sharp idea and shot to broadcast standard.", video: "/videos/banner/s-1.mp4", poster: "/videos/posters/s-1.webp" },
  { title: "Corporate Films", slug: "corporate-films", desc: "Brand stories, company profiles, CSR and investor films that make complex businesses feel human.", video: "/videos/banner/s-3.mp4", poster: "/videos/posters/s-3.webp" },
  { title: "Visual Production", slug: "visual-production", desc: "Reels, social-first content, music videos and photography designed for the scroll and the big screen.", video: "/videos/banner/s-4.mp4", poster: "/videos/posters/s-4.webp" },
  { title: "AI Production", slug: "ai-production", desc: "AI-assisted visuals, virtual sets and generative campaigns — human direction, machine precision.", video: "/videos/banner/s-5.mp4", poster: "/videos/posters/s-5.webp" },
  { title: "Movie Production", slug: "movie-production", desc: "Feature, short-film and OTT production support, from pre-production to the final grade.", video: "/videos/banner/s-2.mp4", poster: "/videos/posters/s-2.webp" },
  { title: "Entertainment Events", slug: "entertainment-events", desc: "Multi-camera event coverage, live streams, launches and after-movies with same-week delivery.", video: "/videos/banner/s-6.mp4", poster: "/videos/posters/s-6.webp" },
];

export const PROCESS = [
  { t: "Discover", d: "A call or visit to understand your brand, audience and the single thing the film must do." },
  { t: "Script & Plan", d: "Concept, script, storyboard, locations, permits and crew — locked before a camera rolls." },
  { t: "Shoot", d: "Cinema cameras, lighting, drones and an on-ground crew wherever the story is." },
  { t: "Post & Deliver", d: "Edit, grade, sound and motion graphics, delivered in every format your channels need." },
];

export const LOCATIONS: Location[] = [
  {
    slug: "palakkad",
    name: "Palakkad",
    malayalam: "പാലക്കാട്",
    district: "Palakkad District",
    tagline: "Gateway of Kerala.",
    coords: { lat: 10.7867, lng: 76.6548 },
    heroVideo: "/videos/hero-1.mp4",
    heroPoster: "/videos/posters/hero-1.webp",
    metaTitle: "Video Production Company in Palakkad, Kerala | 21Fiftyone",
    metaDescription:
      "21Fiftyone is a video production company serving Palakkad — ad films, corporate videos, reels, AI production and event coverage across Palakkad district. Get a quote today.",
    intro:
      "From the paddy fields of the rice bowl of Kerala to the factories of Kanjikode, Palakkad has stories that deserve a cinematic lens. 21Fiftyone brings a full production crew to Palakkad for brands, institutions and creators who want films that travel far beyond the Gap.",
    statement: "Green horizons, heritage streets and industry — framed with intent.",
    highlights: [
      { k: "Crew", v: "On-ground Palakkad shoots" },
      { k: "Formats", v: "Ads · Corporate · Reels" },
      { k: "Delivery", v: "Broadcast & social ready" },
    ],
    industries: ["Agri & food brands", "Kanjikode manufacturing", "Textiles & retail", "Education", "Healthcare", "Temples & festivals"],
    spots: [
      { name: "Palakkad Fort", tag: "Heritage", note: "Laterite walls and moats for period and brand stories." },
      { name: "Malampuzha Dam", tag: "Landscape", note: "Wide reservoir vistas, gardens and golden-hour drone work." },
      { name: "Kalpathy Agraharam", tag: "Culture", note: "Heritage street textures, especially during the Ratholsavam." },
      { name: "Nelliyampathy", tag: "Hills", note: "Mist, tea and winding ghat roads for automotive and travel films." },
      { name: "Paddy belts", tag: "Rural", note: "Endless green fields that define the district's identity." },
    ],
    faqs: [
      { q: "Do you shoot on location in Palakkad?", a: "Yes. Our crew travels to Palakkad for commercials, corporate films, reels and events, and handles recce, permits and logistics locally." },
      { q: "What does a corporate video in Palakkad cost?", a: "It depends on shoot days, crew size and post-production. Share your brief and we'll send a clear, itemised quote within a working day." },
      { q: "Can you cover festivals like Kalpathy Ratholsavam or Nenmara Vela?", a: "Yes — we plan multi-camera and drone coverage around crowd movement and festival timings, subject to the required permissions." },
      { q: "How quickly can we get our film?", a: "Social reels can be turned around within days. Larger commercials and corporate films typically take two to four weeks end to end." },
    ],
  },
  {
    slug: "thrissur",
    name: "Thrissur",
    altName: "Trichur",
    malayalam: "തൃശ്ശൂർ",
    district: "Thrissur District",
    tagline: "The cultural capital.",
    coords: { lat: 10.5276, lng: 76.2144 },
    heroVideo: "/videos/hero-3.mp4",
    heroPoster: "/videos/posters/hero-3.webp",
    metaTitle: "Video Production Company in Thrissur, Kerala | 21Fiftyone",
    metaDescription:
      "Looking for a video production house in Thrissur? 21Fiftyone creates ad films, jewellery & brand videos, corporate films, reels and event coverage in Thrissur. Contact us now.",
    intro:
      "Thrissur is Kerala's cultural capital — home of the Pooram, the jewellery trade and some of the state's biggest financial brands. 21Fiftyone produces films in Thrissur that carry that same sense of spectacle, craft and trust.",
    statement: "Spectacle, gold and tradition — told with a modern eye.",
    highlights: [
      { k: "Crew", v: "Thrissur & Kozhikode teams" },
      { k: "Speciality", v: "Jewellery & finance films" },
      { k: "Delivery", v: "Broadcast & social ready" },
    ],
    industries: ["Jewellery & gold", "Banking & finance", "Retail & textiles", "Healthcare", "Education", "Festivals & events"],
    spots: [
      { name: "Vadakkunnathan Temple", tag: "Heritage", note: "The heart of Swaraj Round and the Pooram grounds." },
      { name: "Thekkinkadu Maidanam", tag: "Events", note: "Open grounds built for crowds, colour and scale." },
      { name: "Athirappilly Falls", tag: "Landscape", note: "Kerala's most cinematic waterfall for hero shots." },
      { name: "Swaraj Round", tag: "Urban", note: "Busy city loop for street, retail and lifestyle stories." },
      { name: "Guruvayur", tag: "Culture", note: "Temple-town atmosphere for devotional and wedding films." },
    ],
    faqs: [
      { q: "Do you make jewellery ad films in Thrissur?", a: "Yes. We light and shoot jewellery for TV and digital — macro product work, model shoots and festive campaign films." },
      { q: "Can you cover Thrissur Pooram for a brand?", a: "We plan brand content around the Pooram with multi-camera crews and drones, subject to the permissions in force that year." },
      { q: "Do you have a team near Thrissur?", a: "Our teams work out of Thrissur and Kozhikode, so Thrissur shoots are quick to schedule." },
      { q: "What kinds of videos do you produce?", a: "Commercials, corporate films, reels, music videos, AI-assisted production and event coverage — from script to final delivery." },
    ],
  },
  {
    slug: "calicut",
    name: "Calicut",
    altName: "Kozhikode",
    malayalam: "കോഴിക്കോട്",
    district: "Kozhikode District",
    tagline: "Where our studio lives.",
    coords: { lat: 11.2588, lng: 75.7804 },
    heroVideo: "/videos/hero-2.mp4",
    heroPoster: "/videos/posters/hero-2.webp",
    metaTitle: "Video Production Company in Calicut (Kozhikode) | 21Fiftyone",
    metaDescription:
      "21Fiftyone is a Calicut-based video production company at HiLITE Business Park, Kozhikode — ad films, corporate videos, reels, AI production and events. Visit or call us.",
    intro:
      "Calicut is home. Our studio sits at HiLITE Business Park, Kozhikode, and this is where most of our films begin. From the beach to SM Street to the city's growing startup scene, we know where Calicut looks its best — and how to make your brand belong in it.",
    statement: "Our home ground — the City of Literature, on camera.",
    highlights: [
      { k: "Studio", v: "HiLITE Business Park" },
      { k: "Turnaround", v: "Same-city, fast scheduling" },
      { k: "Delivery", v: "Broadcast & social ready" },
    ],
    industries: ["Retail & malls", "Food & hospitality", "Real estate", "Healthcare", "Startups & IT", "Education"],
    spots: [
      { name: "Kozhikode Beach", tag: "Coast", note: "Sunsets, the old pier and a seafront made for lifestyle films." },
      { name: "SM Street", tag: "Urban", note: "Mittai Theruvu — colour, crowds and the city's oldest market." },
      { name: "Beypore", tag: "Heritage", note: "The uru boat-building yards and the long breakwater." },
      { name: "Kappad Beach", tag: "Coast", note: "Quieter shoreline and rocky edges for calm, wide frames." },
      { name: "Mananchira", tag: "Urban", note: "The city's central square and heritage buildings." },
    ],
    faqs: [
      { q: "Where is your studio in Calicut?", a: "Mind Premium Private Limited, 7th Floor, Tower 2, Regus, HiLITE Business Park, Pantheeramkavu, Kozhikode – 673 014." },
      { q: "Can we visit before booking a shoot?", a: "Yes — call us to set up a meeting at our Kozhikode studio to discuss your brief, references and budget." },
      { q: "Do you produce reels for Calicut restaurants and retail brands?", a: "Yes. We produce monthly reel packages, launch films and festive campaigns for food, retail and hospitality brands." },
      { q: "How fast can you deliver in Calicut?", a: "Being local, we can often shoot within days. Reels usually go out within the week; larger films take two to four weeks." },
    ],
  },
  {
    slug: "ernakulam",
    name: "Ernakulam",
    altName: "Kochi",
    malayalam: "എറണാകുളം",
    district: "Ernakulam District",
    tagline: "Kerala's commercial capital.",
    coords: { lat: 9.9816, lng: 76.2999 },
    heroVideo: "/videos/video-2.mp4",
    heroPoster: "/videos/posters/video-2.webp",
    metaTitle: "Video Production Company in Ernakulam, Kochi | 21Fiftyone",
    metaDescription:
      "Video production in Ernakulam & Kochi by 21Fiftyone — TV commercials, corporate films for Infopark & enterprise brands, reels, AI production and events. Request a quote.",
    intro:
      "Ernakulam and Kochi set the pace for business in Kerala — the port, Infopark, the malls and the heart of the Malayalam film industry. 21Fiftyone produces work in Kochi that holds its own in the state's most competitive media market.",
    statement: "Fast city, big brands — films that keep up.",
    highlights: [
      { k: "Crew", v: "Kochi-wide location shoots" },
      { k: "Speciality", v: "Corporate & commercial" },
      { k: "Delivery", v: "Broadcast & social ready" },
    ],
    industries: ["IT & Infopark firms", "Real estate", "Retail & malls", "Hospitality", "Logistics & port", "Film & OTT"],
    spots: [
      { name: "Fort Kochi", tag: "Heritage", note: "Chinese fishing nets, colonial streets and art-lined walls." },
      { name: "Marine Drive", tag: "Urban", note: "Waterfront walkway and skyline for lifestyle and real-estate films." },
      { name: "Mattancherry", tag: "Culture", note: "Spice warehouses and Jew Town lanes full of texture." },
      { name: "Infopark", tag: "Corporate", note: "Modern campuses for tech, corporate and hiring films." },
      { name: "Cherai Beach", tag: "Coast", note: "Backwater on one side, sea on the other." },
    ],
    faqs: [
      { q: "Do you shoot corporate videos at Infopark and SmartCity?", a: "Yes — company profiles, hiring films, leadership interviews and event coverage at offices across Kochi." },
      { q: "Can you produce a TV commercial in Kochi?", a: "Yes. We handle concept, casting, locations, shoot, post and delivery for broadcast and digital." },
      { q: "Do you handle shooting permissions in Kochi?", a: "We guide and help arrange the permissions required for public and heritage locations as part of pre-production." },
      { q: "How do we get a quote?", a: "Send your brief through the contact page or call us. You'll get an itemised quote, usually within one working day." },
    ],
  },
  {
    slug: "trivandrum",
    name: "Trivandrum",
    altName: "Thiruvananthapuram",
    malayalam: "തിരുവനന്തപുരം",
    district: "Thiruvananthapuram District",
    tagline: "The capital, in focus.",
    coords: { lat: 8.5241, lng: 76.9366 },
    heroVideo: "/videos/video-1.mp4",
    heroPoster: "/videos/posters/video-1.webp",
    metaTitle: "Video Production Company in Trivandrum (Thiruvananthapuram) | 21Fiftyone",
    metaDescription:
      "21Fiftyone offers video production in Trivandrum — ad films, Technopark corporate videos, government & institutional films, reels and events in Thiruvananthapuram.",
    intro:
      "Trivandrum is Kerala's capital — government, Technopark, research institutions and a coastline that runs from Kovalam to Varkala. 21Fiftyone creates films in Thiruvananthapuram for brands and institutions that need clarity, credibility and craft.",
    statement: "Institutions, innovation and coastline — told with clarity.",
    highlights: [
      { k: "Crew", v: "Capital-region shoots" },
      { k: "Speciality", v: "Institutional & tech films" },
      { k: "Delivery", v: "Broadcast & social ready" },
    ],
    industries: ["Technopark & IT", "Government & PSUs", "Tourism & hospitality", "Healthcare", "Education & research", "Real estate"],
    spots: [
      { name: "Kovalam", tag: "Coast", note: "Lighthouse beach and crescent bays for travel and hospitality films." },
      { name: "Varkala Cliff", tag: "Coast", note: "Red cliffs over the Arabian Sea — dramatic aerial frames." },
      { name: "Padmanabhaswamy Temple", tag: "Heritage", note: "East Fort's temple precinct and old-city streets." },
      { name: "Technopark", tag: "Corporate", note: "Campuses for tech, product and hiring films." },
      { name: "Napier Museum", tag: "Heritage", note: "Indo-Saracenic architecture set in landscaped gardens." },
    ],
    faqs: [
      { q: "Do you make videos for Technopark companies?", a: "Yes — company profiles, culture and hiring films, product explainers and event coverage for IT firms in Trivandrum." },
      { q: "Can you produce government or institutional films?", a: "Yes. We produce documentary-style, awareness and institutional films with careful research and scripting." },
      { q: "Do you shoot tourism films in Kovalam and Varkala?", a: "Yes — resort, hospitality and destination films with drone and gimbal work along the coast." },
      { q: "Is Trivandrum far for your crew?", a: "No. We plan travel into the schedule and quote it upfront, so there are no surprises." },
    ],
  },
];

export const getLocation = (slug: string) => LOCATIONS.find((l) => l.slug === slug);
