import { RESUME_DATA } from '@/data/resume-data'
import { ROLES } from '@/data/roles'
import type { KnowledgeTopic, PresetQuestion } from './types'

export const PROJECT_COUNT =
  RESUME_DATA.projects.length +
  new Set(ROLES.flatMap((r) => r.projects.map((p) => p.title))).size

export const PRESET_QUESTIONS: PresetQuestion[] = [
  {
    label: 'Which role fits?',
    prompt: 'Which roles is Harshhaa targeting — AI Engineer, AI DevOps or MLOps?'
  },
  {
    label: 'AI Agents & MCP',
    prompt: 'What has he built with AI agents and Model Context Protocol (MCP)?'
  },
  {
    label: 'RAG & Evaluation',
    prompt: 'What is his experience with RAG, retrieval and LLM evaluation?'
  },
  {
    label: 'MLOps & ML',
    prompt: 'What MLOps and machine learning work has he done?'
  },
  {
    label: 'Cloud & Kubernetes',
    prompt: "What is Harshhaa's experience with AWS, Kubernetes and CI/CD?"
  },
  {
    label: 'Work Experience',
    prompt: "Walk me through Harshhaa's work experience."
  },
  {
    label: 'Certifications',
    prompt: 'Which certifications does Harshhaa hold?'
  },
  {
    label: 'Contact',
    prompt: 'How can I contact Harshhaa?'
  }
]

const gh = (repo: string) => `https://github.com/NotHarshhaa/${repo}`

const certLines = (RESUME_DATA.certifications ?? [])
  .map((cert) => `* **${cert.title}** — ${cert.issuer} (${cert.issueDate})`)
  .join('\n')

const roleLines = ROLES.map((r) => `* **${r.label}** — ${r.tagline}`).join('\n')

