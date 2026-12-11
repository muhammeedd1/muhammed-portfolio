/**
 * PERSONAL INFORMATION, SOCIAL LINKS & CONTACT
 * ------------------------------------------------------------
 * Edit this file to update your name, title, bio and links.
 *
 * Email: set `email` to your address (e.g. 'name@example.com').
 * While it is null, no email link is shown anywhere on the site.
 *
 * Photo: put your photo in public/images/ named profile.jpg (or one of
 * the other names in `profileImageCandidates`) and rebuild. The first
 * file found is used; if none exists an initials monogram is shown.
 */

export const profile = {
  name: 'Muhammed Hussien',
  firstName: 'Muhammed',
  initials: 'MH',
  title: 'Junior AI / Machine Learning Developer',
  location: 'Egypt',

  /** Hero headline. The part in `headlineAccent` is rendered in the serif accent style. */
  headline: 'Building intelligent solutions through',
  headlineAccent: 'AI & Machine Learning.',

  intro:
    "I'm Muhammed, an Artificial Intelligence student focused on Machine Learning, Deep Learning and practical intelligent systems. I like turning technical concepts into working applications — and I keep sharpening the engineering skills that make them reliable.",

  /** Short line shown above the headline. */
  availability: 'Open to internships, junior roles & small projects',

  about: [
    "I'm an Intelligent Systems student at the Faculty of Artificial Intelligence, expecting to graduate in 2027. My coursework and an ongoing AI engineering bootcamp have given me a foundation in statistics, linear algebra and Python, and from there into classical machine learning, neural networks and natural language processing.",
    'I learn best by building. Rather than stopping at a notebook, I try to carry a model through to something usable: a cleaned dataset, a reproducible preprocessing pipeline, a trained model, and a small typed API that serves it. My projects so far are honest first steps in that direction, and each one is documented with its limitations as well as its results.',
    "I'm also interested in where AI meets physical systems. Samsung Innovation Campus IoT training introduced me to Raspberry Pi, Linux, MQTT and Node-RED, and I've started combining that with data processing in a vibration-based maintenance triage prototype.",
    'My goal is to become a well-rounded AI Engineer — someone who can build, deploy and maintain intelligent applications on solid engineering foundations. I am at the beginning of that path, and I am building it one working project at a time.',
  ],

  /** Short facts shown beside the About text. */
  quickFacts: [
    { label: 'Focus', value: 'Machine Learning · Intelligent Systems' },
    { label: 'Studying', value: 'Intelligent Systems, Faculty of AI' },
    { label: 'Graduating', value: '2027 (expected)' },
    { label: 'Based in', value: 'Egypt' },
  ],

  /** Portrait paths (from /public), checked in order at build time. */
  profileImageCandidates: [
    '/images/profile.jpg',
    '/images/profile.jpeg',
    '/images/profile.png',
    '/images/profile.webp',
    '/images/profile.jpg.jpeg',
  ],
  profileImageAlt: 'Portrait of Muhammed Hussien',

  /** Contact — set your email here. Null hides every email link. */
  email: null as string | null,
} as const;

export const socials = {
  github: 'https://github.com/muhammeedd1',
  githubHandle: 'muhammeedd1',
  linkedin: 'https://www.linkedin.com/in/muhammed-hussien-a0a426333/',
  linkedinHandle: 'muhammed-hussien',
} as const;

/** SEO defaults. `VITE_SITE_URL` (see .env.example) overrides the URL at build time. */
export const seo = {
  siteName: 'Muhammed Hussien',
  defaultTitle: 'Muhammed Hussien — Junior AI / Machine Learning Developer',
  description:
    'Portfolio of Muhammed Hussien, an Artificial Intelligence student (Intelligent Systems, class of 2027) building practical machine learning, deep learning and NLP projects served through FastAPI.',
} as const;
