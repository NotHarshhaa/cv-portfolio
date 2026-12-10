import type { Project, RoleId, RoleProfile, WorkEntry } from '@/types'

/* ------------------------------------------------------------------ */
/* Shared project entries (sourced from the three tailored resumes)    */
/* ------------------------------------------------------------------ */

const gh = (repo: string) => ({
  label: `github.com/NotHarshhaa/${repo}`,
  href: `https://github.com/NotHarshhaa/${repo}`
})

const P = {
  aegisMcp: {
    title: 'AegisMCP — Zero-Trust MCP Gateway & Policy Firewall',
    techStack: ['Go', 'TypeScript', 'MCP', 'OPA', 'Redis', 'OpenTelemetry'],
    category: 'MCP Security',
    description:
      'High-throughput reverse proxy for enterprise MCP servers enforcing per-tool RBAC, OPA policy checks, PII redaction and rate limiting across concurrent agent sessions.',
    architecture:
      'Go reverse proxy in front of MCP servers: every tool call passes an OPA policy decision, PII redaction and Redis-backed rate limiting, with OpenTelemetry traces feeding a real-time audit trail.',
    highlights: [
      'Per-tool RBAC and OPA policy evaluation on every agent tool call',
      'PII redaction and rate limiting across concurrent agent sessions',
      'Real-time audit trails and circuit breakers that block prompt-injection-triggered destructive tool calls'
    ]
  },
  autoHeal: {
    title: 'AutoHeal-SRE — Multi-Agent Incident Triage & Remediation',
    techStack: ['Python', 'LangGraph', 'MCP', 'Kubernetes', 'Prometheus', 'PagerDuty'],
    category: 'Multi-Agent Systems',
    description:
      'Stateful multi-agent SRE platform with specialised Triage, Log-Forensics and Remediation agents that correlate Prometheus alerts, pod logs and recent deployments.',
    architecture:
      'LangGraph state machine routing between Triage, Log-Forensics and Remediation agents; MCP tools expose Kubernetes, Prometheus and PagerDuty; remediation is gated by human approval and dry-run checks.',
    highlights: [
      'Correlates Prometheus alerts, pod logs and recent deployments into a single incident narrative',
      'Human-in-the-loop (HITL) approval gates before any action',
      'Dry-run cluster checks to safely propose and execute rollbacks'
    ]
  },
  codeGraphRag: {
    title: 'CodeGraph-RAG — AST-Aware Hybrid Code Intelligence',
    techStack: ['Python', 'Tree-sitter', 'Qdrant', 'BM25', 'Cross-Encoder', 'FastAPI'],
    category: 'RAG & Retrieval',
    description:
      'Hybrid code-search engine combining Tree-sitter AST chunking, dependency graphs, HNSW dense vectors and BM25 with Reciprocal Rank Fusion (RRF).',
    architecture:
      'Tree-sitter parses repositories into symbol-level chunks plus a dependency graph; Qdrant (HNSW) and BM25 retrieve in parallel, RRF fuses the results and a cross-encoder reranks before answering via FastAPI.',
    highlights: [
      'AST-aware chunking and dependency graphs across large multi-repo codebases',
      'Dense + sparse retrieval fused with RRF and cross-encoder reranking',
      'Strict symbol-level citation grounding to eliminate hallucinated APIs'
    ]
  },
  agentEval: {
    title: 'AgentEval-Bench — Agent Trajectory & Prompt Regression Harness',
    techStack: ['Python', 'FastAPI', 'pytest', 'Langfuse', 'LLM-as-a-Judge'],
    category: 'LLM Evaluation',
    description:
      'CI-integrated evaluation framework that replays multi-step agent trajectories before prompt or model upgrades reach production.',
    architecture:
      'pytest-driven harness replays recorded agent trajectories, scores them with deterministic checks plus LLM-as-a-judge, and logs runs to Langfuse so regressions block the CI pipeline.',
    highlights: [
      'Scores tool-selection accuracy, context faithfulness and token efficiency',
      'Detects latency regressions across prompt and model versions',
      'Runs in CI so regressions are caught before production'
    ]
  },
  mainframeMcp: {
    title: 'Mainframe MCP Server',
    techStack: ['Python', 'TypeScript', 'MCP', 'Zowe SDK', 'IBM z/OS'],
    category: 'Enterprise MCP',
    description:
      'MCP server connecting AI agents with IBM z/OS mainframe resources, including COBOL program impact analysis, copybooks, datasets, jobs and USS.',
    link: gh('mainframe-mcp-server'),
    architecture:
      'MCP server using the IBM Zowe SDK as the connectivity layer, exposing jobs, datasets, USS and operational diagnostics as typed tools for MCP-compatible agents.',
    highlights: [
      'COBOL program impact analysis across copybooks and datasets',
      'Zowe SDK connectivity to z/OS jobs, datasets and USS',
      'Brings mainframe workflows into modern AI-assisted developer tooling'
    ]
  },
  devopsMcp: {
    title: 'DevOps MCP',
    techStack: ['TypeScript', 'MCP', 'Kubernetes', 'Argo CD', 'Prometheus', 'PagerDuty'],
    category: 'DevOps + AI',
    description:
      'Unified MCP server exposing Kubernetes, Argo CD, Prometheus and PagerDuty to AI agents, with separate safety levels for read-only, mutating and destructive operations.',
    link: gh('devops-mcp'),
    architecture:
      'TypeScript MCP server with namespaced tools per platform; each tool is tagged read-only, mutating or destructive so clients can enforce tiered approval.',
    highlights: [
      'One MCP endpoint for Kubernetes, Argo CD, Prometheus and PagerDuty',
      'Tiered safety model: read-only, mutating and destructive tools',
      'Works with any MCP-compatible agent or IDE'
    ]
  },
  incidentAgent: {
    title: 'DevOps Incident Response Agent',
    techStack: ['Python', 'Gemini', 'Agentic AI', 'Kubernetes'],
    category: 'AIOps',
    description:
      'AI agent that investigates operational alerts across metrics, logs, Kubernetes events, deployments and CI/CD pipelines to support triage and suggest remediation.',
    link: gh('devops-incident-agent'),
    highlights: [
      'Analyses alerts using metrics, logs, events and recent deployments',
      'Suggests root causes and remediation actions for on-call engineers'
    ]
  },
  monitoringBox: {
    title: 'DevOps Monitoring in a Box',
    techStack: ['Prometheus', 'Grafana', 'Loki', 'Alertmanager', 'Node Exporter'],
    category: 'Observability',
    description:
      'Reusable one-command monitoring stack for infrastructure and service visibility: metrics, dashboards, centralised logs and alerting.',
    link: gh('devops-monitoring-in-a-box'),
    highlights: [
      'Prometheus, Grafana, Loki, Alertmanager and Node Exporter pre-wired',
      'Ready-made dashboards and alert rules'
    ]
  },
  toolsInstaller: {
    title: 'DevOps Tools Installer (Microsoft Store)',
    techStack: ['Windows', 'Developer Tooling', 'Automation'],
    category: 'Developer Tooling',
    description:
      'Native Windows app, published on the Microsoft Store, to discover and download official installers for DevOps tools and AWS / Azure / GCP CLIs.',
    link: gh('DevOpsToolsInstaller')
  },
  mlopsGenerator: {
    title: 'MLOps Project Generator',
    techStack: ['Python', 'Typer', 'Jinja2', 'Scikit-learn', 'PyTorch', 'MLflow', 'Airflow', 'Kubeflow', 'FastAPI'],
    category: 'MLOps Tooling',
    description:
      'CLI and web generator that scaffolds ML projects for classification, regression, time-series, NLP and computer vision, with lifecycle assets for tracking, orchestration, serving and monitoring.',
    link: gh('mlops-project-generator'),
    architecture:
      'Typer CLI + web UI rendering Jinja2 templates; options plug in MLflow / W&B tracking, Airflow / Kubeflow orchestration, FastAPI inference, Docker / Kubernetes deployment and Evidently monitoring.',
    highlights: [
      'Templates for Scikit-learn, PyTorch and TensorFlow across five ML task types',
      'Configurable experiment tracking (MLflow / W&B) and orchestration (Airflow / Kubeflow)',
      'FastAPI inference, Docker / Kubernetes deployment and Evidently monitoring out of the box'
    ]
  },
  driftWatchdog: {
    title: 'Drift Watchdog',
    techStack: ['Python', 'PSI', 'KS Test', 'Jensen–Shannon', 'Wasserstein', 'Prometheus'],
    category: 'Model Monitoring',
    description:
      'Model-monitoring CLI and Prometheus exporter for statistical and concept drift, data quality, schema validation, feature correlations and performance metrics.',
    link: gh('drift-watchdog'),
    highlights: [
      'Statistical drift checks: PSI, KS test, Jensen–Shannon divergence, Wasserstein distance',
      'Concept drift, data-quality and schema validation with baseline comparisons',
      'Prometheus metrics, reports and alert integrations'
    ]
  },
  mlflowOperator: {
    title: 'MLflow Kubernetes Operator',
    techStack: ['Go', 'Operator SDK', 'CRDs', 'Helm', 'MLflow', 'Prometheus'],
    category: 'ML Platform',
    description:
      'Kubernetes operator that provisions MLflow tracking servers, model registries and artifact stores as custom resources.',
    link: gh('mlflow-k8s-operator'),
    architecture:
      'Go operator built with Operator SDK reconciling MLflow CRDs into deployments, artifact-store config (S3 / GCS / Azure Blob), ingress / TLS and RBAC, installable via Helm.',
    highlights: [
      'S3, GCS and Azure Blob artifact stores',
      'Namespace isolation, RBAC, ingress / TLS and lifecycle operations',
      'Helm installation and Prometheus metrics'
    ]
  },
  mlCookbook: {
    title: 'ML & AI Engineering Cookbook',
    techStack: ['Python', 'Jupyter', 'NumPy', 'Pandas', 'Scikit-learn', 'XGBoost', 'PyTorch', 'TensorFlow'],
    category: 'Machine Learning',
    description:
      'Notebook collection covering ML fundamentals, preprocessing, feature engineering, supervised / unsupervised learning, deep learning, computer vision and NLP.',
    link: gh('ml-ai-engineering-cookbook'),
    highlights: [
      'Regression, classification, clustering and dimensionality reduction',
      'Feature engineering and model evaluation workflows',
      'Deep learning and NLP foundations with PyTorch / TensorFlow'
    ]
  }
} satisfies Record<string, Project>

