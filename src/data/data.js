export const profile = {
  name: 'Adri Katyayan',
  role: 'Software Engineer | Backend, AI Infrastructure & Cloud Systems | 2027 New Grad',
  tagline: 'I build backend services, AI-powered applications and cloud systems, with a focus on performance, reliability and end-to-end engineering.',
  email: 'adkatyayan@gmail.com',
  phone: '+1 (551) 312-9658',
  linkedin: 'https://www.linkedin.com/in/adri-katyayan/',
  github: 'https://github.com/ad-kat',
  orcid: 'https://orcid.org/0009-0004-9070-3902',
  researchgate: 'https://www.researchgate.net/profile/Adri-Katyayan?ev=hdr_xprf',
  location: 'Stony Brook, New York, United States',
  resumeSDE: '/Resume_Adri_Katyayan_SDE.pdf',
  resumeAI: '/Resume_Adri_Katyayan_AI.pdf',
}

export const engineeringMetrics = [
  { value: '1.9M', unit: 'ops/sec', label: 'Matching engine benchmark' },
  { value: '58%', unit: 'lower', label: 'p95 database query latency' },
  { value: '600K+', unit: 'feeds', label: 'Index feeds processed' },
  { value: '500', unit: 'max', label: 'Conversations audited per execution' },
]

export const education = [
  {
    school: 'Stony Brook University',
    location: 'Stony Brook, NY',
    degree: "Master's in Computer Science",
    period: 'Aug 2025 - May 2027',
  },
  {
    school: 'Manipal Institute of Technology',
    location: 'Udupi, India',
    degree: 'B.Tech, Computer & Communication Engineering · Minor, Computational Intelligence',
    period: 'Oct 2021 - Jul 2025',
  },
]

export const experience = [
  {
    company: 'DevRev',
    role: 'Member of Technical Staff (MTS) Intern',
    location: 'Palo Alto, CA',
    period: 'Jun 2026 - Dec 2026',
    tags: ['Python', 'LangGraph', 'Temporal', 'gRPC', 'AWS Bedrock', 'Claude API', 'Deepgram', 'NeonDB', 'React', 'Next.js', 'TypeScript', 'Observability'],
    bullets: [
      'Debugged and resolved request-routing defects in DevRev\'s Neuron AI engine built on Python, LangGraph, Temporal and gRPC, restoring accurate per-request token accounting and cost tracking for extended-thinking model traffic.',
      'Co-led the backend migration from NeonDB to DevRev\'s internal backend platform, and integrated Deepgram speech-to-text and text-to-speech pipelines to enable 2-way real-time voice interactions.',
      'Hardened an automated security-audit pipeline scanning up to 500 conversations per execution for system-prompt leakage, using batched parallel Claude API calls through AWS Bedrock, exponential-backoff retries and scheduled workflows.',
      'Designed and shipped an end-to-end bug-reporting pipeline capturing console and network logs, with two-step presigned artifact uploads, automated ticket creation and session-based trace correlation through DevRev APIs.',
      'Implemented a latency-aware asynchronous state machine coordinating 3 critical processing phases (request dispatch, tool execution and token streaming), eliminating UI flicker during multi-second agent interactions.',
      'Built a scheduled usage-monitoring service across customer accounts, flagging monthly active-user drops above 15% and three-month lows; routed actionable alerts to Slack and DevRev tickets.',
      'Shipped a public Kilmer Insights page powered by DevRev Q&As with curated Answer and Advice feeds, an archive, and cookie-based unique-visitor tracking that backfills verified email after sign-in.',
      'Engineered an opt-in cross-session AI memory feature (React, Next.js, TypeScript, REST APIs) letting users import, edit and persist context from other AI tools, then share only differential memory with the assistant; integrated auth, input validation and automated tests.',
    ],
  },
  {
    company: 'Stony Brook University',
    role: 'Graduate Teaching Assistant',
    location: 'Stony Brook, NY',
    period: 'Aug 2026 - Present',
    bullets: [
      'TA for CSE 316: Software Development under Prof. Richard McKenna.',
    ],
  },
  {
    company: 'Stony Brook University',
    role: 'Graduate Research Assistant',
    location: 'Stony Brook, NY',
    period: 'Jan 2026 - May 2026',
    tags: ['Python', 'OpenCV', 'MediaPipe', 'Whisper', 'YAMNet', 'FastAPI', 'Multimodal AI'],
    bullets: [
      'Developed a multimodal audio-processing pipeline integrating YAMNet, WebRTC VAD and Whisper, synchronizing acoustic events and transcripts at 0.48-second resolution to analyze response latency, duration and intensity.',
      'Engineered a computer vision pipeline using OpenCV and MediaPipe to calculate eight movement metrics per second, integrating a FastAPI backend and interactive dashboard for research analytics.',
    ],
  },
  {
    company: 'Rystad Energy',
    role: 'Data Analyst Intern, Data Engineering and Automation',
    location: 'Bengaluru, India',
    period: 'Jan 2025 - Jun 2025',
    tags: ['PostgreSQL', 'SQL', 'ETL', 'Web Crawling', 'Data Modeling', 'Performance Optimization'],
    bullets: [
      'Developed 16+ production web crawlers and backend ingestion services processing 600K+ index feeds, reducing data validation errors by 25% through automated quality checks.',
      'Re-architected an Excel-based analytics workflow into a PostgreSQL star-schema warehouse, implementing batch processing and indexing that reduced p95 query latency by 58%, from 900 ms to 380 ms.',
      'Established data-quality metrics, anomaly detection and ingestion health monitoring, performing root-cause analysis of pipeline regressions to maintain data integrity.',
    ],
  },
  {
    company: 'IIT Kanpur, SURGE Research Intern',
    role: 'Research Intern, Software & Data Systems',
    location: 'Kanpur, India',
    period: 'May 2024 - Jul 2024',
    tags: ['Kotlin', 'Android', 'Django', 'REST APIs', 'Retrofit', 'OkHttp', 'Authentication'],
    bullets: [
      'Redesigned a Kotlin Android application on a Django backend, integrating four REST APIs through Retrofit and OkHttp with token-based authentication across five workflows: energy monitoring, solar tracking, billing, accounts and payments.',
    ],
  },
  {
    company: 'Technosys Pvt. Ltd',
    role: 'Software Development Engineer Intern',
    location: 'Lucknow, India',
    period: 'Jun 2023 - Jul 2023',
    tags: ['C#', '.NET Framework', 'ASP.NET MVC 5', 'MS SQL Server', 'GitHub Actions', 'CI/CD'],
    bullets: [
      'Built backend modules for Mission Prerna, a statewide K-12 web platform serving millions of users, using Java and C# MVC with MS SQL Server.',
      'Designed server-side business logic, REST APIs, and database-backed features end to end.',
      'Worked within an Agile team through code reviews, iterative releases, and issue tracking; wrote unit tests across deployment cycles.',
    ],
  },
]

