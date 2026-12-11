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
 * Order: AI/ML first, supporting training after.
 */

export const certifications: Certification[] = [
  {
    kind: 'certificate',
    title: 'Machine Learning',
    issuer: 'DeepLearning.AI · Andrew Ng',
    date: null,
    // TODO (you): paste the Coursera credential URL here to show the "View credential" button.
    credentialUrl: 'https://www.coursera.org/specializations/machine-learning-introduction',
    linkLabel: 'View course',
    file: null,
    description:
      "Andrew Ng's machine learning course from DeepLearning.AI, covering the core concepts behind training and evaluating machine learning models.",
    topics: ['Regression & classification', 'Gradient descent', 'Model evaluation'],
  },
  {
    kind: 'training',
    title: 'AI Engineering Bootcamp: From Beginner to Expert',
    issuer: 'Udemy · In progress',
    date: null,
    credentialUrl: 'https://www.udemy.com/course/ai-engineering-bootcamp-from-beginner-to-expert-arabic/',
    linkLabel: 'View course',
    file: null,
    description:
      'An in-progress AI engineering bootcamp. The topics below are covered so far and studied through the course — hands-on work is shown only where it appears in my projects.',
    topics: [
      'Statistics & probability',
      'Linear algebra',
      'Python · NumPy · Pandas',
      'Data visualization',
      'Feature engineering & selection',
      'Regression',
      'Classification',
      'KNN · Naive Bayes · SVM',
      'Decision trees',
      'Ensemble learning',
      'Clustering (K-Means, DBSCAN, GMM)',
      'Dimensionality reduction',
      'Anomaly detection',
      'Neural networks / MLPs',
      'Classical NLP',
      'Word embeddings',
      'RNN · GRU · LSTM',
    ],
  },
  {
    kind: 'training',
    title: 'IoT Training Program',
    issuer: 'Samsung Innovation Campus · Life Makers Foundation',
    date: null,
    credentialUrl: null,
    file: null,
    description:
      'Completed ~230 hours of hands-on IoT training that complements my AI studies — from device and networking fundamentals to messaging, data handling and a team graduation project.',
    topics: [
      'IoT architecture & networking',
      'Raspberry Pi, GPIO & sensors',
      'Linux & shell scripting',
      'Socket programming',
      'MQTT & IoT protocols',
      'Node.js & Node-RED',
      'OpenHAB & Mobius',
      'IoT data & visualization',
      'Graduation project (team of 4)',
    ],
  },
];
