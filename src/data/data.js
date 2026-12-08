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
  { value: '1.9M ops/sec', label: 'Matching engine benchmark' },
  { value: '58%', label: 'Lower p95 database query latency' },
  { value: '600K+', label: 'Index feeds processed' },
  { value: 'Up to 500', label: 'Conversations audited per execution' },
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
    period: 'Jun 2026 - Present',
    tags: ['Python', 'LangGraph', 'Temporal', 'gRPC', 'AWS Bedrock', 'Claude API', 'Deepgram', 'NeonDB', 'Async Processing', 'Observability'],
    bullets: [
      'Resolved request-routing defects within DevRev\'s Neuron AI engine using Python, LangGraph, Temporal and gRPC, restoring accurate token accounting and cost attribution for extended-thinking model requests.',
      'Strengthened automated LLM security auditing across up to 500 conversations per execution through parallel Claude API requests on AWS Bedrock, exponential-backoff retries and scheduled workflows.',
      'Implemented a latency-aware asynchronous state machine coordinating request dispatch, tool execution and token streaming, eliminating UI flicker during multi-second AI agent interactions.',
      'Co-led backend migration from NeonDB to DevRev\'s internal backend platform and integrated Deepgram speech-to-text and text-to-speech pipelines for real-time bidirectional voice interactions.',
      'Designed and shipped an end-to-end diagnostic pipeline with console and network log capture, presigned artifact uploads, automated ticket creation and session-level trace correlation.',
      'Automated customer usage monitoring, identifying monthly active-user declines exceeding 15% and three-month usage lows while routing actionable alerts through Slack and DevRev tickets.',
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
    github: null,
    bullets: [
      'Engineered a housing compatibility matching application integrating C++, FastAPI, React and Supabase with Gemini Live search.',
      'Generated three matched groups from 50 profiles and validated functionality with 19 automated tests.',
    ],
  },
]

export const projectTags = ['All', 'Backend', 'AI/ML', 'Cloud', 'Systems', 'Full Stack']

export const certifications = [
  { name: 'Google Cloud Computing Foundations', url: 'https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.credly.com%2Fbadges%2F6ea2f0e9-033b-4000-8b78-7fe8ed47b0d7%2Flinked_in_profile&urlhash=TW2b&mt=lmew-yO1Xt8HNQnN78-c0ZILku_uKxDKb-QSYo_IFCNU12e5ChPG17tx7GdAE2xLxBogxrSVldC7zjAJu784xVc4t8I&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BhcNwdQzwTxWN%2FyE9WCOzBA%3D%3D' },
  { name: 'Build a Secure Google Cloud Network', url: 'https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.credly.com%2Fbadges%2F655f32a8-6fd7-43ef-b4e4-5198af447cd2%2Flinked_in_profile&urlhash=8tK0&mt=xWTG4ShjA8Xqi5TzgLFpGmCJMCteaN_a9TWR3x2SyQ4Lao8Rjs5sBDL7Dt2iBJDDGGgy1XfCWBh2nYsFYdggKLQZcXA&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BhcNwdQzwTxWN%2FyE9WCOzBA%3D%3D' },
  { name: 'Data Analytics & Visualization with Power BI', url: 'https://www.linkedin.com/safety/go/?url=https%3A%2F%2Fwww.coursera.org%2Faccount%2Faccomplishments%2Fspecialization%2FRLESE47K36WY&urlhash=BpdS&mt=oNn55Ze-birh7Ns8S1me_Hb3rke27U7dWHkBDBJkr3rYUffRnDgFm2qyz4eS5NT-fJkpjdxm8NTgKhkwsflQJMhvSIM&isSdui=true&lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_certifications_details%3BhcNwdQzwTxWN%2FyE9WCOzBA%3D%3D' },
]