/* ------------------------------------------------------------------ */
/* Shared work history                                                 */
/* ------------------------------------------------------------------ */

const TCS = { company: 'Tata Consultancy Services', link: 'https://www.tcs.com' }
const IBM = { company: 'IBM', link: 'https://www.ibm.com' }
const C360 = { company: 'C360 Software' }
const DIGITAL_LYNC = { company: 'Digital Lync' }

const ibmDevOps = {
  ...IBM,
  badges: ['Client: Henry Schein', 'Hyderabad'],
  jobs: [
    {
      title: 'DevOps Engineer',
      start: '2022',
      end: '2023',
      description: [
        'Built and maintained Jenkins pipelines; containerized microservices with Docker, published images to Amazon ECR and deployed to Amazon EKS using Helm.',
        'Provisioned AWS infrastructure including EKS, VPC and RDS with Terraform for repeatable, version-controlled deployments.',
        'Implemented Kubernetes and service monitoring with Prometheus and Grafana, and centralized application logs with the EFK stack.'
      ]
    }
  ]
}

const c360 = {
  ...C360,
  badges: ['Clients: Citi, SciQuest', 'Hyderabad'],
  jobs: [
    {
      title: 'Cloud & DevOps Engineer',
      start: '2021',
      end: '2022',
      description: [
        'Contributed to migration of on-premises workloads to AWS, configuring VPCs, public and private subnets, EC2, S3, load balancers, Auto Scaling and Route 53.',
        'Worked with internet and NAT gateways, route tables, NACLs and bastion access; configured IAM roles for controlled access and EFS for shared storage.',
        'Configured Git and Jenkins build / release workflows for development and test environments.'
      ]
    }
  ]
}

