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
  headline: 'Building practical',
  headlineAccent: 'AI solutions.',

  intro: 'Exploring machine learning, model deployment, and intelligent systems connected to the real world.',

  /** Short line shown above the headline. */
  availability: 'Open to freelance ML projects, internships & junior roles',

  about: [
    "I'm an Intelligent Systems student at the Faculty of Artificial Intelligence, expecting to graduate in 2027. My coursework and the AI Engineering Bootcamp: From Beginner to Expert (Udemy, in progress) have given me a foundation in statistics, linear algebra and Python, and from there into classical machine learning, neural networks and natural language processing.",
    'I learn best by building. Rather than stopping at a notebook, I carry a model through to something usable: a cleaned dataset, a reproducible preprocessing pipeline, a trained and evaluated model, and a small typed API that serves it. Each project is documented with its limitations as well as its results.',
    "I'm also interested in where AI meets physical systems. Samsung Innovation Campus IoT training introduced me to Raspberry Pi, Linux, MQTT and Node-RED, and my SIC graduation project was a maintenance triage prototype built in a team of four. I built its offline Python pipeline for vibration data.",
    "My goal is to become an AI Engineer focused on Edge AI: building models that are not only accurate, but efficient enough to run on real devices. I'm working toward it one documented project at a time.",
  ],

  /** Short facts shown beside the About text. */
  quickFacts: [
    { label: 'Focus', value: 'Machine Learning · Deep Learning' },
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
  email: 'muhammeeddhussien.1@gmail.com' as string | null,
  // TODO (you): "Download CV" button is pending — add public/Muhammed_Hussien_CV.pdf
  // (final approved version) and confirm it before the button is added.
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
