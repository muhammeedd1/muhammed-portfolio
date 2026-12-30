import type { Project } from './types';

/**
 * PROJECTS
 * ------------------------------------------------------------
 * Every statement below was checked against the repository's README,
 * source code and notebook outputs. Keep it that way when editing.
 *
 * To add a project: copy one object, give it a unique `slug`, and pick a
 * `visual` (or add a new illustration in components/ProjectVisual.tsx).
 * Screenshots: put files in public/images/projects/ and list them in
 * `screenshots`. Only set `liveUrl` when a working public demo exists.
 *
 * Metrics: show only test / held-out results, and record the exact source
 * next to each project. Unfinished work uses status 'In progress'.
 */

export const projects: Project[] = [
  {
    // Metric source: notebooks/notebook.ipynb, cell 45 — best_model.evaluate on the
    // stratified 30% test split (3,000 rows, random_state=42) → test_acc 0.834.
    // ROC-AUC 0.866, churn precision 0.584 / recall 0.645 and the 79.6% majority baseline:
    // recomputed on 2026-12-30 from the committed artifacts on the same split.
    slug: 'churn-classification-api',
    title: 'Churn Classification API',
    tagline: 'An API that estimates how likely a bank customer is to leave — 0.866 ROC-AUC and 83.4% accuracy against a 79.6% baseline.',
    description:
      'An end-to-end machine learning pipeline that predicts whether a bank customer is likely to leave. It covers exploratory analysis, a reusable preprocessing pipeline, an artificial neural network improved through regularization and hyperparameter tuning, and a FastAPI prediction endpoint.',
    status: 'Completed',
    statusNote: 'Runs locally via Uvicorn; not publicly hosted.',
    visual: 'churn',
    tags: ['Python', 'TensorFlow / Keras', 'Keras Tuner', 'Scikit-learn', 'Pandas', 'FastAPI', 'Pydantic'],
    githubUrl: 'https://github.com/muhammeedd1/Churn-Classification-API',
    liveUrl: null,
    facts: [
      { label: 'Model', value: 'ANN (Keras)', note: 'Binary classification' },
      { label: 'Test accuracy', value: '83.4%', note: 'Majority-class baseline: 79.6%' },
      { label: 'ROC-AUC', value: '0.866', note: '3,000 held-out test customers' },
      { label: 'Churn class', value: '58.4% precision', note: '64.5% recall for customers who left' },
    ],
    problem:
      'Banks lose revenue when customers close their accounts, and retention efforts work best when they are aimed early at the customers most likely to leave. The goal was to estimate churn probability from demographic and account data, then make that prediction available to other software through an API rather than leaving it inside a notebook.',
    approach: [
      {
        heading: 'Exploration & preparation',
        body: [
          'Column names were normalised and identifier columns (RowNumber, CustomerId, Surname) dropped. The data was checked for missing values and duplicates, and churn was visualised by geography and gender. The data was split 70/30 with stratification to preserve the class balance.',
        ],
      },
      {
        heading: 'Imbalance & preprocessing',
        body: [
          'Instead of resampling, class weights computed with compute_class_weight gave more importance to the minority (churned) class. A Scikit-learn ColumnTransformer scales numerical features, one-hot encodes geography and gender, and passes binary flags through. It is saved with Joblib so inference reuses exactly the same transformation.',
        ],
      },
      {
        heading: 'Modelling & tuning',
        body: [
          'Three ANN versions were trained to reduce overfitting: a five-layer baseline (≈ 80.3% test accuracy), a Dropout variant (≈ 82.8%) and an L2-regularised variant (≈ 82.9%). Keras Tuner RandomSearch with EarlyStopping then searched layer sizes and dropout rates, reaching 83.4% test accuracy and 0.866 ROC-AUC. Always predicting “stays” would score 79.6%. For customers who left, precision is 58.4% and recall is 64.5%.',
        ],
      },
      {
        heading: 'Serving',
        body: [
          'A FastAPI application loads the preprocessor and best model once at startup. Input is validated by a Pydantic schema with realistic ranges (e.g. credit score 300–850, geography limited to the three countries in the data), and requests must include an API key read from an environment variable.',
        ],
      },
    ],
    features: [
      'Reusable preprocessing pipeline saved as preprocessor.joblib',
      'Class-weighted training for an imbalanced target',
      'Hyperparameter search with Keras Tuner and EarlyStopping',
      'POST /predict returning a churn flag and probability',
      'Pydantic request validation with field ranges and allowed values',
      'API-key protected endpoints, configured via .env',
      'Clear separation into config, request, response and inference modules',
    ],
    architecture: {
      caption: 'Training happens in the notebook; the API reuses the saved artifacts.',
      steps: [
        { title: 'Customer data', detail: 'CSV of demographic & account features' },
        { title: 'Preprocessor', detail: 'ColumnTransformer · StandardScaler · OneHotEncoder' },
        { title: 'Neural network', detail: 'Tuned Keras ANN · sigmoid output' },
        { title: 'FastAPI', detail: 'POST /predict → prediction + probability' },
      ],
    },
    limitations: [
      'About 1 in 3 customers who left is missed, and about 4 in 10 churn alerts are wrong.',
      'Results come from a single held-out split, without cross-validation.',
      'Not deployed publicly — the API is run locally with Uvicorn.',
      'Trained on one public bank-churn dataset; results will not transfer to other customer bases without retraining.',
    ],
  },
  {
    // Metric source: README §5, reproduced on 2026-12-11 by evaluating the committed
    // models/*.pkl on train.py's 80/20 split (random_state=42, 1,115 test messages):
    // accuracy 0.9650 · precision 1.0000 · recall 0.7400 · F1 0.8506 · ROC-AUC 0.9811,
    // confusion [[965, 0], [39, 111]]. Committed vectorizer vocabulary + idf_ are exactly
    // equal to a fresh fit on that train split, and the committed MultinomialNB's class and
    // feature counts match a refit on it. (The notebook's own numbers differ — not used.)
    slug: 'spam-or-ham-sms-classifier-api',
    title: 'Spam or Ham SMS Classifier API',
    tagline: 'An API that classifies SMS messages as spam or legitimate — 100% precision and 74% recall for spam on 1,115 test messages.',
    description:
      'A text-classification service that labels SMS messages as spam or ham. NLTK preprocessing feeds a TF-IDF vectorizer and a Multinomial Naive Bayes model, served through FastAPI with single and batch endpoints and API-key authentication. A Dockerfile is included for running it in a container.',
    status: 'Completed',
    statusNote: 'Runs locally via Uvicorn; not publicly hosted.',
    visual: 'spam',
    tags: ['Python', 'NLTK', 'Scikit-learn', 'TF-IDF', 'Naive Bayes', 'FastAPI', 'Docker'],
    githubUrl: 'https://github.com/muhammeedd1/Spam-or-Ham-SMS-Classifier-API',
    liveUrl: null,
    facts: [
      { label: 'Dataset', value: '5,572 SMS', note: 'UCI SMS Spam Collection' },
      { label: 'Spam precision', value: '100%', note: 'No legitimate message flagged in 1,115 test messages' },
      { label: 'Spam recall', value: '74%', note: 'About 1 in 4 spam messages missed' },
      { label: 'Accuracy', value: '96.5%', note: 'Held-out 20% split' },
    ],
    problem:
      'Unsolicited SMS — phishing links, fake prizes, premium-rate scams — is a real nuisance, and a classic text-classification problem. Because the data is imbalanced, the aim was a lightweight classifier evaluated on precision and recall rather than accuracy alone, wrapped in a service other applications can call.',
    approach: [
      {
        heading: 'Text preprocessing',
        body: [
          'Messages are cleaned (non-alphabetic characters removed, lower-cased), tokenized with NLTK, stripped of English stop-words and lemmatized with WordNet. The same preprocess() function is imported by both the training script and the API, which prevents training/serving skew.',
        ],
      },
      {
        heading: 'Model',
        body: [
          'The API uses Multinomial Naive Bayes on unigram TF-IDF features (5,870-term vocabulary). It is small and runs on CPU. On the test split it flagged no legitimate message but missed about 1 in 4 spam messages. The vectorizer is fitted on the training split only to avoid leakage.',
        ],
      },
      {
        heading: 'Service design',
        body: [
          'A reproducible train.py writes the model, vectorizer and label encoder as artifacts. The FastAPI service loads them once at startup, validates requests with Pydantic, protects prediction routes with an x-api-key header and reads all configuration from environment variables via pydantic-settings.',
        ],
      },
    ],
    features: [
      'POST /predict for one message and POST /predict/batch for up to 150',
      'Response with label, is_spam flag and confidence',
      'GET /health reporting status, model-loaded flag and version',
      'API-key authentication; secret kept out of the image and repository',
      'Shared preprocessing for training and inference',
      'Slim Python 3.11 Dockerfile with NLTK data baked in and a non-root user',
      'Documented limitations and roadmap in the README',
    ],
    architecture: {
      caption: 'Request lifecycle of the classification service.',
      steps: [
        { title: 'Client request', detail: 'JSON body + x-api-key header' },
        { title: 'Preprocessing', detail: 'clean → tokenize → stop-words → lemmatize' },
        { title: 'TF-IDF + Naive Bayes', detail: 'Sparse features → class probabilities' },
        { title: 'JSON response', detail: 'label · is_spam · confidence' },
      ],
    },
    limitations: [
      'Recall is 74% at the default threshold: about 1 in 4 spam messages in the test set is missed.',
      'English only; modern phishing patterns, URLs and non-English text are out of distribution.',
      'Preprocessing discards digits and symbols, losing signals such as phone numbers and currency.',
      'Single shared API key with no rate limiting; automated tests are on the roadmap.',
    ],
  },
  {
    // Metric: TODO — rule-based, no held-out evaluation in the repo (README §12).
    // Run EVALUATE_ON_BOOT in "esp32 circuit/main.py" and record results there first.
    // "SIC graduation project, team of 4": confirmed by Muhammed (not in the repo).
    slug: 'maintenance-triage-assistant',
    title: 'Maintenance Triage Assistant',
    tagline: 'Turning vibration signals into a prioritised inspection list — my Samsung SIC graduation project.',
    description:
      'My Samsung Innovation Campus graduation project, built in a team of four. A prototype that extracts vibration features from a bearing dataset, compares each reading with a per-machine baseline and sorts readings into NORMAL, OBSERVE and INSPECT. An offline Python pipeline keeps a SQLite inspection queue; a separate simulated ESP32 → MQTT → Node-RED demo replays recorded data to a dashboard.',
    status: 'Prototype',
    statusNote:
      'Offline pipeline works on recorded data. The IoT part is a simulation that replays the dataset — there is no live sensor.',
    visual: 'triage',
    tags: ['Python', 'NumPy', 'Pandas', 'SciPy', 'SQLite', 'MQTT', 'Node-RED', 'ESP32 · MicroPython (Wokwi)'],
    githubUrl: 'https://github.com/muhammeedd1/Maintenance-Triage-Assistant',
    liveUrl: null,
    facts: [
      { label: 'Dataset', value: 'SCA bearings', note: '11 assets, train & test files' },
      { label: 'Features', value: 'RMS · P2P · kurtosis · crest', note: 'RMS is the only one used for decisions' },
      { label: 'Decision', value: 'Rule-based', note: 'No ML model is trained' },
      { label: 'Statuses', value: 'NORMAL · OBSERVE · INSPECT' },
    ],
    problem:
      'Rotating machines produce continuous vibration data that nobody can watch by hand. Alerting on every deviation creates noise; ignoring deviations risks missed faults. The idea was to compare each new reading with what is normal for that specific machine and sensor, and surface only the readings that deserve attention, ranked by urgency.',
    approach: [
      {
        heading: 'Feature extraction',
        body: [
          'extract_features.py reads the SCA bearing dataset (.mat files) with SciPy and computes RMS, peak-to-peak, kurtosis and crest factor for every valid signal, skipping signals that are too short or contain non-finite values.',
        ],
      },
      {
        heading: 'Baselines & triage rules',
        body: [
          'For each asset and sensor, the baseline is the median RMS of healthy training rows. Each reading becomes an RMS ratio against that baseline. The offline triage uses fixed experimental thresholds (1.5 → OBSERVE, 2.0 → INSPECT); a second script calibrates per-asset thresholds from the 95th and 99th percentiles of healthy ratios for the simulated device.',
        ],
      },
      {
        heading: 'Inspection queue',
        body: [
          'queue_manager.py syncs OBSERVE and INSPECT results into a SQLite table ordered by priority and ratio, removes entries that are no longer active, and lets a technician acknowledge an item with their name and a timestamp.',
        ],
      },
      {
        heading: 'Simulated edge-to-dashboard demo',
        body: [
          'A MicroPython ESP32 running in the Wokwi simulator replays recorded test rows once per second, applies the same ratio rule, drives LEDs and a buzzer, and publishes over MQTT to a Node-RED flow with a dashboard, alarm tickets, stale-data detection and acknowledgment.',
        ],
      },
    ],
    features: [
      'Vibration feature extraction from .mat bearing data',
      'Per-asset, per-sensor baselines from healthy reference data',
      'Transparent rule-based triage with priorities',
      'Percentile-based threshold calibration',
      'Offline SQLite inspection queue with acknowledgment',
      'Simulated ESP32 replay publishing JSON over MQTT',
      'Node-RED dashboard with tickets, event history and offline detection',
    ],
    architecture: {
      caption: 'The offline pipeline and the simulated demo share data, but they are not connected to each other.',
      steps: [
        { title: 'SCA .mat files', detail: 'Recorded bearing vibration data' },
        { title: 'Feature extraction', detail: 'RMS · peak-to-peak · kurtosis · crest factor' },
        { title: 'Baseline & rules', detail: 'RMS ratio → NORMAL / OBSERVE / INSPECT' },
        { title: 'Inspection queue', detail: 'SQLite (offline) · Node-RED tickets (simulation)' },
      ],
    },
    limitations: [
      'The IoT demo replays recorded dataset rows; the simulated sensors in the circuit are not read.',
      'Decisions use RMS only, and thresholds are calibrated on the same healthy rows that define the baseline — there is no held-out evaluation of detection accuracy.',
      'Offline and simulated threshold schemes are separate, and the SQLite queue is not synchronised with Node-RED.',
      'Uses a public MQTT broker without authentication. Educational project — not for real safety decisions.',
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
