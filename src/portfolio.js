const greeting = {
  username: "Sadiq Hasan",
  logoInitials: "SH",
  location: "Pune, India",
  role: "AI & Agentic Engineer",
  pitch: "I build backends, integrations and agents that hold up in production.",
  status: "Open to full-time roles and contract work",
  title: "AI & Agentic Engineer building backends, integrations and agents that hold up in production.",
  headline: ["AI & Agentic Engineer", "building backends and", "agents that hold up in", "production."],
  intro:
    "I'm a software engineer at Vsynergize AI in Pune, building backend services, REST APIs and third-party integrations in Python, plus the voice and RAG agents on top of them.",
  resumeLink: "/resume.pdf"
};

const socialMediaLinks = {
  github: "https://github.com/sadiq1402",
  linkedin: "https://www.linkedin.com/in/sadiq-hasan-in",
  website: "https://sadiq-ai.me",
  gmail: "eth.sadiq@gmail.com",
  phone: "+91 85538 09556"
};

const about = {
  lead:
    "I'm a software engineer in Pune building backend services, REST APIs and third-party integrations in Python, with TypeScript project experience.",
  highlight: "backend services, REST APIs and third-party integrations",
  paragraphs: [
    "I've integrated Razorpay, Stripe, Plivo and LiveKit, backed by automated testing. I'm most interested in reliable data infrastructure that runs unattended.",
    "At Vsynergize AI that includes voice agents: SIP trunking, inbound and outbound calling, call transfers and DTMF on top of Plivo and LiveKit, with RAG-grounded answers and Langfuse tracing on every agent turn.",
    "Before this I was a backend developer at the SKY Foundation and a Generative AI research intern at Annam AI, IIT Ropar. I did my BSc in Data Science at IIT Madras."
  ],
  proof: [
    {value: "1000+", unit: "concurrent interactions on enterprise agents"},
    {value: "500+", unit: "REST endpoints in one LMS backend"},
    {value: "2,100+", unit: "automated tests on that backend"},
    {value: "400+", unit: "tests on the calling platform"}
  ]
};

// local date, so the download name changes each day without a rebuild
const resumeFileName = () => {
  const d = new Date();
  const pad = n => String(n).padStart(2, "0");
  return `md_sadiq_hasan_ansari_resume_${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.pdf`;
};

const skillCategories = [
  {
    category: "Voice & Telephony",
    skills: [
      "SIP",
      "SIP Trunking",
      "Inbound & Outbound Calling",
      "Call Transfers",
      "DTMF",
      "Plivo",
      "LiveKit",
      "Ultravox",
      "AssemblyAI",
      "Deepgram",
      "ElevenLabs",
      "Sarvam AI",
      "Twilio"
    ]
  },
  {
    category: "Generative AI & LLMs",
    skills: [
      "LLM Integration",
      "Prompt Engineering",
      "RAG",
      "Multi-Provider LLM Orchestration",
      "LangChain",
      "OpenAI API",
      "AWS Bedrock",
      "Conversational AI",
      "AI Agents & Chatbots",
      "Agentic Workflows",
      "Workflow Automation",
      "Multi-Agent Handoff",
      "Model Context Protocol (MCP)",
      "Strands Agents SDK",
      "Voice AI"
    ]
  },
  {
    category: "Backend & APIs",
    skills: ["Python", "FastAPI", "Node.js", "Express.js", "REST APIs", "WebSockets", "Microservices", "SQLAlchemy", "Alembic", "Razorpay", "Stripe", "Zoho CRM"]
  },
  {
    category: "Auth & Identity",
    skills: ["AWS Cognito", "JWT", "OAuth", "Role-Based Access Control"]
  },
  {
    category: "Cloud & MLOps",
    skills: ["AWS Lambda", "API Gateway", "SQS", "S3", "ECS", "CodeBuild", "CodeDeploy", "CodePipeline", "Serverless Architecture", "Docker", "CI/CD", "Model Deployment"]
  },
  {
    category: "Observability",
    skills: ["Langfuse", "OpenTelemetry", "Sentry", "LLM Tracing", "Token & Cost Monitoring", "Latency Monitoring"]
  },
  {
    category: "LLM Evaluation",
    skills: ["Golden Datasets", "Error Analysis", "Offline & Online Evals"]
  },
  {
    category: "Languages",
    skills: ["Python", "JavaScript", "TypeScript", "SQL"]
  },
  {
    category: "Databases & Tools",
    skills: ["PostgreSQL", "MongoDB", "Redis", "SQLite", "Vector Databases", "Qdrant", "Git", "GitHub", "Linux"]
  },
  {
    category: "Machine Learning",
    skills: ["Scikit-learn", "TensorFlow", "Pandas", "NumPy", "Feature Engineering", "Supervised & Unsupervised Learning"]
  }
];

