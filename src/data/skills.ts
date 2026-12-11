import type { SkillGroup } from './types';

/**
 * SKILLS
 * ------------------------------------------------------------
 * Four honest categories — no percentages or ratings.
 * Move an item to `practical` only once a public project uses it.
 */

export const skillGroups: SkillGroup[] = [
  {
    id: 'practical',
    title: 'Practical Experience',
    description: 'Used hands-on in my published projects.',
    items: [
      'Python',
      'NumPy',
      'Pandas',
      'Scikit-learn',
      'TensorFlow / Keras',
      'Keras Tuner',
      'NLTK',
      'Matplotlib',
      'Seaborn',
      'SciPy',
      'Jupyter Notebook',
      'FastAPI',
      'Pydantic',
      'REST APIs',
      'Docker',
      'SQLite',
      'MQTT',
      'Node-RED',
      'Git & GitHub',
    ],
  },
  {
    id: 'academic',
    title: 'Academic Knowledge',
    description: 'Studied through university courses and the AI Engineering Bootcamp (Udemy).',
    items: [
      'Statistics & Probability',
      'Linear Algebra',
      'Data Cleaning & EDA',
      'Feature Engineering',
      'Linear & Logistic Regression',
      'Gradient Descent',
      'Regularization',
      'KNN · Naive Bayes · SVM',
      'Decision Trees & Ensembles',
      'Clustering (K-Means, DBSCAN, GMM)',
      'Dimensionality Reduction',
      'Anomaly Detection',
      'Model Evaluation & Metrics',
      'Neural Networks / MLPs',
      'Text Preprocessing & Embeddings',
      'RNN · GRU · LSTM',
    ],
  },
  {
    id: 'training',
    title: 'Training & Exposure',
    description: 'Introduced through training programs and small experiments.',
    items: [
      'Linux & Shell Scripting',
      'Raspberry Pi & GPIO',
      'Node.js basics',
      'Socket Programming',
      'SQL',
      'Hugging Face',
      'OpenHAB · Mobius',
    ],
  },
  {
    id: 'learning',
    title: 'Currently Learning',
    description: 'Active learning goals — not yet professional skills.',
    // Keep these in sync with `exploring` below (same topics, same order).
    items: [
      'Computer Vision',
      'Attention & Transformers',
      'Large Language Models',
      'Retrieval-Augmented Generation',
      'Agentic AI',
      'Edge AI (TensorFlow Lite / on-device inference)',
      'Deployment & MLOps Foundations',
      'Advanced API Development',
    ],
  },
];

/**
 * CURRENTLY EXPLORING — shown in its own section.
 * Same topics as the "Currently Learning" skill group. The grid is 4 columns
 * wide on desktop, so keep the count a multiple of 4 to avoid empty cells.
 */
export const exploring: { title: string; detail: string }[] = [
  { title: 'Computer Vision', detail: 'Image classification fundamentals and convolutional networks.' },
  { title: 'Attention & Transformers', detail: 'The architecture behind modern NLP and LLMs — the next step after RNNs and LSTMs.' },
  { title: 'Large Language Models', detail: 'How modern LLMs work, and how to use them responsibly in applications.' },
  { title: 'RAG', detail: 'Grounding model answers in retrieved documents and evaluating the results.' },
  { title: 'Agentic AI', detail: 'Tool-using LLM workflows and where they are — and are not — appropriate.' },
  { title: 'Edge AI', detail: 'TensorFlow Lite and on-device inference — where my AI focus meets my IoT background.' },
  { title: 'Deployment & MLOps Foundations', detail: 'Versioning, monitoring and reproducibly shipping model services.' },
  { title: 'Advanced API Development', detail: 'Testing, authentication, versioning and observability for FastAPI services.' },
];

/**
 * WHAT I CAN HELP WITH — services backed by my public projects.
 */
export const services: { title: string; detail: string }[] = [
  { title: 'Data preprocessing & feature engineering', detail: 'Cleaning, encoding and scaling data into a reusable pipeline that training and inference share.' },
  { title: 'Exploratory data analysis', detail: 'Understanding a dataset and summarising what it shows, with clear Matplotlib / Seaborn charts.' },
  { title: 'ML classification & prediction', detail: 'Predicting outcomes such as customer churn, or classifying text such as spam, evaluated with precision and recall — not accuracy alone.' },
  { title: 'ML model development & evaluation', detail: 'Training Scikit-learn and Keras models on tabular or text data, with results reported on held-out test data.' },
  { title: 'FastAPI integration for ML models', detail: 'Wrapping a trained model in a typed FastAPI service with input validation, API-key auth and single or batch endpoints.' },
  { title: 'ML-powered application development', detail: 'Combining a trained model, a typed API and a Docker container into a small application other software can call.' },
];
