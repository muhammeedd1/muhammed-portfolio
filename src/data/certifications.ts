import type { Certification } from './types';

/**
 * TRAINING & CERTIFICATIONS
 * ------------------------------------------------------------
 * Fields set to null are simply hidden on the site.
 *
 * To add a certificate file: copy the image (jpg/png/webp) or PDF into
 * public/certificates/ and set `file: '/certificates/<file-name>'`.
 * Only add files you are comfortable making public.
 *
 * TODO (you): confirm the exact certificate title as printed on your
 * certificate, and add the issue date + credential URL from Coursera.
 */

export const certifications: Certification[] = [
  {
    kind: 'certificate',
    title: 'Machine Learning',
    issuer: 'DeepLearning.AI · Andrew Ng',
    date: null,
    credentialUrl: null,
    file: null,
    description:
      "Andrew Ng's machine learning course from DeepLearning.AI, covering the core concepts behind training and evaluating machine learning models.",
    topics: ['Regression & classification', 'Gradient descent', 'Model evaluation'],
  },
  {
    kind: 'training',
    title: 'IoT Training Program',
    issuer: 'Samsung Innovation Campus · Life Makers Foundation',
    date: null,
    credentialUrl: null,
    file: null,
    description:
      'Completed hands-on IoT training that complements my AI studies — from device and networking fundamentals to messaging, data handling and a capstone integration project.',
    topics: [
      'IoT architecture & networking',
      'Raspberry Pi, GPIO & sensors',
      'Linux & shell scripting',
      'Socket programming',
      'MQTT & IoT protocols',
      'Node.js & Node-RED',
      'OpenHAB & Mobius',
      'IoT data & visualization',
      'Capstone project',
    ],
  },
];