export const KNOWLEDGE_TOPICS: KnowledgeTopic[] = [
  {
    id: 'roles',
    keywords: [
      'role',
      'roles',
      'targeting',
      'fit',
      'position',
      'looking for',
      'open to',
      'hire',
      'hiring',
      'genai engineer',
      'ai devops',
      'mlops engineer'
    ],
    thinkingSteps: [
      'Loading the three tailored role profiles',
      'Comparing experience and projects against each role',
      'Summarising fit per role'
    ],
    content: `**Roles Harshhaa is targeting:**

${roleLines}

Use the **"Tailor this CV for"** switcher at the top of the page (or type \`role ai|devops|ml\` in the terminal) to see the summary, experience, skills and projects tailored for each one. The URL updates too, so a tailored link can be shared.`,
    citedProjects: [],
    suggestions: [
      'What has he built with AI agents and Model Context Protocol (MCP)?',
      'What MLOps and machine learning work has he done?',
      "Walk me through Harshhaa's work experience."
    ]
  },
  {
    id: 'ai-agents-mcp',
    keywords: [
      'ai',
      'agent',
      'agents',
      'agentic',
      'multi-agent',
      'langgraph',
      'langchain',
      'autogen',
      'mcp',
      'model context protocol',
      'llm',
      'genai',
      'generative ai',
      'claude',
      'tool calling'
    ],
    thinkingSteps: [
      'Scanning enterprise MCP and agent work at TCS',
      'Collecting open-source agent and MCP projects',
      'Extracting safety and permission design patterns'
    ],
    content: `**AI Agents & Model Context Protocol (MCP):**

* **Enterprise MCP platform (TCS / USAA)** — production MCP server integrating **20+ enterprise tools**, with SSO authentication, granular per-tool scoping and registry security controls.
* **Multi-agent developer workflows** — two VS Code AI agents (Application Dev & DevOps) with bidirectional handoffs, dynamic task routing and intent classification.
* **Least-privilege agent design** — role-based tool permission boundaries and strict execution guardrails for mutating workflows.
* **AI toolkit CLI** — a Go CLI that packages internal agents, skills and prompts into zero-dependency binaries, adopted by **250+ engineers**.
* **Mainframe MCP** — Zowe SDK-based MCP server connecting agents to IBM z/OS (COBOL impact analysis, copybooks, datasets).
* **Projects** — AegisMCP (zero-trust MCP gateway with OPA, PII redaction, audit trails), AutoHeal-SRE (LangGraph multi-agent incident remediation with HITL gates), DevOps MCP (tiered read-only / mutating / destructive tools).`,
    citedProjects: [
      { title: 'Mainframe MCP Server', link: gh('mainframe-mcp-server'), category: 'MCP' },
      { title: 'DevOps MCP', link: gh('devops-mcp'), category: 'MCP' },
      { title: 'DevOps Agent Kit', link: gh('devops-agent-kit'), category: 'AI Agents' }
    ],
    suggestions: [
      'What is his experience with RAG, retrieval and LLM evaluation?',
      'Which roles is Harshhaa targeting — AI Engineer, AI DevOps or MLOps?',
      'Which certifications does Harshhaa hold?'
    ]
  },
  {
    id: 'rag-eval',
    keywords: [
      'rag',
      'retrieval',
      'vector',
      'embedding',
      'qdrant',
      'pgvector',
      'bm25',
      'rerank',
      'reranking',
      'evaluation',
      'eval',
      'langfuse',
      'prompt',
      'hallucination'
    ],
    thinkingSteps: [
      'Indexing retrieval architecture projects',
      'Checking hybrid search, fusion and reranking design',
      'Reviewing evaluation and regression harnesses'
    ],
    content: `**RAG, Retrieval & LLM Evaluation:**

* **CodeGraph-RAG** — AST-aware hybrid code search: Tree-sitter chunking, dependency graphs, HNSW dense vectors (Qdrant) + BM25, fused with **Reciprocal Rank Fusion** and cross-encoder reranking, with strict symbol-level citation grounding.
* **AgentEval-Bench** — CI-integrated harness that replays multi-step agent trajectories and scores tool-selection accuracy, context faithfulness, token efficiency and latency regressions (pytest, Langfuse, LLM-as-a-judge).
* **Production RAG Platform** and **RepoSage** (open source) — ingestion, hybrid retrieval, grounded answers, evaluation and observability.
* **LLMOps practice** — token budgeting, prompt versioning, PII redaction and RBAC.`,
    citedProjects: [
      { title: 'Production RAG Platform', link: gh('production-rag-platform'), category: 'RAG' },
      { title: 'RepoSage', link: gh('reposage'), category: 'RAG' },
      { title: 'PromptDeck', link: gh('promptdeck'), category: 'LLM Evaluation' }
    ],
    suggestions: [
      'What has he built with AI agents and Model Context Protocol (MCP)?',
      'What MLOps and machine learning work has he done?',
      'How can I contact Harshhaa?'
    ]
  },
  {
    id: 'mlops',
    keywords: [
      'ml',
      'mlops',
      'machine learning',
      'mlflow',
      'drift',
      'model',
      'scikit-learn',
      'pytorch',
      'tensorflow',
      'kubeflow',
      'airflow',
      'feature engineering',
      'monitoring models'
    ],
    thinkingSteps: [
      'Loading ML and MLOps project inventory',
      'Mapping lifecycle coverage: training, tracking, serving, monitoring',
      'Summarising ML platform engineering work'
    ],
    content: `**Machine Learning & MLOps:**

* **ML foundations** — Python, NumPy, Pandas and Scikit-learn workflows: preprocessing, feature engineering, regression, classification, clustering and evaluation; practical exposure to PyTorch, TensorFlow and Hugging Face Transformers.
* **MLOps Project Generator** — CLI + web generator scaffolding ML projects (classification, regression, time-series, NLP, CV) with MLflow / W&B tracking, Airflow / Kubeflow orchestration, FastAPI serving, Docker / Kubernetes deployment and Evidently monitoring.
* **Drift Watchdog** — statistical drift (PSI, KS, Jensen–Shannon, Wasserstein), concept drift, data quality and schema validation, exported as Prometheus metrics.
* **MLflow Kubernetes Operator** — Go / Operator SDK operator managing MLflow tracking servers and artifact stores (S3 / GCS / Azure Blob) as CRDs with RBAC, ingress / TLS and Helm install.
* Backed by 5+ years of AWS, Docker, Kubernetes, CI/CD and IaC experience.`,
    citedProjects: [
      { title: 'MLOps Project Generator', link: gh('mlops-project-generator'), category: 'MLOps' },
      { title: 'Drift Watchdog', link: gh('drift-watchdog'), category: 'Model Monitoring' },
      { title: 'MLflow Kubernetes Operator', link: gh('mlflow-k8s-operator'), category: 'ML Platform' }
    ],
    suggestions: [
      'What is his experience with RAG, retrieval and LLM evaluation?',
      "What is Harshhaa's experience with AWS, Kubernetes and CI/CD?",
      'Which roles is Harshhaa targeting — AI Engineer, AI DevOps or MLOps?'
    ]
  },
  {
    id: 'cloud-devops',
    keywords: [
      'kubernetes',
      'k8s',
      'eks',
      'docker',
      'helm',
      'aws',
      'cloud',
      'terraform',
      'ansible',
      'ci/cd',
      'cicd',
      'jenkins',
      'github actions',
      'pipeline',
      'devops',
      'infrastructure',
      'mainframe',
      'z/os',
      'zowe'
    ],
    thinkingSteps: [
      'Traversing cloud and DevOps engagements (TCS, IBM, C360)',
      'Collecting AWS, Kubernetes and IaC evidence',
      'Summarising delivery and reliability work'
    ],
    content: `**AWS, Kubernetes & CI/CD:**

* **TCS (USAA)** — zDevOps delivery for the mainframe environment with zCM, zhost CI/CD and zDevelopers; AI-enabled DevOps integrations via MCP.
* **IBM (Henry Schein)** — Jenkins pipelines, Docker images published to Amazon ECR and deployed to **Amazon EKS with Helm**; EKS, VPC and RDS provisioned with **Terraform**.
* **C360 Software (Citi, SciQuest)** — migration of on-prem workloads to AWS: VPCs, public / private subnets, EC2, S3, load balancers, Auto Scaling, Route 53, NAT gateways, NACLs, IAM roles and EFS.
* **Digital Lync** — build and release engineering.
* **Toolbox** — AWS, Docker, Kubernetes, Helm, Terraform, Ansible, Jenkins, GitLab CI/CD, GitHub Actions, Python, Bash, Go, Linux.`,
    citedProjects: [
      { title: 'Amazon EKS Cluster with Terraform', link: gh('eks-cluster-terraform'), category: 'IaC' },
      { title: 'CI/CD on EKS using GitHub Actions', link: gh('CI-CD_EKS-GitHub_Actions'), category: 'CI/CD' },
      { title: 'DevOps Tools Installer', link: gh('DevOpsToolsInstaller'), category: 'Developer Tooling' }
    ],
    suggestions: [
      'Does he have observability and incident-response experience?',
      'What has he built with AI agents and Model Context Protocol (MCP)?',
      "Walk me through Harshhaa's work experience."
    ]
  },
  {
    id: 'observability',
    keywords: [
      'observability',
      'monitoring',
      'prometheus',
      'grafana',
      'loki',
      'efk',
      'alerting',
      'incident',
      'sre',
      'aiops',
      'pagerduty'
    ],
    thinkingSteps: [
      'Indexing monitoring stacks and incident tooling',
      'Correlating AI-assisted triage projects',
      'Summarising reliability practice'
    ],
    content: `**Observability, SRE & AIOps:**

* Kubernetes and service monitoring with **Prometheus and Grafana**, centralised logging with the **EFK stack** (IBM / Henry Schein).
* **DevOps Monitoring in a Box** — one-command Prometheus, Grafana, Loki, Alertmanager and Node Exporter stack.
* **DevOps Incident Response Agent** and **AutoHeal-SRE** — AI-assisted triage that correlates alerts, logs and recent deployments, with human-in-the-loop approval before remediation.`,
    citedProjects: [
      { title: 'DevOps Monitoring in a Box', link: gh('devops-monitoring-in-a-box'), category: 'Observability' },
      { title: 'DevOps Incident Response Agent', link: gh('devops-incident-agent'), category: 'AIOps' }
    ],
    suggestions: [
      "What is Harshhaa's experience with AWS, Kubernetes and CI/CD?",
      'What has he built with AI agents and Model Context Protocol (MCP)?',
      'How can I contact Harshhaa?'
    ]
  },
  {
    id: 'certifications',
    keywords: ['certification', 'certifications', 'certified', 'credential', 'certificate', 'anthropic', 'azure', 'aws certified'],
    thinkingSteps: [
      'Retrieving credential list',
      'Grouping by issuer',
      'Mapping to role focus areas'
    ],
    content: `**Certifications:**

${certLines}`,
    citedProjects: [],
    suggestions: [
      "Walk me through Harshhaa's work experience.",
      'What has he built with AI agents and Model Context Protocol (MCP)?',
      'How can I contact Harshhaa?'
    ]
  },
  {
    id: 'experience',
    keywords: ['experience', 'career', 'work', 'job', 'tcs', 'ibm', 'c360', 'company', 'companies', 'years', 'usaa'],
    thinkingSteps: [
      'Traversing employment timeline',
      'Extracting scope per engagement',
      'Synthesising career trajectory'
    ],
    content: `**Work Experience (5+ years):**

* **Tata Consultancy Services** — Client: USAA (2023 – Present). AI Engineer / DevOps Engineer on AI-enabled DevOps: enterprise MCP server (20+ tools, SSO, scoped permissions), mainframe MCP via Zowe SDK, two VS Code AI agents with handoffs, Go AI-toolkit CLI used by 250+ engineers.
* **IBM** — Client: Henry Schein (2022 – 2023). DevOps Engineer: Jenkins, Docker, ECR, EKS + Helm, Terraform, Prometheus / Grafana, EFK.
* **C360 Software** — Clients: Citi, SciQuest (2021 – 2022). Cloud & DevOps Engineer: AWS migration, networking, IAM, Jenkins.
* **Digital Lync** (2020 – 2021). Build & Release Engineer.

Switch the role at the top of the page to see these bullets tailored for AI Engineer, AI DevOps or ML / MLOps.`,
    citedProjects: [],
    suggestions: [
      'Which roles is Harshhaa targeting — AI Engineer, AI DevOps or MLOps?',
      'What has he built with AI agents and Model Context Protocol (MCP)?',
      'How can I contact Harshhaa?'
    ]
  },
  {
    id: 'education',
    keywords: ['education', 'university', 'degree', 'jntu', 'jntuh', 'bachelor', 'b.tech', 'college', 'academic'],
    thinkingSteps: ['Fetching academic record', 'Compiling summary'],
    content: `**Education:**

* **Jawaharlal Nehru Technological University, Hyderabad (JNTUH)** — Bachelor of Technology (B.Tech), Computer Science and Engineering (2016 – 2020).`,
    citedProjects: [],
    suggestions: [
      "Walk me through Harshhaa's work experience.",
      'Which certifications does Harshhaa hold?',
      'How can I contact Harshhaa?'
    ]
  },
  {
    id: 'community',
    keywords: ['community', 'blog', 'writing', 'writer', 'hashnode', 'dev.to', 'article', 'open source', 'opensource', 'readers'],
    thinkingSteps: ['Aggregating publication channels', 'Counting open-source repositories', 'Summarising community footprint'],
    content: `**Open Source & Community:**

* Publishes DevOps, cloud and AI engineering guides on DEV.to and Hashnode, and maintains a large set of open-source repositories on GitHub (NotHarshhaa).
* Open-source AI work includes MCP servers, agent toolkits, RAG platforms, prompt evaluation and MLOps tooling — see the **Open-Source Library** tab in the Projects section.`,
    citedProjects: [
      { title: 'GitHub — NotHarshhaa', link: 'https://github.com/NotHarshhaa', category: 'Open Source' }
    ],
    suggestions: [
      'What has he built with AI agents and Model Context Protocol (MCP)?',
      'What MLOps and machine learning work has he done?',
      'How can I contact Harshhaa?'
    ]
  },
  {
    id: 'contact',
    keywords: ['contact', 'email', 'phone', 'reach', 'resume', 'cv', 'linkedin', 'telegram', 'available', 'availability'],
    thinkingSteps: ['Locating contact endpoints', 'Compiling outreach options'],
    content: `**Contact:**

* **Email**: ${RESUME_DATA.contact.email.at}
* **Phone**: ${RESUME_DATA.contact.tel.phoneNumber}
* **Location**: ${RESUME_DATA.location}
* **GitHub**: github.com/NotHarshhaa · **LinkedIn**: linkedin.com/in/harshhaa-vardhan-reddy
* **Portfolio**: ${RESUME_DATA.personalWebsiteUrl.url}

Email or LinkedIn is the fastest way to reach him.`,
    citedProjects: [],
    suggestions: [
      'Which roles is Harshhaa targeting — AI Engineer, AI DevOps or MLOps?',
      "Walk me through Harshhaa's work experience.",
      'Which certifications does Harshhaa hold?'
    ]
  }
]