export const hackathons = [
  {
    title: 'SceneTrace',
    event: 'VAST Builders Challenge',
    domains: 'Full Stack · Video Retrieval · AI Applications',
    description: 'A video search application that retrieves indexed traffic footage and replays matching recordings in the browser.',
    stack: 'React · FastAPI · VAST VSS',
    github: 'https://github.com/ad-kat/scenetrace',
    bullets: [
      'Built a video search application that retrieves indexed traffic footage and replays matching recordings in the browser.',
      'Integrated a React frontend and FastAPI backend with the VAST VSS platform for an end-to-end search-to-playback workflow.',
      'Validated backend functionality with 26 passing automated tests.',
    ],
  },
  {
    title: 'FairSplit',
    event: 'Google DeepMind Hackathon',
    domains: 'AI Applications · Matching Algorithms · Full Stack',
    description: 'A housing compatibility matching application that generates matched groups from applicant profiles using Gemini Live search.',
    stack: 'C++ · FastAPI · React · Supabase · Gemini Live',
    github: 'https://github.com/ad-kat/Limit-order-book-and-Matching-engine/tree/fairsplit',
    bullets: [
      'Engineered a housing compatibility matching application integrating C++, FastAPI, React and Supabase with Gemini Live search.',
      'Generated three matched groups from 50 profiles and validated functionality with 19 automated tests.',
    ],
  },
]

export const projectTags = ['All', 'Backend', 'AI/ML', 'Cloud', 'Systems', 'Full Stack']