const digitalLync = {
  ...DIGITAL_LYNC,
  badges: ['Hyderabad'],
  jobs: [
    {
      title: 'Build & Release Engineer',
      start: '2020',
      end: '2021',
      description: [
        'Supported application build and release activities, deployment coordination and delivery tasks.'
      ]
    }
  ]
}

const WORK: Record<RoleId, WorkEntry[]> = {
  'ai-engineer': [
    {
      ...TCS,
      badges: ['Client: USAA', 'Hyderabad'],
      jobs: [
        {
          title: 'AI Engineer (DevOps & Generative AI)',
          start: '2023',
          end: 'Present',
          description: [
            'Enterprise MCP Platform — engineered a production-grade MCP server integrating 20+ enterprise tools, letting LLM agents run authenticated system queries via SSO with granular per-tool scoping for internal registry security.',
            'Multi-Agent Developer Workflows — architected bidirectional VS Code AI agents (Application Dev & DevOps) using dynamic task routing and intent classification for complex software engineering tasks.',
            'Least-Privilege Agent Design & Safety — implemented role-based tool permission boundaries and strict execution guardrails, minimising erroneous model-generated operations across mutating workflows.',
            'AI Toolkit CLI Distribution — built a Go CLI that packages internal agents, skills and prompts into zero-dependency binaries; adopted by 250+ engineers.'
          ]
        }
      ]
    },
    {
      ...ibmDevOps,
      jobs: [
        {
          ...ibmDevOps.jobs[0],
          description: [
            'Containerized microservices and automated deployments to Amazon EKS via Helm charts and GitHub Actions / Jenkins CI/CD pipelines pushing to Amazon ECR.',
            'Provisioned AWS EKS, VPC and RDS with Terraform; established full-stack observability with Prometheus, Grafana and the EFK stack.'
          ]
        }
      ]
    },
    {
      ...c360,
      jobs: [
        {
          ...c360.jobs[0],
          description: [
            'Executed cloud migration of enterprise workloads to AWS, implementing secure VPC architectures, private subnet routing and short-lived IAM credentials.'
          ]
        }
      ]
    },
    digitalLync
  ],
  'ai-devops': [
    {
      ...TCS,
      badges: ['Client: USAA', 'Hyderabad'],
      jobs: [
        {
          title: 'AI Engineer (DevOps & Generative AI)',
          start: '2023',
          end: 'Present',
          description: [
            'zDevOps Engineering — contribute to DevOps delivery workflows for the USAA mainframe environment with zCM, zhost CI/CD and zDevelopers.',
            'Enterprise MCP Integration — developed an enterprise MCP server exposing 20+ tools so AI agents can securely interact with internal systems, using SSO authentication, scoped tool permissions and registry security controls.',
            'Mainframe AI Integration — built and demonstrated a mainframe MCP integration using the Zowe SDK to connect AI workflows with z/OS resources and developer tasks.',
            'Agentic Developer Workflows — designed two VS Code AI agents for application development and DevOps platform teams, with bidirectional handoffs to route tasks to the right agent.',
            'AI Toolkit Engineering — built a Go CLI that packages and distributes internal AI agents, skills, prompts and instructions as a standalone binary, removing Node.js and Git runtime dependencies; adopted by 250+ engineers.',
            'Developer Enablement — improved internal technical documentation and demonstrated mainframe MCP and AI-enabled DevOps capabilities to architects, managers and engineering stakeholders.'
          ]
        }
      ]
    },
    ibmDevOps,
    c360,
    digitalLync
  ],
  'ml-engineer': [
    {
      ...TCS,
      badges: ['Client: USAA', 'Hyderabad'],
      jobs: [
        {
          title: 'AI Engineer (DevOps & Generative AI)',
          start: '2023',
          end: 'Present',
          description: [
            'Working in an MLOps and machine-learning engineering capacity on the USAA engagement, contributing to enterprise AI/ML enablement and platform engineering initiatives.',
            'Developed an enterprise MCP server with 20+ tools, SSO authentication and scoped tool permissions to securely integrate AI agents with enterprise systems.',
            'Built a Zowe SDK-based mainframe MCP integration and designed two VS Code AI agents with bidirectional handoffs for application and platform teams.',
            'Built a Go CLI distributing internal AI agents, skills and prompts as a standalone binary, eliminating Node / Git runtime dependencies; adopted by 250+ engineers.'
          ]
        }
      ]
    },
    {
      ...ibmDevOps,
      jobs: [
        {
          ...ibmDevOps.jobs[0],
          description: [
            'Built Jenkins pipelines; containerized microservices with Docker, published images to Amazon ECR and deployed to Amazon EKS using Helm.',
            'Provisioned AWS infrastructure with Terraform and implemented Kubernetes monitoring with Prometheus and Grafana, plus centralized EFK logging.'
          ]
        }
      ]
    },
    {
      ...c360,
      jobs: [
        {
          ...c360.jobs[0],
          description: [
            'Contributed to AWS migration and infrastructure setup across VPC, subnets, EC2, S3, load balancing, Auto Scaling, Route 53, IAM and EFS.',
            'Worked with Git and Jenkins build / release workflows, network routing and access controls.'
          ]
        }
      ]
    },
    digitalLync
  ]
}