const educationInfo = {
  schoolName: "Indian Institute of Technology, Madras",
  subHeader: "Bachelor of Science in Data Science",
  duration: "Sept 2022 – March 2026",
  note:
    "Coursework: Deep Learning, Machine Learning, Data Visualization, Managerial Economics. CGPA: 7.11/10"
};

const experience = [
  {
    role: "AI Engineer",
    company: "Vsynergize AI",
    dateLoc: "Aug 2025 – Present · Remote",
    bullets: [
      "Lead backend development of a multi-role EdTech LMS platform (FastAPI, PostgreSQL, AWS Lambda): 500+ REST endpoints, 90K+ lines of Python, 5 user roles, 2,100+ automated tests.",
      "Integrated Razorpay and Stripe subscription billing into the LMS platform.",
      "Architect REST APIs and event-driven microservices with FastAPI, AWS Lambda, API Gateway, SQS and Redis for fault-tolerant, real-time processing.",
      "Built core AI and the SIP layer of a calling platform integrating Plivo and LiveKit: SIP trunking, inbound/outbound agents, DTMF transfers, multi-agent handoff; 400+ tests.",
      "Engineered an Insurance Claim Status AI Agent that retrieves insurer data and generates structured summaries to automate customer interactions.",
      "Build and deploy LLM-powered agents in Python for enterprise workflows, serving 1000+ concurrent interactions at low latency.",
      "Develop retrieval-and-summarization pipelines on AWS Bedrock for transcript intelligence and structured summaries."
    ],
    tags: ["Python", "FastAPI", "PostgreSQL", "AWS Lambda", "SIP", "LiveKit", "AWS Bedrock"]
  },
  {
    role: "Generative AI Research Intern",
    company: "Annam AI, IIT Ropar",
    dateLoc: "May 2025 – July 2025",
    bullets: [
      "Built PRAGATI-AI, helping farmers improve crop yield through pollination monitoring, in Python (Scikit-learn, TensorFlow).",
      "Owned data preprocessing, model development, evaluation and research documentation."
    ],
    tags: ["Python", "Scikit-learn", "TensorFlow"]
  },
  {
    role: "Backend Developer",
    company: "Scientific Knowledge For Youth Foundation (SKY)",
    dateLoc: "Nov 2024 – May 2025 · Remote",
    bullets: [
      "Developed and maintained the production backend infrastructure on AWS, ensuring reliable deployment, scalability and low-latency performance for core application services.",
      "Designed and built a Retrieval-Augmented Generation (RAG) customer-facing chatbot to automate user inquiries, with document ingestion, semantic retrieval and LLM-powered, context-grounded responses.",
      "Engineered and maintained RESTful APIs powering platform features and internal workflows, with structured validation and error handling.",
      "Contributed to end-to-end data migration, writing scripts and validation checks to safely transfer and normalize legacy datasets into production databases."
    ],
    tags: ["AWS", "RAG", "REST APIs", "Data migration"]
  }
];