export const certifications = [
  { name: 'Google Cloud Computing Foundations', url: 'https://www.credly.com/badges/6ea2f0e9-033b-4000-8b78-7fe8ed47b0d7/linked_in_profile' },
  { name: 'Build a Secure Google Cloud Network', url: 'https://www.credly.com/badges/655f32a8-6fd7-43ef-b4e4-5198af447cd2/linked_in_profile' },
  { name: 'Data Analytics & Visualization with Power BI', url: 'https://www.coursera.org/account/accomplishments/specialization/RLESE47K36WY' },
]

export const projects = [
  {
    title: 'Cloud Resource Lifecycle Manager',
    domains: 'Cloud Engineering · Backend · DevOps',
    tags: ['Cloud', 'Backend'],
    stack: 'Python, FastAPI, SQLAlchemy, SQLite / PostgreSQL, Docker, APScheduler, Prometheus, Pytest, GitHub Actions',
    metric: '5-min policy cycle',
    github: 'https://github.com/ad-kat/cloud-resource-manager',
    live: 'https://cloud-resource-manager-n2f4.onrender.com',
    problem: 'A resource governance platform that models the cloud resource lifecycle: provisioning, TTL-based policy enforcement, cost estimation and forecasting, budget alerts and monitoring. This is a management-plane simulation. It tracks representations of resources in a database and does not create real infrastructure through cloud provider APIs.',
    implementation: 'FastAPI REST APIs (17 endpoints) drive a four-state lifecycle state machine. APScheduler enforces TTL policies every five minutes and every transition is written to an append-only audit table. Write endpoints require JWT bearer tokens issued from service-account credentials stored as SHA-256 hashes. Live Azure Retail Pricing data feeds cost estimates.',
    results: 'Prometheus request and latency metrics, health-gated Docker startup, a Pytest suite in GitHub Actions CI, a Locust load-test script, and a public demo with a Chart.js dashboard.',
    caseStudy: {
      video: '/case-studies/cloud/demo.mp4',
      poster: '/case-studies/cloud/demo.jpg',
      gif: '/case-studies/cloud/demo.gif',
      videoAlt: 'Screen recording: authenticating with a JWT, creating resources and watching the live dashboard update.',
      diagrams: [
        { src: '/case-studies/cloud/architecture.svg', alt: 'Architecture diagram: a browser calls FastAPI, which contains routers, APScheduler, a pricing cache and Prometheus metrics, and connects to SQLite, the Azure Retail Pricing API and Prometheus.', caption: 'System architecture' },
        { src: '/case-studies/cloud/lifecycle.svg', alt: 'State machine diagram of the resource lifecycle: provisioning, active, stopped and deprovisioned.', caption: 'Resource lifecycle state machine' },
      ],
      decisions: [
        ['SQLite by default, Postgres supported', 'No external database for local development or free-tier hosting. Switching to Postgres is a DATABASE_URL change.'],
        ['Azure Retail Pricing API over AWS', 'The Azure API is public, needs no account and returns small filtered JSON. The AWS pricing file can exceed 500 MB.'],
        ['APScheduler over cron', 'The whole app deploys as one container. The trade-off is that TTL enforcement only runs while the API is up; a managed scheduler would fix that in production.'],
        ['NumPy linear regression for forecasting', 'A straight-line fit gives 7, 30 and 90-day projections without a heavy ML dependency.'],
      ],
      methodology: 'Tests use a separate SQLite database that is recreated before every test. Load testing uses Locust against the deployed demo.',
      limitations: [
        'Management plane only: no real provisioning through Boto3 or the Azure SDK.',
        'No role-based access control, and registration is open: any valid JWT has full write access.',
        'TTL enforcement depends on the API process being online; SQLite can hit write-lock contention under load.',
        'The demo host has an ephemeral disk, so seed data is recreated after each restart.',
      ],
    },
  },
  {
    title: 'Low-Latency Limit Order Book and Matching Engine',
    domains: 'Systems Engineering · FinTech · Backend',
    tags: ['Systems', 'Backend', 'Full Stack'],
    stack: 'C++20, Python, FastAPI, WebSockets, React, Docker, GoogleTest',
    metric: '1.9M ops/sec',
    github: 'https://github.com/ad-kat/Limit-order-book-and-Matching-engine',
    live: 'https://lob-matching-engine.vercel.app',
    problem: 'A C++20 price-time priority matching engine demonstrating low-latency order processing, efficient data structures and thread-safe design. The FastAPI bridge, React dashboard and synthetic market feed are demonstration infrastructure around the engine.',
    implementation: 'Hash-indexed linked-list iterators give O(1) average-case cancellation. Price levels live in ordered maps, and a shared mutex allows concurrent best-bid and best-ask reads. An asynchronous FastAPI subprocess bridge serializes commands and streams book and trade events over WebSockets.',
    results: '1.9M operations/sec at p50 0.4 microseconds and p95 0.9 microseconds on a 1,000,000-operation seeded workload. Six GoogleTest cases cover FIFO priority, market orders, multilevel fills and cancel-after-fill.',
    caseStudy: {
      video: '/case-studies/lob/demo.mp4',
      poster: '/case-studies/lob/demo.jpg',
      gif: '/case-studies/lob/demo.gif',
      videoAlt: 'Screen recording of the live order book dashboard showing trades and book updates streaming in.',
      diagrams: [
        { src: '/case-studies/lob/architecture.png', alt: 'System architecture: synthetic order flow from Yahoo Finance bars feeds a FastAPI server, which talks over stdin and stdout to the C++ order book and broadcasts events over WebSocket to a React dashboard.', caption: 'System architecture' },
      ],
      decisions: [
        ['O(1) cancellation', 'Each resting order is indexed in an unordered_map of iterators into a std::list, so a cancel is a lookup plus erase that does not invalidate other iterators. A deque cannot offer that.'],
        ['Ordered map for price levels', 'Best bid and ask sit at begin() with no manual sorting. Level insertion and removal cost O(log P), a deliberate trade-off that keeps the design easy to inspect.'],
        ['Shared mutex, not lock-free', 'Reads can run concurrently; matching, insertion and cancellation take an exclusive lock. The engine is thread-safe, not a parallel matching engine.'],
      ],
      methodology: 'Benchmark: 1,000,000 operations, 70% limit / 20% cancel / 10% market, prices 95 to 105, quantities 1 to 10, RNG seed 42, latency sampled every 1,000th operation. Built with GCC 13.3, CMake 3.28, C++20, -O3. The CPU model was not pinned, so rerun on target hardware for authoritative numbers. p99 is not reported because the sample is too small.',
      limitations: [
        'Market data is real Yahoo Finance 1-minute OHLCV bars converted into synthetic order flow. It is not an ITCH or Level-2 feed.',
        'No persistence, amend/replace, IOC/FOK, stop orders or auction phases.',
        'All writes are serialized, so this is not a horizontally parallel engine.',
      ],
    },
  },
  {
    title: 'Geospatial Routing Engine',
    domains: 'Algorithms · Backend · Geospatial Computing',
    tags: ['Backend', 'Systems'],
    stack: 'Java 21, StAX XML, GeoJSON, REST APIs, JUnit 5, GitHub Actions',
    metric: '2.1x to 4.3x fewer nodes with A*',
    github: 'https://github.com/ad-kat/osm-routing-engine',
    problem: 'A city-scale routing engine built on raw OpenStreetMap data. It parses OSM XML into a directed road graph, respects one-way roads and supported turn restrictions, and serves driving, walking and cycling routes as GeoJSON.',
    implementation: 'StAX streaming parsing builds the graph with weighted adjacency lists and a spatial grid for coordinate snapping. Dijkstra and an A* search with an admissible haversine heuristic power point-to-point routes, three alternative routes, multi-waypoint chaining and isochrones. A Java 21 virtual-thread server handles concurrent REST requests.',
    results: 'On 100 seeded random pairs per profile in London and Manhattan, A* explored 2.1x to 4.3x fewer nodes and ran 1.3x to 2.8x faster, with identical route cost on all 600 pairs. The cost check also caught a real A* turn-restriction bug, now covered by a regression test. JUnit 5 tests run in GitHub Actions CI.',
    caseStudy: {
      video: '/case-studies/routing/demo.mp4',
      poster: '/case-studies/routing/demo.jpg',
      gif: '/case-studies/routing/demo.gif',
      videoAlt: 'Screen recording: routing in London and Manhattan, switching profile and algorithm, three alternative routes and an isochrone.',
      diagrams: [],
      decisions: [
        ['Stream, do not build a DOM', 'StAX reads one element at a time in three passes (nodes, ways, relations), so a 242 MB extract does not need the whole XML tree in memory.'],
        ['Optimize travel time, not distance', 'Edge cost comes from per-road-type speed tables for each travel profile.'],
        ['Admissible A* heuristic', 'Haversine distance divided by the profile maximum speed never overestimates, which preserves optimality. It is weak for driving (120 km/h), which is why the driving gain is smallest.'],
        ['Turn restrictions inside the search', 'Checking restrictions during search exposed a stale priority-queue entry that let A* take an illegal turn on 4 of 300 Manhattan routes.'],
      ],
      methodology: 'Central London (64,844 nodes, 113,656 directed edges) and Manhattan (51,848 nodes, 73,725 edges), extracted from OpenStreetMap through the Overpass API. 100 random origin-destination pairs per profile and city, at least 2 km apart, seed 42, same pairs for both algorithms, after JIT warm-up. Absolute milliseconds vary between runs, so compare ratios.',
      limitations: [
        'Only no_* turn restrictions with a single via node are applied, and isochrones ignore them.',
        'Travel times use fixed speed tables, not maxspeed tags or traffic.',
        'The graph is held in memory in HashMaps, which suits a city but not a country. No preprocessing such as contraction hierarchies.',
        'Walking and cycling follow roads only; footways and paths are not in the graph.',
      ],
    },
  },
  {
    title: 'ClinicalContradiction',
    domains: 'AI/ML · Full Stack · Healthcare',
    tags: ['AI/ML', 'Full Stack', 'Backend'],
    stack: 'Python, PyTorch, DistilBERT, FastAPI, PostgreSQL, HuggingFace Hub, Docker',
    metric: 'F1 0.868, ~140x faster than LLM',
    github: 'https://github.com/ad-kat/clinical-contradiction-detector',
    live: 'https://clinical-contradiction-detector.onrender.com/dashboard',
    problem: 'A research prototype that flags contradictions across a patient\'s hospital notes, such as a drug prescribed despite a documented allergy or a chronic diagnosis marked resolved. Built on MIMIC-IV (145K patients, 331K notes) under PhysioNet credentialed access. It is not a clinically validated tool.',
    implementation: 'A rule-based teacher pipeline labels consecutive note pairs, and a DistilBERT student is fine-tuned on 9,993 examples with class-weighted loss. The student acts as a fast gate in front of LLM fact extraction (Groq, Qwen3-27b), so only pairs that clear the gate reach the LLM. Splits are by patient to prevent leakage. FastAPI and PostgreSQL serve the results and the model is published on HuggingFace Hub.',
    results: 'On 1,111 held-out pairs: binary F1 0.868 and 3-class macro F1 0.856 at 1.5 ms per pair on a local GPU, about 140x faster than the Qwen3-27b baseline. These scores measure agreement with the rule-based teacher, not clinician-labelled ground truth.',
    caseStudy: {
      video: '/case-studies/clinical/demo.mp4',
      poster: '/case-studies/clinical/demo.jpg',
      gif: '/case-studies/clinical/demo.gif',
      videoAlt: 'Screen recording of the dashboard analysing synthetic patients and showing flagged contradictions.',
      diagrams: [
        { src: '/case-studies/clinical/system_architecture.png', alt: 'System architecture of ClinicalContradiction: data pipeline, classifier gate, extraction, detectors, API and dashboard.', caption: 'System architecture' },
        { src: '/case-studies/clinical/pipeline_diagram.png', alt: 'Four-stage pipeline: classifier gate, LLM extraction, rule-based detectors and severity scoring.', caption: 'Four-stage detection pipeline' },
        { src: '/case-studies/clinical/confusion_matrix_binary.png', alt: 'Confusion matrix for the binary contradiction classifier on the validation set.', caption: 'Binary confusion matrix' },
        { src: '/case-studies/clinical/confusion_matrix_type.png', alt: 'Confusion matrix for the three-class contradiction type classifier on the validation set.', caption: 'Type confusion matrix' },
      ],
      decisions: [
        ['Distill into a gate', 'The student screens every note pair so most never reach the slow LLM stage. That is what makes the speedup real in production.'],
        ['Model selection', 'Flan-T5-small with LoRA collapsed to predicting "none" (F1 0.000) and fp16 produced NaN loss. DistilBERT was stable in fp16 and trained in about 100 minutes on a GTX 1650 Ti.'],
        ['Leakage prevention', 'Data is split by patient before note pairs are formed, and the under-represented diagnosis-drift class was augmented (type F1 improved from 0.629 to 0.856).'],
      ],
      methodology: 'Training set 9,993 examples, validation set 1,111 (10%, stratified, seed 42), drawn from 11,104 examples derived from MIMIC-IV v3.1. Latency was measured on a GTX 1650 Ti; CPU inference is roughly 15 to 30 ms per pair. Metrics regenerate with scripts/evaluate_classifier.py.',
      limitations: [
        'Labels come from the rule-based teacher, so F1 is agreement with the teacher. Clinician validation has not been done.',
        'The public demo uses fully synthetic patients and runs the rule-based pipeline only, because the free tier cannot load the 268 MB model.',
        'Weakest class is diagnosis drift (F1 0.75). Drug-class coverage is a hand-built list, not RxNorm or DrugBank.',
      ],
    },
  },
  {
    title: 'MiceWatch, TCP Congestion Control Study',
    domains: 'Systems Engineering · Networking · Research',
    tags: ['Systems'],
    stack: 'Python, Rust, Mininet, Linux Kernel C',
    metric: '27-config sweep grid',
    github: 'https://github.com/ad-kat/BBR-congestion-control-study',
    problem: 'A reproducible experimental study characterizing BBR congestion control short-flow latency penalty under mixed workloads, extending Cao et al. (IMC 2019).',
    implementation: 'A Rust CLI orchestrates Mininet experiments using a two-level tc qdisc stack of HTB and netem for precise bandwidth, delay and buffer enforcement. Three custom Linux kernel modules are compiled and loaded to sweep pacing-gain variants across a 27-configuration grid.',
    results: 'Full sweep across 27 configurations with per-phase figures committed to the repository. A self-contained HTML report generator with vanilla JS and Canvas charts produces results with zero external dependencies.',
  },
]

