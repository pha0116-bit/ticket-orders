// Edit this list to add, remove, or update events.
// id: short unique code (no spaces) — used internally, not shown to customers
// name: event title shown on the page
// date: shown as text, format it however you like (e.g. "Sat, Sep 20, 2026 · 7:00 PM")
// startDate: machine-readable date "YYYY-MM-DD". Used to sort events and to hide them
//            automatically once they've passed. Leave it off for recurring events
//            (e.g. a weekly night) — those never expire and always sort first.
// endDate: optional "YYYY-MM-DD" for multi-day events. The event stays listed until
//          the end of this day. Defaults to startDate.
// price: shown as text, include currency symbol (e.g. "$25")
// description: optional short line under the event name
// soldOut: set to true to hide the event from the order form (card still shows, marked Sold Out)
// link / linkText: optional — shows a button linking out (e.g. to an external ticket/guestlist page)
// excludeFromForm: set to true to keep this event out of the order form dropdown (e.g. pricing/signup happens via the link instead)
// category: optional heading to group events under (e.g. "WEEKLY EVENTS"). Events without a category are grouped under "Upcoming Events".
// unitPrice: numeric price per ticket, used to calculate the "Estimated total" on the order form. Leave unset (or use null) if the price isn't a fixed number — it'll be marked "priced separately" instead of added to the total.
// requireEmail: set to true to force customers to enter a valid email (not just a phone number) in the contact field when this event is selected.
// highlight: optional short badge text shown prominently on the card (e.g. "HAO PHAM'S GUESTLIST — AT DOOR").
// priceUntil: optional "YYYY-MM-DD" for early-bird prices. After this day the card switches to
//             priceAfter (default "DM for price"), unitPriceAfter (default: no fixed price),
//             and highlightAfter (default: no badge).

