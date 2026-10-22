export const links = {
  book: "https://anatomy.rezerv.co",
  whatsapp: "https://wa.me/+61404379004",
  instagram: "https://instagram.com/anatomybali",
  maps: "https://maps.app.goo.gl/LwBrmpS28MdFRFeD7",
  email: "info@anatomybali.com",
} as const;

export const nav = [
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/tcs", label: "T&Cs" },
] as const;

export const images = {
  riviera: { src: "/images/riviera-umbrellas.webp", w: 1600, h: 1097, alt: "Striped umbrellas and deck chairs on a sunlit rocky shore" },
  football: { src: "/images/beach-football-bw.webp", w: 1999, h: 1326, alt: "Two silhouettes kicking a ball on a wet beach at low tide" },
  legs: { src: "/images/water-legs-bw.webp", w: 1440, h: 1800, alt: "Legs rising out of rippling water in black and white" },
  cove: { src: "/images/striped-cove.webp", w: 1334, h: 2000, alt: "Navy striped deck chairs on rocks above a bright blue sea" },
  coveWide: { src: "/images/striped-cove-wide.webp", w: 1668, h: 938, alt: "Striped umbrellas on the rocks above a bright blue sea" },
} as const;

export type ImageKey = keyof typeof images;

export const rooms: { key: string; title: string; line: string; from: string; image?: ImageKey }[] = [
  {
    key: "mat",
    title: "Mat",
    line: "Infrared heat. A European summer glow, from within.",
    from: "200K",
    image: "legs",
  },
  {
    key: "reformer",
    title: "Reformer",
    line: "Six Felvon reformers. Elegance meets performance.",
    from: "300K",
  },
];

export const effect = [
  { title: "Refreshments", line: "A variety, on the house." },
  { title: "Amenities", line: "Luxurious bathroom essentials." },
  { title: "Props", line: "An abundance, in both rooms." },
] as const;

export type PriceRow = { label: string; price: string; note?: string; intro?: boolean };

export const pricing: { key: string; title: string; short: string; rows: PriceRow[]; footnote?: string }[] = [
  {
    key: "mat",
    title: "Mat Yoga + Pilates",
    short: "Mat",
    rows: [
      { label: "Intro offer", price: "300,000", note: "3 classes · first-time only", intro: true },
      { label: "Single class", price: "200,000" },
      { label: "Five classes", price: "800,000" },
      { label: "Ten classes", price: "1,500,000" },
      { label: "Unlimited", price: "2,250,000", note: "One month" },
    ],
  },
  {
    key: "reformer",
    title: "Reformer",
    short: "Reformer",
    rows: [
      { label: "Intro offer", price: "600,000", note: "3 classes · first-time only", intro: true },
      { label: "Single class", price: "300,000" },
      { label: "Five classes", price: "1,350,000" },
      { label: "Ten classes", price: "2,500,000" },
      { label: "Unlimited", price: "3,000,000", note: "One month" },
    ],
    footnote: "Grip socks are compulsory. Bring your own or buy a pair in studio, 120K.",
  },
];

export const terms: { title: string; body: string[] }[] = [
  {
    title: "Our Promise",
    body: [
      "Anatomy strives to deliver all classes and services as advertised. However, unforeseen circumstances may require schedule changes or cancellations.",
    ],
  },
  {
    title: "Late Entry",
    body: [
      "For the consideration of instructors, other clients, and your own safety, late entry to class is strictly prohibited 5 minutes after the class has begun. Please arrive 5–10 minutes early to allow for check-in. No refunds or compensation will be offered for denied entry due to lateness.",
    ],
  },
  {
    title: "Class Change / Cancellations",
    body: [
      "Anatomy is not liable for refunds, transfers, or compensation of any kind for classes that are delayed, changed, or cancelled for any reason, including if a class is full and you are unable to book.",
    ],
  },
  {
    title: "No Socks, No Reformer",
    body: [
      "Grip socks are required to be worn in all Reformer classes. No normal socks or bare feet are allowed on the carriage for hygiene and safety reasons. We have grip socks available to purchase in the studio.",
    ],
  },
  {
    title: "Personal Belongings",
    body: ["Anatomy is not responsible for the safekeeping of clients’ belongings while on the premises."],
  },
  {
    title: "Refunds",
    body: [
      "All purchases are final. We do not offer refunds for services or products due to change of mind, injury, illness, change of address, or any other reason. However, Anatomy understands you may need to pause your membership for the below reasons (minimum 10 days, maximum 1 month):",
      "For health related reasons please contact Anatomy by email: info@anatomybali.com",
      "For travel related purposes, on 3 / 6 / 12 monthly memberships Anatomy allows 3 pauses a year.",
    ],
  },
  {
    title: "Class Passes",
    body: [
      "Intro offer valid for 1 month after purchase date, 1 × purchase per person.",
      "5 & 10 class passes have a 3 month validity.",
      "No refunds, transfers or suspensions are offered on unused portions of the class pack due to illness, injury, change of mind or any other reasons.",
    ],
  },
  {
    title: "Monthly Passes",
    body: [
      "Monthly passes must begin within 3 days of purchase. This pass runs continuously from the start date to the monthly end date.",
    ],
  },
  {
    title: "Minimum Age",
    body: ["The minimum age to attend classes at Anatomy is 15 years old unless approval is gained by management."],
  },
  {
    title: "Health Information",
    body: ["It is your responsibility to inform your instructor of any injuries or pregnancy before class begins."],
  },
  {
    title: "Filming",
    body: [
      "Strictly no tripods inside the studio. If you wish to film or take photos please do this in a discreet manner or before / after class. At Anatomy we believe in switching off and focusing on getting lost in your practice.",
    ],
  },
  {
    title: "Cancellation Policy",
    body: [
      "Anatomy has limited class space, therefore we have a strict cancellation policy for all studio classes.",
      "Cancellations must be made through the online booking system or via WhatsApp at least 12 hours prior to the scheduled class start time. Cancellations made within 12 hours of the class will not be credited.",
      "Late cancellation: cancelling within 12 hours of the class start time will be considered a late cancel.",
      "No show: failing to cancel your booking and not attending class will be considered a no show.",
    ],
  },
  {
    title: "Waiver",
    body: [
      "Classes at Anatomy are physically strenuous. By attending these classes you acknowledge and confirm there may be a risk of personal injury, property damage or death. You also agree that neither you, your heirs, assigns or legal representatives will sue or make other claims of any kind whatsoever against Anatomy or its directors, officers, employees, consultants, instructors or its members for any personal injury, property damage / loss, or wrongful death, whether caused by negligence or otherwise.",
    ],
  },
];