export const publications = [
  {
    title: 'Does customized smartphone application perform better than advanced hearing aids? A pilot study',
    venue: 'Indian Journal of Otolaryngology and Head & Neck Surgery (Springer)',
    date: 'Jun 2026',
    doi: 'https://doi.org/10.1007/s12070-026-06705-3',
    contribution: 'Configured and operated the Q+ hearing augmentation app for all 42 patients, including frequency-specific gain tuning across three output modes (Heavy, Flat, Sharp). Led patient onboarding, explaining noise reduction and speech enhancement controls to non-technical users. Assisted the lead audiologist in conducting clinical assessments and helped run statistical analysis (Spearman rank correlation, Chi-square with Yates correction) on the patient dataset.',
    summary:
      'Prospective pilot study (42 patients) comparing a smartphone hearing-amplification app against premium digital hearing aids. App demonstrated statistically significant superior performance across nearly all satisfaction parameters, with 75% of participants rating it superior to their existing hearing aid. Establishes a sub-$5 scalable alternative to devices costing up to $10,000.',
  },
  {
    title: 'Augmenting Community Diagnosis of Safe Ear Disease Through Tele-Myringoscopy with Borescope Using AI/ML Techniques',
    venue: 'Indian Journal of Otolaryngology and Head & Neck Surgery (Springer)',
    date: 'Apr 2023',
    doi: 'https://doi.org/10.1007/s12070-023-03769-3',
    contribution: 'First author. Contributed to dataset preparation and augmentation (115 raw images expanded to 455), and to evaluation of three CNN architectures (VGG19, Inception-Net-v4, Modified VGG19 with batch normalization) trained for 50 epochs using binary cross-entropy loss and SGD. Analyzed model performance via confusion matrices and accuracy curves. The best model achieved 85% training accuracy; test accuracy was approximately 50%, exposing image quality and sample size as the core limiting factors.',
    summary:
      'Used a low-cost borescope-and-smartphone rig to capture 115 tympanic-membrane images remotely during COVID, then benchmarked three CNN architectures (VGG19, Inception-v4, Modified VGG19 with batch normalization) to automatically flag central eardrum perforations. Best model reached 85% training accuracy.',
  },
  {
    title: "Enhancing India's Healthcare During COVID Era: Role of Artificial Intelligence and Algorithms",
    venue: 'Indian Journal of Otolaryngology and Head & Neck Surgery (Springer)',
    date: 'Oct 2022',
    doi: 'https://doi.org/10.1007/s12070-020-02101-7',
    contribution: 'Co-authored this peer-reviewed perspective, contributing to the AI and computer algorithm sections and manuscript writing. Analyzed the design properties of algorithm-based triage systems (standardization, remote deployment, non-expert operation) and the case for AI-assisted differential diagnosis in low-resource clinical environments.',
    summary:
      'Commentary proposing algorithm-based patient assessment and AI-assisted diagnosis as scalable tools to ease doctor-patient ratio strain and enable safer, remote screening across India during the pandemic.',
  },
  {
    title: 'Validation of App-Based Hearing Assessment (H3 Hearing Test) Through Smartphone: Preliminary Trends',
    venue: 'Hearing, Balance and Communication (Taylor and Francis)',
    date: 'Aug 2022',
    doi: 'https://doi.org/10.1080/21695717.2022.2102726',
    contribution: 'Lead author. Selected the H3 Hearing Test from 24 candidate apps using a structured evaluation framework. Designed the validation study methodology, collected data across 44 patients at 7 frequencies, and ran Pearson and Spearman correlation analysis plus paired-sample t-tests comparing app thresholds against PTA. Identified hardware calibration failure modes (non-standardized smartphone volume, earphone fit variance, ambient noise) and translated these into concrete software and hardware improvement recommendations.',
    summary:
      'Compared a smartphone hearing-test app against gold-standard pure-tone audiometry across 44 patients and 7 frequencies. Found significant correlation but device calibration inconsistencies, informing hardware-standardization recommendations for tele-audiology apps.',
  },
  {
    title: 'Internet-Based Hearing Assessment During COVID Era in Indian Population: Practical and Safe Option',
    venue: 'Indian Journal of Otolaryngology and Head & Neck Surgery (Springer)',
    date: 'Jan 2022',
    doi: 'https://doi.org/10.1007/s12070-020-02198-w',
    contribution: 'Built the core of the web-based hearing test application using C# and Razor (ASP.NET MVC): implemented frequency-specific tone generation and audio playback at clinical test frequencies, and built the response capture flow that recorded patient threshold inputs. Also contributed to the literature review and report writing. The study evaluated this internet-delivered pure-tone system as a remote substitute for clinical PTA, surfacing internet latency as a primary reliability constraint in asymmetric hearing loss cases.',
    summary:
      'Pilot study validating a web-based hearing test against clinical pure-tone audiometry on 20 patients. Reliably screened symmetrical hearing loss remotely, supporting safe at-home screening during lockdowns.',
  },
]