const featuredProject = {
  year: "2025",
  status: "In production",
  name: "AI calling platform: voice agents that hand off mid-call",
  highlight: "hand off",
  context: "SIP · Plivo · LiveKit",
  description:
    "A browser-based calling platform with real-time AI pipelines, built at Vsynergize AI. 90K+ lines of code and 400+ automated tests.",
  case: [
    {
      label: "Problem",
      text: "Teams needed inbound and outbound calls handled by agents that stay on topic and pass hard cases on cleanly."
    },
    {
      label: "Built",
      text: "Voice agents over SIP trunks, multi-agent handoff, call transfers with DTMF, a RAG copilot that coaches human agents, and AI-scored LinkedIn sourcing."
    },
    {
      label: "Result",
      text: "Any number of configurable campaigns. Every agent turn and post-call analysis traced in one Langfuse and OpenTelemetry session."
    }
  ]
};

// illustrative timings, shown as an example rather than a recording
const callTrace = [
  {t: "0.00s", tag: "SIP", text: "INVITE received, 200 OK, call answered", ms: "0 ms"},
  {t: "0.12s", tag: "LiveKit", text: "audio bridged into the agent room", ms: "+120 ms"},
  {t: "1.40s", tag: "STT", text: "\"Where is my refund?\"", ms: "+310 ms"},
  {t: "1.90s", tag: "Handoff", text: "intake agent to billing agent", ms: "+90 ms"},
  {t: "2.60s", tag: "RAG", text: "3 sources retrieved, top score 0.91", ms: "+112 ms"},
  {t: "3.40s", tag: "TTS", text: "first audio back to the caller", ms: "+240 ms"},
  {t: "9.80s", tag: "DTMF", text: "caller presses 0, transfer to a human agent", ms: "done"}
];