/** Fallback synthesis used for overview/summary inquiries or unmatched queries. */
export const DEFAULT_TOPIC: KnowledgeTopic = {
  id: 'summary',
  keywords: ['summarize', 'summary', 'overview', 'core strengths', 'who is harshhaa', 'about harshhaa', 'profile'],
  thinkingSteps: [
    'Aggregating profile across AI, DevOps and MLOps',
    `Correlating ${PROJECT_COUNT} projects with production experience`,
    'Synthesising core strengths'
  ],
  content: `**Summary — Harshhaa Vardhan Reddy:**

* **5+ years** across software, cloud and DevOps engineering, now focused on **AI Engineering**, **AI-enabled DevOps** and **MLOps**.
* **Production AI**: enterprise MCP server with 20+ tools, multi-agent VS Code workflows, least-privilege agent guardrails, and a Go AI-toolkit CLI adopted by 250+ engineers (TCS / USAA).
* **Cloud foundations**: AWS, Kubernetes (EKS), Helm, Terraform, Jenkins / GitHub Actions, Prometheus / Grafana.
* **ML & MLOps**: Scikit-learn workflows, MLflow, drift monitoring, Kubernetes-native ML tooling.
* **Location**: ${RESUME_DATA.location}.`,
  citedProjects: [
    { title: 'Mainframe MCP Server', link: gh('mainframe-mcp-server'), category: 'MCP' },
    { title: 'MLOps Project Generator', link: gh('mlops-project-generator'), category: 'MLOps' }
  ],
  suggestions: [
    'Which roles is Harshhaa targeting — AI Engineer, AI DevOps or MLOps?',
    'What has he built with AI agents and Model Context Protocol (MCP)?',
    'How can I contact Harshhaa?'
  ]
}