export const skillGroups = [
  {
    label: 'Programming Languages',
    items: ['Python', 'C++', 'C', 'Java', 'Rust', 'SQL', 'TypeScript', 'JavaScript', 'C#', 'Kotlin'],
  },
  {
    label: 'Backend & APIs',
    items: ['FastAPI', 'Django', 'ASP.NET MVC', 'REST APIs', 'gRPC', 'WebSockets', 'SQLAlchemy', 'Asynchronous Processing'],
  },
  {
    label: 'AI & Agent Infrastructure',
    items: ['LangGraph', 'Temporal', 'Claude API', 'AWS Bedrock', 'Gemini Live', 'Deepgram', 'Token & Cost Tracking'],
  },
  {
    label: 'Machine Learning & Multimodal',
    items: ['PyTorch', 'HuggingFace Transformers', 'Knowledge Distillation', 'Model Quantization', 'Whisper', 'YAMNet', 'WebRTC VAD', 'OpenCV', 'MediaPipe', 'Computer Vision', 'Speech Processing'],
  },
  {
    label: 'Databases & Data Engineering',
    items: ['PostgreSQL', 'MySQL', 'MS SQL Server', 'SQLite', 'NeonDB', 'Supabase', 'ETL', 'Star Schema', 'Indexing', 'Web Crawling'],
  },
  {
    label: 'Cloud & DevOps',
    items: ['AWS (EC2 · S3 · RDS · Bedrock)', 'Docker', 'Docker Compose', 'GitHub Actions', 'CI/CD', 'Linux', 'Shell Scripting'],
  },
  {
    label: 'Systems Engineering',
    items: ['Concurrency', 'Data Structures & Algorithms', 'System Design', 'Object-Oriented Design', 'Performance Optimization', 'Linux Kernel Modules', 'Mininet'],
  },
  {
    label: 'Testing & Observability',
    items: ['Pytest', 'JUnit 5', 'GoogleTest', 'Prometheus', 'Automated Testing', 'Root-Cause Analysis'],
  },
  {
    label: 'Frontend & Mobile',
    items: ['React', 'Android', 'Retrofit', 'OkHttp'],
  },
]