window.EVENTS = [
  {
    id: "scarlett-frees",
    name: "Scarlett Frees (subject to availability)",
    date: "Every Saturday night",
    price: "FREE",
    unitPrice: 0,
    description: "Submit your email in the form below to reserve your free spot.",
    category: "WEEKLY EVENTS",
    requireEmail: true,
    requireDate: true,
    dateFieldLabel: "Which Saturday?",
    soldOut: false
  },
  {
    id: "scarlett-tickets",
    name: "Scarlett tickets",
    date: "Saturday nights",
    price: "See link below",
    description: "",
    highlight: "Hao Pham's Guestlist AT DOOR",
    link: "https://site.fourvenues.com/en/haopham",
    linkText: "BUY TICKETS",
    excludeFromForm: true,
    category: "WEEKLY EVENTS",
    soldOut: false
  },
  {
    id: "marlo-altitude",
    name: "MaRLo Presents ALTITUDE: The Decade",
    date: "Sat, Sep 5, 2026 · 4:00 PM",
    startDate: "2026-09-05",
    price: "$170",
    unitPrice: 170,
    description: "Flemington Racecourse, Melbourne.",
    category: "UPCOMING EVENTS",
    soldOut: false
  },
  {
    id: "sandbox-2026",
    name: "Sandbox Music Festival",
    date: "Fri, Sep 25, 2026 · 3:00 PM",
    startDate: "2026-09-25",
    price: "$135",
    unitPrice: 135,
    description: "PICA, Port Melbourne.",
    category: "UPCOMING EVENTS",
    soldOut: false
  },
  {
    id: "echoes-of-us-ga",
    name: "Echoes Of Us (GA)",
    date: "Sat, Nov 7, 2026",
    startDate: "2026-11-07",
    price: "$155",
    unitPrice: 155,
    description: "Melbourne. General admission.",
    category: "UPCOMING EVENTS",
    soldOut: false
  },
  {
    id: "echoes-of-us-vip",
    name: "Echoes Of Us (VIP)",
    date: "Sat, Nov 7, 2026",
    startDate: "2026-11-07",
    price: "$250",
    unitPrice: 250,
    description: "Melbourne. VIP.",
    category: "UPCOMING EVENTS",
    soldOut: false
  },
  {
    id: "84fest-2026",
    name: "84FEST",
    date: "Sat, Nov 14, 2026",
    startDate: "2026-11-14",
    price: "Ask for price",
    description: "Use code HAOPHAM at checkout for $5 off.",
    link: "https://premier.ticketek.com.au/shows/show.aspx?sh=ATEYFORF26",
    linkText: "Buy tickets",
    category: "UPCOMING EVENTS",
    soldOut: false
  },
  {
    id: "kandy-carnival-2026",
    name: "Kandy Carnival",
    date: "Fri, Dec 11, 2026",
    startDate: "2026-12-11",
    price: "On request",
    description: "PICA, Port Melbourne. Message me for pricing.",
    category: "UPCOMING EVENTS",
    soldOut: false
  },
  {
    id: "scarlett-vip-booth",
    name: "Scarlett VIP booth (enquiry)",
    date: "Saturday nights",
    price: "DM for price",
    description: "Pick your Saturday and set Qty to your group size. I'll come back with booth options and pricing.",
    category: "WEEKLY EVENTS",
    requireDate: true,
    dateFieldLabel: "Which Saturday?",
    soldOut: false
  },
  {
    id: "nowadays-nye-2026",
    name: "Nowadays NYE",
    date: "Thu, Dec 31, 2026",
    startDate: "2026-12-31",
    price: "$100 GA · DM for VIP",
    unitPrice: 100,
    description: "Riviera Beach Club, Elwood. Buying online? DM me for a $10-off code.",
    category: "UPCOMING EVENTS",
    soldOut: false
  },
  {
    id: "htid-klassics-2027",
    name: "HTID Klassics",
    date: "Mon, Jan 25, 2027",
    startDate: "2027-01-25",
    price: "$160 GA · DM for VIP",
    unitPrice: 160,
    highlight: "Approval needed before payment",
    description: "Melbourne. You'll need to agree to the event's conditions before I can confirm your ticket.",
    category: "UPCOMING EVENTS",
    soldOut: false
  },
  {
    id: "dreamstate-syd-2027",
    name: "Dreamstate Australia (Sydney)",
    date: "Sat, Feb 6, 2027",
    startDate: "2027-02-06",
    price: "$180 GA · DM for VIP",
    unitPrice: 180,
    description: "Sydney.",
    category: "UPCOMING EVENTS",
    soldOut: false
  },
  {
    id: "dreamstate-2027",
    name: "Dreamstate Australia (Melbourne)",
    date: "Sun, Feb 7, 2027 · 2:00 PM",
    startDate: "2027-02-07",
    price: "$180 GA · DM for VIP",
    unitPrice: 180,
    description: "Melbourne.",
    category: "UPCOMING EVENTS",
    soldOut: false
  },
  {
    id: "asteria-2027",
    name: "Asteria: Cyber Constellation",
    date: "Sat, Mar 20, 2027",
    startDate: "2027-03-20",
    price: "$175 GA · DM for VIP",
    unitPrice: 175,
    description: "Melbourne. Buying online? DM me for a $5-off code.",
    category: "UPCOMING EVENTS",
    soldOut: false
  },
  {
    id: "ultra-australia-2027",
    name: "Ultra Australia",
    date: "Sat, Apr 17, 2027",
    startDate: "2027-04-17",
    price: "$190 GA · DM for VIP",
    unitPrice: 190,
    description: "Flemington Racecourse, Melbourne. Buying online? DM me for a $5-off code.",
    category: "UPCOMING EVENTS",
    soldOut: false
  },
  {
    id: "ultra-beach-2027",
    name: "Ultra Beach",
    date: "Sun, Apr 18, 2027",
    startDate: "2027-04-18",
    price: "$170 GA · DM for VIP",
    unitPrice: 170,
    highlight: "GA early bird ends 31 Dec",
    priceUntil: "2026-12-31",
    priceAfter: "DM for price",
    description: "Gold Coast. Buying online? DM me for a $5-off code.",
    category: "UPCOMING EVENTS",
    soldOut: false
  }
];
