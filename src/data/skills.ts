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
      'SQLite',
      'Git & GitHub',
    ],
  },
  {
    id: 'academic',
    title: 'Academic Knowledge',
    description: 'Studied through university courses and an AI engineering bootcamp.',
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
      'Attention & Transformers',
    ],
  },
  {
    id: 'training',
    title: 'Training & Exposure',
    description: 'Introduced through training programs and small experiments.',
    items: [
      'Linux & Shell Scripting',
      'Raspberry Pi & GPIO',
      'MQTT',
      'Node-RED',
      'Node.js basics',
      'Socket Programming',
      'Docker',
      'SQL',
      'Hugging Face',
      'OpenHAB · Mobius',
    ],
  },
  {
    id: 'learning',
    title: 'Currently Learning',
    description: 'Active learning goals — not yet professional skills.',
    items: [
      'Computer Vision',
      'Large Language Models',
      'Retrieval-Augmented Generation',
      'Agentic AI',
      'Advanced API Development',
      'Deployment & MLOps Foundations',
    ],
  },
];

/**
 * CURRENTLY EXPLORING — shown in its own section.
 */
export const exploring: { title: string; detail: string }[] = [
  { title: 'Computer Vision', detail: 'Image classification fundamentals and convolutional networks.' },
  { title: 'Large Language Models', detail: 'How modern LLMs work, and how to use them responsibly in applications.' },
  { title: 'RAG', detail: 'Grounding model answers in retrieved documents and evaluating the results.' },
  { title: 'Agentic AI', detail: 'Tool-using LLM workflows and where they are — and are not — appropriate.' },
  { title: 'Linux', detail: 'Moving from training-level familiarity to day-to-day comfort on the command line.' },
  { title: 'Docker', detail: 'Packaging model-serving APIs reproducibly, beyond a first Dockerfile.' },
  { title: 'SQL', detail: 'Querying and modelling relational data for ML workflows.' },
  { title: 'Advanced API Development', detail: 'Testing, authentication, versioning and observability for FastAPI services.' },
];

/**
 * WHAT I CAN HELP WITH — beginner-appropriate services.
 */
export const services: { title: string; detail: string }[] = [
  { title: 'Python scripting', detail: 'Small automation scripts and data-processing utilities.' },
  { title: 'Data cleaning & preprocessing', detail: 'Handling missing values, encoding, scaling and tidy, reusable pipelines.' },
  { title: 'Exploratory data analysis', detail: 'Understanding a dataset and summarising what it shows, with clear charts.' },
  { title: 'Data visualization', detail: 'Readable Matplotlib / Seaborn figures for reports and notebooks.' },
  { title: 'Classification & regression', detail: 'Baseline Scikit-learn models with honest evaluation on held-out data.' },
  { title: 'Basic NLP text classification', detail: 'TF-IDF-based classifiers for tasks such as spam or topic detection.' },
  { title: 'Simple FastAPI model serving', detail: 'Wrapping a trained model in a small, typed, documented REST API.' },
];
