export const IMG = {
  hero: "/images/vrn_twilight-5.jpg",
  aerial: "/images/vrn_drone-22.jpg",
  cliffs: "/images/vrn_drone-8.jpg",
  pool: "/images/vrn-59.jpg",
  deck: "/images/vrn-41.jpg",
  kitchen: "/images/vrn-79.jpg",
  living: "/images/dsc04704-1.jpg",
  suite: "/images/vrn-44.jpg",
  bedroom: "/images/vrn-1.jpg",
  bath: "/images/vrn-67.jpg",
  dining: "/images/dsc04840.jpg",
  sunset: "/images/dsc04639.jpg",
  entry: "/images/vrn-54.jpg",
  twilight: "/images/vrn_twilight2-1.jpg",
  lounge: "/images/dsc04673.jpg",
  drone4: "/images/vrn_drone-4.jpg",
};

export const SOCIAL = {
  facebook: "https://www.facebook.com/people/Villa-Rve-Noir/61562270917351/",
  instagram: "https://www.instagram.com/villa_reve_noir?igsh=ZjU0d2ZzbTFmOXM3",
};

export const NAV = [
  { to: "/", label: "Home" },
  { to: "/gallery", label: "Gallery" },
  { to: "/rates", label: "Rates" },
  { to: "/reviews", label: "Reviews" },
  { to: "/blog", label: "Journal" },
  { to: "/contact", label: "Contact" },
];

export const DETAILS = [
  "Indoor space of 7,200 sq.ft. with multiple decks and patios",
  "Main floor: 3 suites, one king and two queen",
  "Entire upper floor: one king bed, his & her bathrooms & kitchenette",
  "5 spa-quality marble bathrooms throughout the property",
  "Double sinks, soaking tub and walk-in showers",
  "Kitchen equipped with premium appliances",
  "Private full-lap infinity pool & jacuzzi",
  "Maximum of 8 guests",
];

export const AMENITIES = [
  {
    title: "Villa Features",
    items: ["Concierge", "Complimentary transfer and welcome cocktail", "Daily housekeeping service", "Wine-fridge & icemaker", "Whole-house backup generator", "Outdoor kitchen", "Custom-designed interiors, furnishings and accessories", "Air conditioned", "Gated property access"],
  },
  {
    title: "Bed & Bath",
    items: ["Down pillows", "Iron and ironing board", "Bedside reading lamps and charging outlets", "Thick terry bathrobes", "Hair dryer and scale", "Each room has a safe"],
  },
  {
    title: "Technology",
    items: ["Entertainment centre with flat-screen TV", "Cable TV options", "Complimentary premium Wi-Fi", "Flatscreen TV in the living room & each bedroom", "Wireless printer", "Bose speakers"],
  },
];

export const SERVICES = [
  {
    title: "Concierge",
    img: IMG.entry,
    text: "Our concierge will personally meet you at the villa for an initial tour, answer any questions, and arrange any services you may require during your stay on the island. Complimentary transportation from Clayton J. Lloyd International Airport and Blowing Point Terminal to Rêve Noir.",
  },
  {
    title: "Villa Management",
    img: IMG.living,
    text: "Our dedicated team is on hand to help customize and add to your stay: concierge and guest service, housekeeper, pool maintenance and landscaper.",
  },
  {
    title: "Private Chef",
    img: IMG.dining,
    text: "Invite our chef to craft a tailored menu for your group: breakfast, lunch or dinner. This service is not included in the standard package.",
  },
  {
    title: "Spa Services",
    img: IMG.sunset,
    text: "Schedule a serene spa treatment in the comfort of your luxury villa for you and your guests. Not included in the standard package.",
  },
  {
    title: "Security",
    img: IMG.cliffs,
    text: "Fully-gated premises, routinely patrolled several times per night by a dedicated private security team. Additional patrols are available upon request.",
  },
];

export const SEASONS = [
  { key: "high", name: "High Season", rate: 20000, periods: ["January 6 – April 14", "November 15 – December 14"], min: "5 nights minimum", notes: [] },
  { key: "low", name: "Low Season", rate: 10000, periods: ["April 15 – November 14"], min: "4 nights minimum", notes: [] },
  {
    key: "festive",
    name: "Festive Season",
    rate: 50000,
    periods: ["December 15 – January 5"],
    min: "7 nights minimum",
    notes: ["7 nights for Christmas (departure by Dec 26/27)", "7 nights for New Year’s Eve", "A 10-night minimum stay is required if a booking spans both holidays"],
  },
];

export const POLICIES = [
  { key: "rates", label: "Rates", body: ["All rates include exclusive use of the villa and staff. Daily housekeeping is available, except on Sundays and during holidays. Food and beverages are not included in daily rates.", "All rates are subject to a 13% government tax and a 10% service charge. Rates are subject to change at any time. If you have a confirmed reservation, the rate will not change."] },
  { key: "payment", label: "Payment", body: ["We require a 50% deposit to hold your reservation. Deposit must be received within 7 days of booking. Balance is due 60 days prior to arrival during High and Low Seasons and 90 days prior to arrival during Festive Season.", "All Christmas and New Year “Festive Season” reservations booked between December 15th and January 5th are non-refundable.", "Payment by Wire/ACH is preferred, but we also accept major credit cards (fees may apply). Credit card will be held for security deposit."] },
  { key: "cancellation", label: "Cancellation", body: ["Full refund will be issued for cancellation received at least 90 days prior to arrival date. Refund less 10% administrative fee for cancellation received less than 90 days but greater than 60 days of arrival date. Refund is forfeited if cancellations occur within 60 days of arrival date."] },
  { key: "checkin", label: "Check-in / Departure", body: ["Villa Rêve Noir will be available to guests at 4:00 p.m. on the day of arrival. Guests are asked to check out by 11:00 a.m. on the day of departure."] },
  { key: "general", label: "General", body: ["All services and amenities are subject to change without notice.", "Villa Rêve Noir is a non-smoking villa. Pets are not allowed. No exceptions."] },
];

export const money = (n) => `US$${Number(n || 0).toLocaleString("en-US")}`;

export function stayTotal(checkIn, checkOut) {
  let total = 0;
  const d = new Date(`${checkIn}T12:00:00`);
  const end = new Date(`${checkOut}T12:00:00`);
  while (d < end) {
    const k = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    total += seasonFor(k)?.rate ?? 0;
    d.setDate(d.getDate() + 1);
  }
  return total;
}

export function seasonFor(iso) {
  if (!iso) return null;
  const [, m, d] = iso.split("-").map(Number);
  const md = m * 100 + d;
  if (md >= 1215 || md <= 105) return SEASONS[2];
  if ((md >= 106 && md <= 414) || (md >= 1115 && md <= 1214)) return SEASONS[0];
  return SEASONS[1];
}