const projects = [
  {
    idx: "01",
    year: "2025",
    status: "Production",
    name: "Enterprise AI Agents",
    when: "Production",
    tagline: "Multi-provider LLM orchestration for Vsynergize AI",
    summary:
      "Production Generative AI agents for enterprise workflows. Prompt engineering and multi-provider LLM orchestration tuned for accuracy, tone and reliability.",
    description:
      "Production-grade Generative AI agents in Python for enterprise workflows — prompt engineering and multi-provider LLM orchestration tuned for accuracy, tone and reliability.",
    tags: ["Python", "FastAPI", "AWS Bedrock"],
    link: null
  },
  {
    idx: "02",
    year: "2025",
    status: "Production",
    name: "AI Calling Platform",
    when: "Production",
    tagline: "Browser-based voice calling with real-time AI pipelines",
    featured: true,
    description:
      "Built core AI features for a browser-based calling platform — outbound and inbound voice agents over SIP trunks (real-time STT → LLM → TTS), with call transfers and DTMF handling, supporting any number of configurable campaigns, with multi-agent handoff that routes complex sub-tasks to specialized agents mid-call. Plus a live AI call copilot that coaches human agents with RAG-grounded, citation-backed suggestions, call transcription and sentiment analysis, and AI-scored LinkedIn lead sourcing. LLM observability through self-hosted Langfuse and OpenTelemetry traces each call's agent turns and post-call analysis in one session. 90K+ lines of code, 400+ automated tests.",
    tags: ["SIP", "LiveKit", "Plivo", "AWS Bedrock", "RAG", "Langfuse"],
    link: null
  },
  {
    idx: "03",
    year: "2025",
    status: "Production",
    name: "Multi-Role EdTech LMS Platform",
    when: "Production",
    tagline: "Backend lead on a production learning management system",
    summary:
      "Backend lead for Admins, Faculty, Students and Parents. 500+ REST endpoints, Razorpay and Stripe billing with verified webhooks, 2,100+ automated tests, serverless on AWS Lambda.",
    description:
      "Led backend development of a multi-role learning platform serving Admins, Faculty, Students and Parents — 500+ REST endpoints across 90K+ lines of async Python, with dual-gateway subscription billing (Razorpay and Stripe, webhook-verified) and 2,100+ automated tests, deployed serverless on AWS Lambda.",
    tags: ["FastAPI", "PostgreSQL", "AWS Lambda", "LangChain"],
    link: null
  },
  {
    idx: "04",
    year: "2025",
    status: "Production",
    name: "Insurance Claim Status Agent",
    when: "Production",
    tagline: "Structured LLM summaries via AWS Bedrock",
    summary:
      "Retrieves insurer data and writes structured LLM summaries to automate customer interactions.",
    description:
      "An agent that retrieves insurer data and generates structured, LLM-driven summaries to automate customer interactions.",
    tags: ["AWS Bedrock", "RAG", "Lambda"],
    link: null
  },
  {
    idx: "05",
    year: "2025",
    status: "Research — Annam AI, IIT Ropar",
    name: "PRAGATI-AI",
    when: "Research",
    tagline: "Generative AI for agricultural pollination monitoring",
    summary: "Generative AI and ML for pollination monitoring, with a live demo.",
    description:
      "Applied Generative AI and ML (Scikit-learn, TensorFlow) to help farmers improve crop yield through pollination monitoring.",
    tags: ["Python", "Scikit-learn", "TensorFlow"],
    link: "https://pragati-ai.streamlit.app/"
  },
  {
    idx: "06",
    year: "2026",
    status: "Solo project — pre-launch beta",
    name: "MiloJulo",
    when: "Solo, beta",
    tagline: "Intent-first social discovery app for Pune",
    summary:
      "Intent-first social discovery app for Pune. Every table is default-deny RLS, with 28 automated policy tests in CI before each migration.",
    description:
      "Solo-built end-to-end: a React Native mobile app on a Supabase backend (Postgres, RLS, Realtime) with Cloudflare R2 media storage. Security-first by design — every table default-deny RLS, 28 automated policy tests in CI before every migration. 11K+ lines of TypeScript across 10 feature areas, 17 migrations, 2,800+ lines of SQL.",
    tags: ["React Native", "Supabase", "PostgreSQL RLS"],
    link: null
  },
  {
    idx: "07",
    year: "2026",
    status: "Solo project — released",
    name: "Expense Tracker",
    when: "Solo, released",
    tagline: "Turns bank & UPI SMS into a spending ledger, fully on-device",
    summary:
      "An Android app that turns bank and UPI SMS into a spending ledger, fully on-device. Release builds strip every permission except READ_SMS, network included. 200+ automated tests.",
    description:
      "An Android app that reads bank and UPI SMS and turns them into categorized Transactions, with monthly trends, Merchant and Category breakdowns and CSV/JSON export. No server, no account: data lives in on-device SQLite, and release builds strip every permission except READ_SMS, including network access. A native Kotlin SMS module under an Expo app, pure-TypeScript domain logic with 200+ automated tests, and APKs built and published by GitHub Actions on every tag.",
    tags: ["React Native", "Kotlin", "SQLite"],
    link: "https://github.com/sadiq1402/expense-tracker",
    linkLabel: "View on GitHub"
  }
];

const contactInfo = {
  heading: "Let's build something.",
  subtitle:
    "Open to full-time roles, contract work and AI/ML advisory. Email is fastest and every message gets an answer.",
  email: "eth.sadiq@gmail.com",
  phone: "+91 85538 09556"
};

// decorative scrolling bands under the hero
const marquee = {
  top: ["Backend services", "REST APIs", "Integrations", "Voice agents", "RAG pipelines", "SIP & telephony", "AWS serverless"],
  bottom: ["Python", "FastAPI", "LiveKit", "Plivo", "AWS Bedrock", "Langfuse", "PostgreSQL", "Qdrant"]
};

const isHireable = true;

export {
  greeting,
  resumeFileName,
  socialMediaLinks,
  about,
  skillCategories,
  educationInfo,
  experience,
  featuredProject,
  callTrace,
  projects,
  contactInfo,
  marquee,
  isHireable
};
