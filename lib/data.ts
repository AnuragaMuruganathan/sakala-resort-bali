export const SITE = "https://www.sakalaresortbali.com";
export const BOOK = "https://booking.sakalaresortbali.com/en/";
const CP = "https://booking.sakalaresortbali.com/en/bookcore/availability/tomorrow/sakalaresortbali/?cp=";
export const WA = "https://wa.me/628135353356";

export const NAV = [
  ["Stay", "#stay"],
  ["Beach Club", "#beach-club"],
  ["Dining", "#dining"],
  ["Spa", "#spa"],
  ["Experiences", "#experiences"],
  ["Offers", "#offers"],
  ["Arrive", "#arrive"],
] as const;

export const SUITES = [
  { id: "deluxe", name: "Deluxe Suite", sqm: 62, sleeps: "3 adults", bed: "1 King or 2 Twins", img: "s-deluxe", h: 934, href: "/suites/deluxe-suite" },
  { id: "pool-view", name: "Deluxe Pool View Suite", sqm: 62, sleeps: "3 adults", bed: "1 King or 2 Twins", img: "s-poolview", h: 935, href: "/suites/deluxe-pool-view-suite" },
  { id: "pool-access", name: "Deluxe Pool Access Suite", sqm: 62, sleeps: "3 adults", bed: "1 King or 2 Twins", img: "s-access", h: 933, href: "/suites/deluxe-pool-access-suite" },
  { id: "family", name: "Two Bedroom Family Suite", sqm: 125, sleeps: "5 adults", bed: "1 King and 2 Twins", img: "s-family", h: 934, href: "/suites/two-bedroom-family-suite" },
  { id: "family-view", name: "Two Bedroom Family Pool View", sqm: 125, sleeps: "5 adults", bed: "1 King and 2 Twins", img: "s-family-pv", h: 1050, href: "/suites/two-bedroom-family-suite-pool-view" },
  { id: "villa", name: "Two Bedroom Pool Villa", sqm: 287, sleeps: "4 adults", bed: "1 King and 2 Twins", img: "s-villa", h: 932, href: "/suites/two-bedroom-pool-villa" },
  { id: "lower", name: "Lower Ground Room", sqm: 54, sleeps: "2 adults", bed: "1 King or 2 Twins", img: "s-lower", h: 934, href: "/suites/lower-ground-no-view-room" },
];

export const STAGES = [
  { id: "morning", name: "Morning", img: "b-morning", w: 1000, h: 1500, pos: "50% 82%", alt: "Two guests in a yoga pose on the beach at sunrise", text: "First light at six. Pools open at seven." },
  { id: "midday", name: "Midday", img: "b-midday", w: 1400, h: 1046, pos: "38% 60%", alt: "Guest sitting at the edge of the oceanfront pool", text: "Pool, sun and a casual lunch." },
  { id: "sunset", name: "Sunset", img: "b-sunset", w: 1400, h: 934, pos: "38% 50%", alt: "Sakala Beach Club towers under a sunset sky", text: "Oceanfront drinks as the light turns." },
  { id: "evening", name: "Evening", img: "b-evening", w: 1000, h: 1500, pos: "50% 70%", alt: "Family around a beach firepit at night", text: "Fire dance, barbecue and live music." },
];

export const TABLES = [
  { name: "SACHI", kind: "Japanese", hours: "12:00–22:00", img: "d-sachi", h: 750, href: "/sachi", alt: "Chef working with flame at the SACHI teppanyaki counter" },
  { name: "NOOR", kind: "Indian, halal", hours: "12:00–23:00", img: "d-noor", h: 667, href: "/noor", alt: "NOOR dining room with painted paisley mural" },
  { name: "Sakala Coastal Grill", kind: "Beachfront grill", hours: "10:00–23:00", img: "d-grill", h: 750, href: "/sakala-coastal-grill", alt: "Sakala Coastal Grill at dusk, looking out to the tower" },
  { name: "The Terrace", kind: "All-day dining", hours: "07:00–22:00", img: "d-terrace", h: 668, href: "/restaurant-terrace", alt: "The Terrace dining hall beneath a pitched timber ceiling" },
];

export const WEEK = [
  { day: "Monday", what: "Indian dance and live music", where: "NOOR", img: "e-mon", h: 900 },
  { day: "Tuesday", what: "Balinese satay night", where: "The Terrace", img: "e-tue", h: 900 },
  { day: "Wednesday", what: "BBQ with Kecak or Barong", where: "Sakala Beach Club", img: "e-wed", h: 900 },
  { day: "Thursday", what: "Giant skewers, live trio", where: "Sakala Coastal Grill", img: "e-thu", h: 1800 },
  { day: "Friday", what: "Dourok grill and dance", where: "Sakala Coastal Grill", img: "e-fri", h: 848 },
  { day: "Saturday", what: "BBQ with fire dance", where: "Sakala Beach Club", img: "e-sat", h: 900 },
  { day: "Sunday", what: "Peking duck, Balinese flute", where: "The Terrace", img: "e-sun", h: 1239 },
];

export const RITUALS = [
  { name: "Akasa Pertiwi Balance", min: 210, text: "Created for couples", img: "r-akasa", h: 600 },
  { name: "Sang Samudaya", min: 150, text: "Coconut and tropical bath", img: "r-sang", h: 502 },
  { name: "Bapa Kayangan", min: 90, text: "For tired muscles", img: "r-bapa", h: 611 },
];

export const DOINGS = [
  { k: "pool", title: "Three pools", img: "x-pool", w: 1300, h: 867, href: "/pools-waterplay", alt: "Family playing with a ball in the lagoon pool" },
  { k: "kayak", title: "Out on the bay", img: "x-kayak", w: 1200, h: 800, href: "/experiences", alt: "Couple paddling a blue kayak" },
  { k: "kids", title: "Kids & Family", img: "x-kids", w: 1000, h: 668, href: "/kids-family", alt: "Child playing in the colourful kids club" },
  { k: "gym", title: "Health Club", img: "x-gym", w: 1000, h: 667, href: "/health-club", alt: "Guest training with a coach at the gym" },
  { k: "wed", title: "Weddings & occasions", img: "x-wedding", w: 1100, h: 734, href: "/wedding", alt: "Wedding couple on the floating stage by the sea" },
];

export const OFFERS = [
  { name: "Long Stay Package", from: "3, 5 or 7 nights", items: ["Airport transfers", "Dinner for two", "Massage for two"], href: CP + "longspack" },
  { name: "Stay Longer, Save More", from: "From 3 nights", items: ["Daily breakfast", "5% resort credit", "Lower rate at 4 and 7+ nights"], href: CP + "superlong" },
  { name: "All Inclusive. All for You.", from: "From 3 nights", items: ["All meals", "Selected drinks", "Activities and Kids Club"], href: CP + "allinclusive" },
  { name: "Spa & Dinner for 2", from: "From 3 nights", items: ["Massages for two", "Daily breakfast", "Dinner from 6 nights"], href: CP + "spafortwo" },
];

export const PERKS = ["Best deal guaranteed", "5% resort credit on B&B rates", "Flexible dates", "Direct WhatsApp line"];

export const PINS = [
  { x: 14, y: 46, name: "Swimming bay" },
  { x: 42.5, y: 70, name: "The beach" },
  { x: 51.5, y: 51, name: "Oceanfront Pool" },
  { x: 60.5, y: 34, name: "The lawn" },
  { x: 71, y: 50, name: "Infinity Pool" },
  { x: 86.5, y: 78, name: "Kulkul towers" },
];