/* ------------------------------------------------------------------ */
/* Role profiles                                                       */
/* ------------------------------------------------------------------ */

/** Same facts whichever focus is selected — only the emphasis changes. */
const SHARED_STATS: RoleProfile['stats'] = [
  { value: 5, suffix: '+', label: 'Years', description: 'Software, cloud & AI engineering' },
  { value: 4, label: 'Companies', description: 'TCS, IBM, C360, Digital Lync' },
  { value: 20, suffix: '+', label: 'MCP Tools', description: 'Enterprise MCP platform' },
  { value: 250, suffix: '+', label: 'Engineers', description: 'Using the AI toolkit CLI' }
]

export const ROLES: RoleProfile[] = [
  {
    id: 'ai-engineer',
    label: 'AI Engineer',
    focusLabel: 'GenAI & Agents',
    hint: 'GenAI · Agents · MCP · RAG',
    headline: 'AI Engineer — Generative AI & Agentic Systems',
    focus: ['Generative AI', 'Multi-Agent Systems', 'Model Context Protocol', 'Production RAG', 'LLMOps'],
    tagline:
      'Building tool-enabled AI agents, secure MCP platforms and production RAG systems — on cloud-native foundations.',
    summary: `AI Engineer with 5+ years of software and cloud engineering experience, specializing in Generative AI applications, multi-agent orchestration, Model Context Protocol (MCP) and production RAG architecture.

Proven track record designing tool-enabled agents, secure LLM integrations and context-aware workflows using Python, TypeScript and Go — including an enterprise MCP platform with 20+ tools and an AI toolkit CLI adopted by 250+ engineers.

Combines cloud-native DevOps practice (Kubernetes, AWS, Terraform) with scalable AI system deployment, evaluation and safety guardrails.`,
    stats: SHARED_STATS,
    skillGroups: [
      {
        name: 'AI & Agentic Frameworks',
        skills: ['LLMs (OpenAI, Claude, Gemini)', 'Multi-Agent Systems', 'Agentic Handoffs', 'LangChain', 'LangGraph', 'AutoGen', 'Human-in-the-Loop (HITL)', 'Context Optimization', 'Agent Evaluation']
      },
      {
        name: 'Model Context Protocol (MCP)',
        skills: ['MCP Server / Client SDKs (Python & TypeScript)', 'Tool Namespacing', 'Tiered Safety Models', 'Scoped Permissions', 'MCP Registry Hardening', 'Enterprise SSO Integration']
      },
      {
        name: 'RAG & Retrieval Architecture',
        skills: ['Hybrid RAG', 'pgvector', 'Qdrant', 'Dense Retrieval (HNSW)', 'Sparse Retrieval (BM25)', 'Reciprocal Rank Fusion (RRF)', 'Cross-Encoder Reranking', 'Chunking & Grounding']
      },
      {
        name: 'Backend & Cloud Infrastructure',
        skills: ['Python', 'TypeScript', 'Go', 'FastAPI', 'Pydantic', 'REST APIs', 'Server-Sent Events (SSE)', 'Docker', 'Kubernetes (EKS)', 'AWS', 'Terraform', 'Helm', 'GitHub Actions']
      },
      {
        name: 'LLMOps & Security',
        skills: ['Token Budgeting', 'Prompt Versioning', 'PII Redaction', 'RBAC', 'Prometheus', 'Grafana', 'Claude Code', 'GitHub Copilot', 'Cursor']
      }
    ],
    work: WORK['ai-engineer'],
    resume: { title: 'AI Engineer Resume', docId: '1C9bssGoVaRhsMVmDlp1hv26UKrC_LE3Mzq9BiKM5guM' },
    projects: [P.aegisMcp, P.autoHeal, P.codeGraphRag, P.agentEval, P.mainframeMcp, P.devopsMcp]
  },
  {
    id: 'ai-devops',
    label: 'AI DevOps Engineer',
    focusLabel: 'AI DevOps',
    hint: 'AWS · Kubernetes · Platform · AIOps',
    headline: 'AI DevOps Engineer — Cloud, Platform & AIOps',
    focus: ['AWS Cloud', 'Kubernetes Platforms', 'CI/CD Automation', 'Infrastructure as Code', 'AIOps'],
    tagline:
      'Reliable AWS, Kubernetes and CI/CD platforms — with AI agents and MCP servers wired into infrastructure and incident workflows.',
    summary: `AI Engineer with a DevOps core — 5+ years across AWS cloud, CI/CD automation, Kubernetes platforms, Infrastructure as Code and production observability, now applying AI to infrastructure and developer workflows.

Hands-on with Jenkins, GitHub Actions, Docker, Amazon EKS, Terraform, Ansible, Python, Linux, Prometheus and Grafana — including mainframe (z/OS) DevOps delivery at enterprise scale.

Builds AI-enabled DevOps integrations using MCP servers and agents for infrastructure tooling, mainframe workflows and incident triage — combining reliable operations with practical automation.`,
    stats: SHARED_STATS,
    skillGroups: [
      {
        name: 'AWS & Cloud Infrastructure',
        skills: ['EC2', 'VPC', 'IAM', 'S3', 'EKS', 'ECR', 'RDS', 'Route 53', 'CloudWatch', 'SNS', 'Load Balancing', 'Auto Scaling', 'Public / Private Subnets']
      },
      {
        name: 'CI/CD & Release Engineering',
        skills: ['Jenkins', 'GitLab CI/CD', 'GitHub Actions', 'Git', 'GitHub', 'Pipeline Automation', 'Build & Release Workflows', 'Artifact Publishing']
      },
      {
        name: 'Containers & Kubernetes',
        skills: ['Docker', 'Kubernetes', 'Amazon EKS', 'Helm', 'Container Registries', 'Microservices Deployment & Operations']
      },
      {
        name: 'Infrastructure Automation',
        skills: ['Terraform', 'Ansible', 'Python', 'Bash', 'Shell Scripting', 'Go', 'Configuration Management', 'Repeatable Provisioning']
      },
      {
        name: 'Monitoring & Reliability',
        skills: ['Prometheus', 'Grafana', 'Loki', 'Alertmanager', 'Node Exporter', 'EFK Stack', 'Centralized Logging', 'Alerting & Troubleshooting']
      },
      {
        name: 'Platform & Mainframe DevOps',
        skills: ['zDevOps Workflows', 'zCM', 'zhost CI/CD', 'zDevelopers', 'IBM z/OS', 'Zowe SDK', 'Enterprise Tooling Integrations']
      },
      {
        name: 'DevOps + AI',
        skills: ['MCP Servers', 'AI Agents for Infrastructure', 'Agent Handoffs', 'AI-Assisted Incident Triage', 'Intelligent Operational Workflows', 'Secure Tool Permissions']
      }
    ],
    work: WORK['ai-devops'],
    resume: { title: 'AI DevOps Engineer Resume', docId: '1E_JZ_ZIXSAeFCJjAZ02kYlNZ6IzHKZHB7xNmYobQdWc' },
    projects: [P.mainframeMcp, P.devopsMcp, P.incidentAgent, P.autoHeal, P.monitoringBox, P.toolsInstaller]
  },
  {
    id: 'ml-engineer',
    label: 'ML / MLOps Engineer',
    focusLabel: 'ML & MLOps',
    hint: 'ML · MLflow · Drift · ML Platforms',
    headline: 'ML / MLOps Engineer — Machine Learning & MLOps Platforms',
    focus: ['Machine Learning', 'MLOps Pipelines', 'Model Monitoring', 'Kubernetes-native ML', 'Model Serving'],
    tagline:
      'Taking ML from notebook to production — reproducible pipelines, experiment tracking, drift monitoring and Kubernetes-native ML platforms.',
    summary: `AI Engineer with 5+ years of professional experience in DevOps, cloud infrastructure and automation, complemented by hands-on Machine Learning and MLOps project development.

Implements ML workflows in Python and Scikit-learn — data preparation, feature engineering, supervised and unsupervised model training and evaluation — with practical exposure to PyTorch and TensorFlow.

Builds MLOps tooling for reproducible project generation, experiment tracking, model deployment, drift detection and Kubernetes-native MLflow operations, backed by AWS, Docker, Kubernetes, CI/CD, IaC and production observability.`,
    stats: SHARED_STATS,
    skillGroups: [
      {
        name: 'Machine Learning',
        skills: ['Python', 'NumPy', 'Pandas', 'Scikit-learn', 'Regression', 'Classification', 'Clustering', 'Data Preprocessing', 'Feature Engineering', 'Model Training & Evaluation']
      },
      {
        name: 'Deep Learning',
        skills: ['PyTorch', 'TensorFlow (practical exposure)', 'Neural Network Fundamentals', 'NLP', 'Hugging Face Transformers']
      },
      {
        name: 'MLOps & Lifecycle',
        skills: ['MLflow', 'Experiment Tracking', 'Model Registry', 'Reproducible Workflows', 'Model Packaging', 'Model Deployment', 'Model & Data Drift Monitoring']
      },
      {
        name: 'Pipelines & Serving',
        skills: ['Airflow', 'Kubeflow Pipeline Templates', 'FastAPI', 'REST Inference APIs', 'Jupyter', 'Google Colab']
      },
      {
        name: 'ML Platform & Observability',
        skills: ['Docker', 'Kubernetes', 'Helm', 'Go', 'Kubernetes Operator SDK', 'Prometheus', 'Grafana']
      },
      {
        name: 'Cloud & Automation',
        skills: ['AWS (EC2, S3, IAM, VPC, ECR, EKS, RDS, CloudWatch)', 'Terraform', 'Ansible', 'Jenkins', 'GitLab CI/CD', 'GitHub Actions', 'Linux', 'Bash']
      }
    ],
    work: WORK['ml-engineer'],
    resume: { title: 'ML / MLOps Engineer Resume', docId: '1ekBpnz0SybesEsNtotXeVztdAbtW1mdlquMNopVx7pE' },
    projects: [P.mlopsGenerator, P.driftWatchdog, P.mlflowOperator, P.mlCookbook]
  }
]

/** Direct PDF download of a role's resume (Google Docs export). */
export function resumePdfUrl(role: RoleProfile): string {
  return `https://docs.google.com/document/d/${role.resume.docId}/export?format=pdf`
}

/** Read-only view of a role's resume in Google Docs. */
export function resumeViewUrl(role: RoleProfile): string {
  return `https://docs.google.com/document/d/${role.resume.docId}/view`
}

export const DEFAULT_ROLE_ID: RoleId = 'ai-engineer'

export const ROLE_IDS = ROLES.map((r) => r.id)

export function isRoleId(value: unknown): value is RoleId {
  return typeof value === 'string' && (ROLE_IDS as string[]).includes(value)
}

export function getRole(id: RoleId): RoleProfile {
  return ROLES.find((r) => r.id === id) ?? ROLES[0]
}
