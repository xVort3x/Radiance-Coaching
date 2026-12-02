// Business details and booking rules. Edit this file to change what the site says
// and when people can book. Everything else reads from here.

export const SITE = {
  name: 'Radiance Coaching',
  coach: 'Anne Kibet',
  coachFirstName: 'Anne',
  credential: 'ICF PCC Certified Coach',
  credentialLong: 'Professional Certified Coach',
  email: 'info.radiancecoaching@gmail.com',
  tagline: 'Hope, Progress, and Wholeness.',
  // Anne's photo lives in /public/anne.jpg. Replace the file to change it, or set
  // this to null to show an illustration instead.
  portraitUrl: `${import.meta.env.BASE_URL}anne.jpg`,
};

// The privacy policy and terms have their own web addresses (/privacy/ and /terms/).
// The home page is the site root, or the base path when the site is hosted in a subfolder.
const ROOT = import.meta.env.BASE_URL.startsWith('/') ? import.meta.env.BASE_URL : '/';
export const homeHref = ROOT;
export const legalHref = (slug) => `${ROOT}${slug}/`;
// The webinar sign-up page, at /webinar/.
export const webinarHref = `${ROOT}webinar/`;

// The free Betrayal Trauma webinar series. The poster files live in /public/webinars/.
// Keep `sessions` the same as WEBINAR.SESSIONS in backend/Code.gs: the helper writes the confirmation
// email and stops taking sign-ups once the last session has ended. To add a date, add it in both places.
// Asset addresses start from the site root because the sign-up page sits one folder down.
export const WEBINAR = {
  title: 'Betrayal Trauma',
  tagline: 'When trust breaks, the journey forward begins with understanding.',
  datesText: '9th and 16th December 2026',
  timeText: '8:00–9:00 p.m. EAT (Nairobi Time)',
  posterUrl: `${ROOT}webinars/betrayal-trauma-webinar.webp`,
  // Where the poster's own "Join the Conversation" button sits, as a share of the picture. An invisible link
  // goes over it, so a click on the drawn button works.
  posterButton: { left: '5.1%', top: '82.4%', width: '44.6%', height: '5%' },
  posterAlt:
    'Poster for Radiance Coaching’s free Betrayal Trauma webinar series, on 9th and 16th December 2026, 8:00–9:00 p.m. EAT (Nairobi Time).',
  sessions: [
    { start: '2026-12-09T20:00:00+03:00', end: '2026-12-09T21:00:00+03:00' },
    { start: '2026-12-16T20:00:00+03:00', end: '2026-12-16T21:00:00+03:00' },
  ],
};

export const CREDENTIALS = [
  {
    id: 'pcc',
    title: 'ICF Professional Certified Coach (PCC)',
    caption: 'International Coaching Federation',
    text: 'Anne holds the Professional Certified Coach credential from the International Coaching Federation, which recognises coaches who have met its standards for training, coaching experience and professional ethics.',
    image: `${import.meta.env.BASE_URL}badges/icf-pcc.png`,
    alt: 'ICF Professional Certified Coach (PCC) credential badge',
    imageClass: 'h-36 w-36 object-contain',
  },
  {
    id: 'ceolc',
    title: 'Grief and End-of-Life Coaching',
    caption: 'Certified End of Life Coach',
    text: 'Anne is certified in Grief and End of Life Coaching, equipping her to walk alongside clients through loss, bereavement, and life\'s most tender transitions.',
    image: `${import.meta.env.BASE_URL}badges/coaching-at-end-of-life.png`,
    alt: 'Coaching at End of Life, Certified End of Life Coach badge',
    imageClass: 'h-36 w-auto rounded-xl',
  },
];

export const TIME = {
  zone: 'Africa/Nairobi',
  offsetHours: 3, // East Africa Time has no daylight saving.
  label: 'East Africa Time (EAT)',
};

export const SESSION_FORMAT = 'Online by video call';

// The price of one coaching session. It is only shown once a visitor has chosen
// a service and reached checkout, never in the page content.
export const SESSION_PRICE_KES = 5000;

// The free discovery call is for people who are not sure what they need.
export const OFFERS = {
  discovery: {
    id: 'discovery',
    name: 'Free discovery call',
    shortName: 'Free discovery call',
    minutes: 30,
    priceKes: 0,
    summary: 'Not sure what you need? Start here.',
  },
  life: {
    id: 'life',
    name: 'Life Coaching',
    shortName: 'Life Coaching',
    minutes: 60,
    priceKes: SESSION_PRICE_KES,
    summary: 'One-to-one Life Coaching.',
  },
  grief: {
    id: 'grief',
    name: 'Grief and End-of-Life Coaching',
    shortName: 'Grief and End-of-Life Coaching',
    minutes: 60,
    priceKes: SESSION_PRICE_KES,
    summary: 'One-to-one Grief and End-of-Life Coaching.',
  },
  betrayal: {
    id: 'betrayal',
    name: 'Betrayal Trauma Coaching',
    shortName: 'Betrayal Trauma Coaching',
    minutes: 60,
    priceKes: SESSION_PRICE_KES,
    summary: 'One-to-one Betrayal Trauma Coaching.',
  },
};

// Booking five sessions together is discounted. The discount applies to each
// session. Like all prices, it is only shown at checkout.
// Paying in US dollars at checkout: the client chooses the amount, between these limits. Keep them the
// same as USD_MIN and USD_MAX in backend/Code.gs (the helper checks them again). The amount starts at
// the "usual price": the price in shillings divided by the rate below, rounded up to the next cent.
// Keep the rate the same as KES_PER_USD in backend/Code.gs.
export const USD_LIMITS = { min: 1, max: 5000 };
export const USD_RATE = { kesPerUsd: 130 };

export const PACKAGE = { sessions: 5, discountPerSessionKes: 250 };

// Opening hours in East Africa Time. 0 = Sunday ... 6 = Saturday, null = closed.
// Slots are offered back to back from opening time, and the last one must end by
// closing time. A 30-minute call therefore starts every 30 minutes, a 60-minute
// session every 60 minutes.
export const AVAILABILITY = {
  hours: {
    0: null,
    1: { open: '10:00', close: '19:00' },
    2: { open: '10:00', close: '19:00' },
    3: { open: '10:00', close: '19:00' },
    4: { open: '10:00', close: '19:00' },
    5: { open: '10:00', close: '19:00' },
    6: null,
  },
  minNoticeHours: 24,
  maxAdvanceDays: 60,
  // Days off, holidays or leave, as 'YYYY-MM-DD' (East Africa Time).
  blockedDates: [],
};

export const NAV = [
  { label: 'Webinar', href: '#webinar' },
  { label: 'Book', href: '#book' },
  { label: 'Services', href: '#services' },
  { label: 'Approach', href: '#approach' },
  { label: 'About Anne', href: '#about' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];