export const projects = [
  {
    title: 'Cloud Resource Lifecycle Manager',
    domains: 'Cloud Engineering · Backend · DevOps',
    stack: 'Python, FastAPI, PostgreSQL, Docker, Prometheus, GitHub Actions',
    metric: '5-min policy cycle',
    github: 'https://github.com/ad-kat/cloud-resource-manager',
    problem: 'A resource governance platform that models the full cloud resource lifecycle, covering provisioning, policy enforcement, cost estimation, configuration-drift detection and infrastructure monitoring.',
    implementation: 'REST APIs with FastAPI and PostgreSQL handle the full resource lifecycle from provisioning to deprovisioning. APScheduler runs lifecycle policies every five minutes with TTL-based transitions and append-only audit trails that are never overwritten. API keys are stored as SHA-256 hashes and enforced through FastAPI dependency injection with per-key revocation.',
    results: '14 Pytest tests integrated into GitHub Actions CI. Prometheus request count and p99 latency histograms exposed at the metrics endpoint. Health-gated Docker startup prevents serving before the database is ready.',
  },
  {
    title: 'Low-Latency Limit Order Book and Matching Engine',
    domains: 'Systems Engineering · FinTech · Backend',
    stack: 'C++20, Python, FastAPI, WebSockets, Docker, GoogleTest',
    metric: '1.9M ops/sec',
    github: 'https://github.com/ad-kat/Limit-order-book-and-Matching-engine',
    problem: 'A C++20 matching engine demonstrating low-latency transaction processing, efficient data structures and thread-safe architecture for financial order matching.',
    implementation: 'Price-time priority matching with hash-indexed linked-list iterators achieves O(1) average-case order cancellation. Shared-mutex synchronization and atomic order-ID generation handle concurrent access safely. An asynchronous FastAPI subprocess bridge streams live order book state over WebSockets to a React dashboard.',
    results: '1.9M operations per second at p50 0.4 microseconds and p95 0.9 microseconds in benchmarks. Six GoogleTest cases cover FIFO ordering, market orders, multilevel fills and cancel-after-fill correctness.',
  },
  {
    title: 'Geospatial Routing Engine',
    domains: 'Algorithms · Backend · Geospatial Computing',
    stack: 'Java 21, StAX XML, GeoJSON, REST APIs, JUnit 5, GitHub Actions',
    metric: '97% fewer nodes with A star',
    github: 'https://github.com/ad-kat/osm-routing-engine',
    problem: 'A routing engine over OpenStreetMap road networks supporting multi-modal navigation, isochrone computation and real-time GeoJSON output.',
    implementation: 'StAX streaming XML parsing builds spatially indexed road graphs with weighted adjacency lists and O(1) nearest-node lookup. A star search with an edge-penalty variant supports k-alternative routes and multi-waypoint chaining. Java 21 virtual threads serve concurrent REST requests across three transportation profiles.',
    results: 'A star explored 97% fewer nodes than Dijkstra while returning identical shortest paths in cross-city benchmarks. 11 JUnit tests covering graph structure, algorithm correctness and GeoJSON output are wired to GitHub Actions CI.',
  },
  {
    title: 'ClinicalContradiction',
    domains: 'AI/ML · Full Stack · Healthcare',
    stack: 'Python, DistilBERT, FastAPI, PostgreSQL, HuggingFace Hub',
    metric: '140 times faster inference',
    github: 'https://github.com/ad-kat/clinical-contradiction-detector',
    problem: 'A clinical NLP system that detects cross-encounter inconsistencies in electronic health records across 145,914 patients and 331,793 notes in MIMIC-IV, accessed under PhysioNet credentialed access.',
    implementation: 'Knowledge distillation on 9,993 note pairs. A rule-based teacher generates labels for a fine-tuned DistilBERT student trained with balanced class weighting and early stopping. INT8 dynamic quantization reduces model size for production inference. FastAPI routes to local quantized weights in development and to the HuggingFace Inference API as a serverless production fallback.',
    results: 'Binary F1 of 0.868 and 3-class macro F1 of 0.856 at 1.5ms per inference, roughly 140 times faster than the Groq Llama-3.3-70b teacher. Model published to HuggingFace Hub with a live interactive dashboard and a classifier info introspection endpoint.',
  },
  {
    title: 'MiceWatch, TCP Congestion Control Study',
    domains: 'Systems Engineering · Networking · Research',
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
