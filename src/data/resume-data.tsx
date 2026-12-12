import { GitHubIcon, LinkedInIcon, TelegramIcon } from '@/components/icons'
import { LinkIcon } from 'lucide-react'

export const RESUME_DATA = {
  name: 'Harshhaa Vardhan Reddy',
  initials: 'HR',
  about:
    'AI Engineer · AI DevOps Engineer · ML / MLOps Engineer — building agentic AI systems, secure MCP platforms, production RAG, cloud-native infrastructure and MLOps tooling.',
  location: 'Hyderabad, India',
  locationLink: 'https://www.google.com/maps/place/Hyderabad',
  avatar: '/assets/avatar.png',
  personalWebsiteUrl: {
    name: 'Portfolio',
    url: 'https://harshhaareddy.com'
  },
  contact: {
    link: {
      name: 'Other Links',
      url: 'https://links.harshhaareddy.com'
    },
    email: {
      name: 'Email',
      at: 'harshhaa03@gmail.com'
    },
    tel: {
      name: 'Phone',
      phoneNumber: '+917674877194'
    },
    social: [
      {
        name: 'GitHub',
        url: 'https://github.com/NotHarshhaa',
        icon: GitHubIcon
      },
      {
        name: 'LinkedIn',
        url: 'https://www.linkedin.com/in/harshhaa-vardhan-reddy',
        icon: LinkedInIcon
      },
      {
        name: 'Telegram',
        url: 'https://t.me/prodevopsguy',
        icon: TelegramIcon
      },
      {
        name: 'Blog',
        url: 'https://blog.harshhaareddy.com',
        icon: LinkIcon
      }
    ]
  },
  education: [
    {
      school: 'Jawaharlal Nehru Technological University, Hyderabad (JNTUH)',
      degree: 'Bachelor of Technology (B.Tech), Computer Science and Engineering',
      start: '2016',
      end: '2020',
      description: []
    }
  ],
  /** Open-source library — shown under "All Open Source" in the Projects section. */
  projects: [
    {
      title: 'Production RAG Platform',
      techStack: ['RAG', 'Python', 'Hybrid Retrieval', 'LLM Evaluation'],
      description:
        'Build, evaluate and operate production-ready RAG applications with document ingestion, hybrid retrieval, grounded responses, evaluation and observability.',
      link: {
        label: 'github.com/NotHarshhaa/production-rag-platform',
        href: 'https://github.com/NotHarshhaa/production-rag-platform'
      },
      category: 'GenAI'
    },
    {
      title: 'RepoSage',
      techStack: ['RAG', 'Python', 'Embeddings', 'LLMs'],
      description:
        'Chat with any public GitHub repository using RAG — clone, index and ask questions about a codebase’s architecture, config and workflows in natural language.',
      link: {
        label: 'github.com/NotHarshhaa/reposage',
        href: 'https://github.com/NotHarshhaa/reposage'
      },
      category: 'GenAI'
    },
    {
      title: 'PromptDeck',
      techStack: ['LLMs', 'Prompt Engineering', 'LLM Evaluation', 'TypeScript'],
      description:
        'Open-source platform to build, test, compare and evaluate prompts across OpenAI, Claude, Gemini, Groq, Ollama and more in one workspace.',
      link: {
        label: 'github.com/NotHarshhaa/promptdeck',
        href: 'https://github.com/NotHarshhaa/promptdeck'
      },
      category: 'LLMOps'
    },
    {
      title: 'ctxlean',
      techStack: ['LLMs', 'Context Optimization', 'Token Budgeting'],
      description:
        'Reduce LLM context bloat, control token usage and improve latency in AI applications without changing the underlying model.',
      link: {
        label: 'github.com/NotHarshhaa/ctxlean',
        href: 'https://github.com/NotHarshhaa/ctxlean'
      },
      category: 'LLMOps'
    },
    {
      title: 'DevOps Agent Kit',
      techStack: ['Go', 'AutoGen', 'LangGraph', 'Kubernetes', 'AI Agents'],
      description:
        'AI-powered reasoning for Kubernetes, Argo CD and Prometheus workflows via a Go CLI, pluggable tool bindings and dual agent brains (AutoGen + LangGraph).',
      link: {
        label: 'github.com/NotHarshhaa/devops-agent-kit',
        href: 'https://github.com/NotHarshhaa/devops-agent-kit'
      },
      category: 'AI Agents'
    },
    {
      title: 'Argus Agent',
      techStack: ['AI Agents', 'HITL', 'DevOps', 'Python'],
      description:
        'Model-agnostic AI agent for DevOps and production engineering that observes, reasons, proposes and acts with human approval.',
      link: {
        label: 'github.com/NotHarshhaa/argus-agent',
        href: 'https://github.com/NotHarshhaa/argus-agent'
      },
      category: 'AI Agents'
    },
    {
      title: 'KubePilot',
      techStack: ['Multi-Agent Systems', 'Kubernetes', 'AI Agents'],
      description:
        'Multi-agent AI platform that helps teams build, deploy, observe, secure and operate Kubernetes applications through specialised agents.',
      link: {
        label: 'github.com/NotHarshhaa/kubepilot',
        href: 'https://github.com/NotHarshhaa/kubepilot'
      },
      category: 'AI Agents'
    },
    {
      title: 'DevOps Agent Skills',
      techStack: ['Agent Skills', 'Claude', 'DevOps', 'Kubernetes'],
      description:
        'Reusable agent skills for incident response, infrastructure auditing, Kubernetes, Terraform, CI/CD, observability and security.',
      link: {
        label: 'github.com/NotHarshhaa/devops-skills',
        href: 'https://github.com/NotHarshhaa/devops-skills'
      },
      category: 'AI Agents'
    },
    {
      title: 'MLOps Model Monitoring',
      techStack: ['MLOps', 'MLflow', 'Python', 'Model Monitoring'],
      description:
        'End-to-end MLOps reference project for training, tracking, deploying and monitoring machine-learning models in production.',
      link: {
        label: 'github.com/NotHarshhaa/mlops-model-monitoring',
        href: 'https://github.com/NotHarshhaa/mlops-model-monitoring'
      },
      category: 'MLOps'
    },
    {
      title: 'Terraform Cost Predictor',
      techStack: ['Machine Learning', 'Terraform', 'Python', 'FinOps'],
      description:
        'ML-powered tool that analyses Terraform configurations and predicts estimated monthly cloud cost before deployment.',
      link: {
        label: 'github.com/NotHarshhaa/terraform-cost-predictor',
        href: 'https://github.com/NotHarshhaa/terraform-cost-predictor'
      },
      category: 'MLOps'
    },
    {
      title: 'Real-Time DevOps Projects Hub',
      techStack: ['AWS', 'Terraform', 'Docker', 'Kubernetes', 'DevOps', 'ArgoCD'],
      description:
        'A dedicated platform featuring real-time enterprise DevOps & Cloud projects, spanning CI/CD, Kubernetes orchestration, Terraform IaC, and SRE monitoring.',
      link: {
        label: 'projects.prodevopsguytech.com',
        href: 'https://projects.prodevopsguytech.com'
      },
      category: 'Platform & IDP',
      architecture:
        'Next.js web application deployed via automated GitHub Actions CI/CD workflows, backed by modular Terraform configurations for AWS & Azure multi-cloud sandbox environments.',
      highlights: [
        'Curated 40+ production-grade DevOps & Cloud project blueprints',
        'Complete end-to-end IaC pipelines using Terraform and Ansible',
        'Container orchestration guides with Kubernetes and Helm chart configurations',
        'Full observability integrations with Prometheus, Grafana, and Loki'
      ],
      metrics: [
        { label: 'Projects', value: '40+' },
        { label: 'Cloud Providers', value: 'AWS / Azure' },
        { label: 'Automation', value: '100% CI/CD' }
      ]
    },
    {
      title: 'Ultimate DevOps & Cloud Docs Portal',
      techStack: ['AWS', 'Azure', 'DevOps', 'Docs', 'Platform Engineering'],
      description:
        '900+ handpicked resources, architecture blueprints, and docs for AWS, Azure, and DevOps — learning content for engineers at all levels.',
      link: {
        label: 'docs.prodevopsguytech.com',
        href: 'https://docs.prodevopsguytech.com'
      },
      category: 'Knowledge Platform',
      architecture:
        'Automated documentation portal indexed by topic with CI/CD content validation, automated link integrity checking, and markdown parsing.',
      highlights: [
        'Comprehensive documentation hub with 900+ handpicked engineering resources',
        'Structured learning paths for Platform Engineers, DevOps Engineers, and SREs',
        'Interactive architecture diagrams and cheatsheets for rapid reference'
      ],
      metrics: [
        { label: 'Resources', value: '900+' },
        { label: 'Topics', value: '25+' },
        { label: 'Audience', value: 'Global Engineers' }
      ]
    },
    {
      title: 'DevOps Repositories Central Hub',
      techStack: ['GitHub', 'DevOps', 'Terraform', 'Automation'],
      description:
        'Major repositories curated and organized — from automation scripts to infra as code to interview prep.',
      link: {
        label: 'repos.prodevopsguytech.com',
        href: 'https://repos.prodevopsguytech.com'
      },
      category: 'Open Source Hub',
      architecture:
        'Static catalog powered by GitHub API webhooks and automated metadata synchronization to showcase open-source repositories and scripts.',
      highlights: [
        'Catalog of open-source automation scripts and Terraform modules',
        'Categorized by Infrastructure as Code, CI/CD, Containerization, and Security',
        'Direct links to cloneable starter repos and deployment templates'
      ],
      metrics: [
        { label: 'Repositories', value: '30+' },
        { label: 'License', value: 'MIT' }
      ]
    },
    {
      title: 'DevOps Real-Time Projects',
      techStack: ['DevOps', 'Projects', 'Kubernetes', 'CI/CD'],
      description:
        'Beginner → advanced real-world DevOps projects for hands-on learning with production architectures.',
      link: {
        label: 'github.com/NotHarshhaa/DevOps-Projects',
        href: 'https://github.com/NotHarshhaa/DevOps-Projects'
      },
      category: 'Hands-on Repository',
      architecture:
        'Monorepo containing end-to-end DevOps project implementations with Dockerfiles, Helm charts, Jenkinsfiles, and GitHub Actions workflows.',
      highlights: [
        'Complete three-tier microservice architectures deployed on Kubernetes',
        'Automated security scanning with SonarQube, Trivy, and OWASP Dependency-Check',
        'GitOps deployment pipelines using ArgoCD and automated canary releases'
      ],
      metrics: [
        { label: 'Projects', value: '20+' },
        { label: 'Pipelines', value: 'GitHub Actions / Jenkins' }
      ]
    },
    {
      title: 'AWS Real-Time Projects',
      techStack: ['AWS', 'DevOps', 'Terraform', 'EKS'],
      description:
        'Production-grade AWS deployments and hands-on cloud projects for platform engineering and certification prep.',
      link: {
        label: 'github.com/NotHarshhaa/AWS-Projects',
        href: 'https://github.com/NotHarshhaa/AWS-Projects'
      },
      category: 'Cloud Engineering',
      architecture:
        'AWS infrastructure blueprints provisioned via Terraform modules spanning VPCs, EKS clusters, ECS Fargate, ALB, RDS, and CloudWatch alarms.',
      highlights: [
        'High-availability multi-AZ VPC architecture with private subnets and NAT Gateways',
        'Production EKS cluster deployment with managed node groups and IAM Roles for Service Accounts (IRSA)',
        'Serverless microservices with AWS Lambda, API Gateway, and DynamoDB'
      ],
      metrics: [
        { label: 'AWS Services', value: '15+' },
        { label: 'IaC Tool', value: 'Terraform' }
      ]
    },
    {
      title: 'Into the DevOps',
      techStack: ['DevOps', 'Interview', 'Kubernetes', 'Linux'],
      description:
        'Comprehensive DevOps interview guide covering Linux, AWS, Kubernetes, Terraform, Docker, and platform design.',
      link: {
        label: 'github.com/NotHarshhaa/into-the-devops',
        href: 'https://github.com/NotHarshhaa/into-the-devops'
      },
      category: 'Technical Guide',
      architecture:
        'Curated technical knowledge base covering real-world scenario questions, architecture trade-offs, and system design for Platform Engineers.',
      highlights: [
        'Deep dives into Linux kernel internals, networking, and system calls',
        'Troubleshooting scenarios for Kubernetes crash looping and OOMKilled pods',
        'Cloud security, IAM least-privilege, and compliance best practices'
      ],
      metrics: [
        { label: 'Questions', value: '550+' },
        { label: 'Domains', value: '8 Core Areas' }
      ]
    },
    {
      title: 'Kubernetes Learning Path',
      techStack: ['Kubernetes', 'Helm', 'Docker', 'GitOps'],
      description:
        'Step-by-step Kubernetes roadmap and CKA preparation from beginner to production cluster administration.',
      link: {
        label: 'github.com/NotHarshhaa/kubernetes-learning-path',
        href: 'https://github.com/NotHarshhaa/kubernetes-learning-path'
      },
      category: 'Container Orchestration',
      architecture:
        'Curriculum repository with step-by-step declarative manifests, Kustomize overlays, and Helm charts for learning Kubernetes cluster administration.',
      highlights: [
        'Comprehensive coverage of Pod lifecycle, Deployments, StatefulSets, and DaemonSets',
        'Cluster networking with CoreDNS, CNI plugins (Calico/Flannel), and Ingress Controllers',
        'CKA and CKAD preparation exercises with simulated exam challenges'
      ],
      metrics: [
        { label: 'Modules', value: '12' },
        { label: 'Labs', value: '50+' }
      ]
    },
    {
      title: 'From Docker to Kubernetes',
      techStack: ['Docker', 'Kubernetes', 'Containers'],
      description:
        'Hands-on learning path from containerization fundamentals to real-world Kubernetes deployments.',
      link: {
        label: 'github.com/NotHarshhaa/From-Docker-to-Kubernetes',
        href: 'https://github.com/NotHarshhaa/From-Docker-to-Kubernetes'
      },
      category: 'Containers & Microservices',
      architecture:
        'Hands-on tutorial series guiding engineers from multi-stage Dockerfiles and container optimization to Kubernetes cluster manifests.',
      highlights: [
        'Multi-stage Docker builds reducing image sizes by over 70%',
        'Local cluster development with Minikube, KinD, and Docker Desktop',
        'Translating Docker Compose stacks into scalable Kubernetes manifests'
      ],
      metrics: [
        { label: 'Size Reduction', value: '70%+' },
        { label: 'Tooling', value: 'Docker / K8s' }
      ]
    },
    {
      title: 'DevOps Monitoring in a Box',
      techStack: ['Prometheus', 'Grafana', 'Loki', 'Observability'],
      description:
        'Ready-to-use monitoring platform — Prometheus, Grafana, Loki, Alertmanager, and Node Exporter with one command.',
      link: {
        label: 'github.com/NotHarshhaa/devops-monitoring-in-a-box',
        href: 'https://github.com/NotHarshhaa/devops-monitoring-in-a-box'
      },
      category: 'Observability & SRE',
      architecture:
        'Full observability stack packaged with Docker Compose and Kubernetes Helm charts, pre-configured with scrape configs and dashboard JSON templates.',
      highlights: [
        'One-command setup for Prometheus, Grafana, Loki, and Alertmanager',
        '15+ pre-configured dashboards for system metrics, container performance, and logs',
        'Alerting rules for CPU saturation, memory exhaustion, and service unavailability'
      ],
      metrics: [
        { label: 'Setup Time', value: '< 2 mins' },
        { label: 'Dashboards', value: '15+ Ready' }
      ]
    },
    {
      title: 'AWS | GCP | Azure — Cloud Projects Workshop',
      techStack: ['AWS', 'GCP', 'Azure', 'Terraform', 'DevOps'],
      description:
        'Hands-on multi-cloud projects designed for real-world experience, portfolio building, and enterprise certifications.',
      link: {
        label: 'github.com/NotHarshhaa/AWS-GCP-Azure-Cloud-Projects-Workshop',
        href: 'https://github.com/NotHarshhaa/AWS-GCP-Azure-Cloud-Projects-Workshop'
      },
      category: 'Multi-Cloud Engineering',
      architecture:
        'Multi-provider Terraform workspaces and deployment scripts standardizing networking, compute, and database architectures across AWS, Azure, and GCP.',
      highlights: [
        'Standardized infrastructure templates across AWS, GCP, and Azure',
        'Automated CI/CD validation pipelines across heterogeneous cloud providers',
        'Cost comparison and FinOps optimization blueprints'
      ],
      metrics: [
        { label: 'Cloud Providers', value: '3 (AWS/GCP/Azure)' },
        { label: 'IaC Coverage', value: '100% Terraform' }
      ]
    },
    {
      title: 'DevOps Environment Toolkit for Beginners',
      techStack: ['DevOps', 'Automation', 'Bash', 'Docker'],
      description:
        'Ready-to-use local environment setup script with essential CLI tools, container runtimes, and linters.',
      link: {
        label: 'github.com/NotHarshhaa/devops-environment-toolkit-beginners',
        href: 'https://github.com/NotHarshhaa/devops-environment-toolkit-beginners'
      },
      category: 'Developer Experience',
      architecture:
        'Idempotent shell and PowerShell automation scripts packaging Docker, kubectl, Helm, Terraform, and AWS CLI setup.',
      highlights: [
        'One-command setup script configuring complete local development workstation',
        'Automated PATH configuration, completion scripts, and version pinning',
        'Cross-platform support for Linux (Ubuntu/Debian) and Windows WSL2'
      ],
      metrics: [
        { label: 'Onboarding Time', value: '< 10 mins' },
        { label: 'Tools Configured', value: '12+ Core CLIs' }
      ]
    },
    {
      title: 'Awesome DevOps Cloud UI',
      techStack: ['DevOps', 'UI Tools', 'Kubernetes', 'Cloud'],
      description:
        'Curated catalog of top open-source GUI and web-based tools for Kubernetes management, CI/CD visualization, and cloud operations.',
      link: {
        label: 'github.com/NotHarshhaa/awesome-devops-cloud-ui',
        href: 'https://github.com/NotHarshhaa/awesome-devops-cloud-ui'
      },
      category: 'Developer Experience',
      architecture:
        'Categorized open-source repository ranking graphical management tools, dashboard interfaces, and terminal UIs for cloud engineers.',
      highlights: [
        'Curated UI tools for Kubernetes (Lens, Octant, K9s, Headlamp)',
        'Visual CI/CD pipeline monitors and GitOps dashboards',
        'Interactive community evaluation rubrics and feature comparisons'
      ],
      metrics: [
        { label: 'Tools Curated', value: '80+' },
        { label: 'Categories', value: '10' }
      ]
    },
    {
      title: 'AWS Terraform Workshop',
      techStack: ['Terraform', 'AWS', 'IaC', 'DevOps'],
      description:
        'Modular, battle-tested guide to setting up production AWS infrastructure using declarative Terraform.',
      link: {
        label: 'github.com/NotHarshhaa/AWS-Terraform-Workshop',
        href: 'https://github.com/NotHarshhaa/AWS-Terraform-Workshop'
      },
      category: 'Infrastructure as Code',
      architecture:
        'Modular Terraform repository structured into reusable root and child modules with remote S3 backend and DynamoDB state locking.',
      highlights: [
        'Step-by-step migration from monolithic configs to composable child modules',
        'Zero-trust security rules and automated tfsec / tflint verification',
        'Production VPC, Auto Scaling Group, Application Load Balancer, and RDS setup'
      ],
      metrics: [
        { label: 'IaC Modules', value: '6 Modular Blocks' },
        { label: 'State Safety', value: 'DynamoDB Lock' }
      ]
    },
    {
      title: 'CI/CD on EKS using GitHub Actions',
      techStack: ['CI/CD', 'EKS', 'GitHub Actions', 'Terraform', 'Kubernetes'],
      description:
        'Automated CI/CD pipeline for building, testing, and deploying microservices to Amazon EKS using GitHub Actions and Helm.',
      link: {
        label: 'github.com/NotHarshhaa/CI-CD_EKS-GitHub_Actions',
        href: 'https://github.com/NotHarshhaa/CI-CD_EKS-GitHub_Actions'
      },
      category: 'CI/CD & Kubernetes',
      architecture:
        'GitHub Actions workflow with OIDC authentication to AWS, pushing multi-arch images to ECR and rolling updates to Amazon EKS via Helm.',
      highlights: [
        'Keyless AWS authentication using GitHub Actions OIDC (no long-lived credentials)',
        'Automated image vulnerability scanning via Trivy before registry push',
        'Zero-downtime rolling updates with Kubernetes readiness and liveness probes'
      ],
      metrics: [
        { label: 'Deploy Time', value: '< 4 mins' },
        { label: 'Security', value: 'OIDC Keyless' }
      ]
    },
    {
      title: 'Amazon EKS Cluster with Terraform',
      techStack: ['Terraform', 'EKS', 'Kubernetes', 'AWS'],
      description:
        'Production-ready Terraform module for provisioning highly available Amazon EKS clusters with managed node groups.',
      link: {
        label: 'github.com/NotHarshhaa/eks-cluster-terraform',
        href: 'https://github.com/NotHarshhaa/eks-cluster-terraform'
      },
      category: 'Infrastructure as Code',
      architecture:
        'Terraform blueprint deploying VPC, private subnets, NAT Gateways, EKS control plane, and managed node groups with IAM least privilege.',
      highlights: [
        'Multi-AZ high availability with private worker nodes and public ingress',
        'Integrated AWS Load Balancer Controller and ExternalDNS add-ons',
        'Automated cluster autoscaling and EBS CSI storage drivers'
      ],
      metrics: [
        { label: 'Availability', value: 'Multi-AZ 99.95%' },
        { label: 'IaC', value: '100% Terraform' }
      ]
    },
    {
      title: 'DevOps Tools Collection',
      techStack: ['DevOps', 'Automation', 'Linux', 'Security'],
      description:
        'Comprehensive collection of essential DevOps utilities for build automation, deployment, monitoring, and security.',
      link: {
        label: 'github.com/NotHarshhaa/devops-tools',
        href: 'https://github.com/NotHarshhaa/devops-tools'
      },
      category: 'Platform Engineering',
      architecture:
        'Catalog and installation framework organizing modern tools for CI/CD, GitOps, SRE, container security, and cloud cost management.',
      highlights: [
        'Quick-install automation and verification test suites',
        'Categorized into CI/CD, GitOps, Observability, and DevSecOps',
        'Includes configuration templates for enterprise environments'
      ],
      metrics: [
        { label: 'Tools', value: '50+' },
        { label: 'Automation', value: 'Shell / Python' }
      ]
    },
    {
      title: 'DevOps Cheatsheet',
      techStack: ['DevOps', 'Cheatsheets', 'Kubernetes', 'Linux', 'Terraform'],
      description:
        'High-density, quick-reference DevOps cheatsheets covering Docker, Kubernetes, Terraform, Linux commands, and CI/CD.',
      link: {
        label: 'github.com/NotHarshhaa/devops-cheatsheet',
        href: 'https://github.com/NotHarshhaa/devops-cheatsheet'
      },
      category: 'Technical Guide',
      architecture:
        'Curated markdown reference repository with syntax tables, flags, and common command patterns for rapid terminal troubleshooting.',
      highlights: [
        'Immediate terminal reference for kubectl, docker, git, and terraform commands',
        'Kubernetes pod debug recipes (exec, port-forward, ephemeral containers)',
        'Linux networking and performance diagnostics commands (ip, ss, netstat, curl)'
      ],
      metrics: [
        { label: 'Topics', value: '10 Core Tools' },
        { label: 'Stars / Readers', value: 'Global Engineers' }
      ]
    },
    {
      title: 'DevOps Interview Questions',
      techStack: ['DevOps', 'Interview', 'Kubernetes', 'Terraform', 'CI/CD'],
      description:
        '2,200+ DevOps, SRE and Platform Engineering interview questions with in-depth technical explanations.',
      link: {
        label: 'github.com/NotHarshhaa/DevOps-Interview-Questions',
        href: 'https://github.com/NotHarshhaa/DevOps-Interview-Questions'
      },
      category: 'Technical Guide',
      architecture:
        'Curated technical guide covering scenario-based questions, outage postmortems, architecture trade-offs, and behavioral scenarios.',
      highlights: [
        'Real-world system design questions for high-availability platforms',
        'Troubleshooting complex Kubernetes cluster and network partition issues',
        'Detailed answers on CI/CD pipelines, GitOps, and cloud security governance'
      ],
      metrics: [
        { label: 'Questions', value: '2,200+' },
        { label: 'Community', value: '10k+ Engineers' }
      ]
    },
    {
      title: 'Certified Kubernetes Administrator (CKA) Prep',
      techStack: ['Kubernetes', 'CKA', 'Cluster Admin', 'Linux'],
      description:
        'Hands-on lab repository and exam guide to mastering Kubernetes cluster administration and passing the CKA certification.',
      link: {
        label: 'github.com/NotHarshhaa/Certified_Kubernetes_Administrator',
        href: 'https://github.com/NotHarshhaa/Certified_Kubernetes_Administrator'
      },
      category: 'Container Orchestration',
      architecture:
        'Hands-on lab scenarios replicating exam tasks — cluster backup/restore with etcd, network policies, RBAC, and troubleshooting.',
      highlights: [
        'Practice scenarios for etcd snapshot save and restore operations',
        'Cluster upgrade exercises using kubeadm with zero-downtime drain/uncordon',
        'RBAC role and rolebinding configuration with certificate signing requests'
      ],
      metrics: [
        { label: 'Labs', value: '30+ Practice Tasks' },
        { label: 'Target', value: 'CKA Exam' }
      ]
    },
    {
      title: 'DevOps Tool Installer Scripts',
      techStack: ['Automation', 'Linux', 'Bash', 'PowerShell'],
      description:
        'Automated installation and verification scripts for essential DevOps & cloud tools on Linux and Windows.',
      link: {
        label: 'github.com/NotHarshhaa/DevOps-Tool-Installer',
        href: 'https://github.com/NotHarshhaa/DevOps-Tool-Installer'
      },
      category: 'Automation & Scripting',
      architecture:
        'Idempotent bash and PowerShell installation suite with checksum verification and automatic package manager detection.',
      highlights: [
        'Installs Docker, kubectl, Helm, Terraform, AWS CLI, and jq in minutes',
        'Verifies binary checksums and creates standard shell aliases',
        'Supports Debian/Ubuntu, RHEL/CentOS, and Windows systems'
      ],
      metrics: [
        { label: 'Platforms', value: 'Linux / Windows' },
        { label: 'Install Time', value: '< 3 mins' }
      ]
    },
    {
      title: 'Azure Cloud Resources Hub',
      techStack: ['Azure', 'Cloud', 'DevOps', 'AKS'],
      description:
        'Curated list of Azure platform resources, architecture blueprints, CLI commands, and enterprise best practices.',
      link: {
        label: 'github.com/NotHarshhaa/azure-all_in_one',
        href: 'https://github.com/NotHarshhaa/azure-all_in_one'
      },
      category: 'Cloud Engineering',
      architecture:
        'Categorized repository indexing Azure Resource Manager (ARM), Bicep, and Terraform modules for AKS, App Services, and VNets.',
      highlights: [
        'Azure Kubernetes Service (AKS) production deployment patterns',
        'Azure Virtual Network peering, NSG rules, and Private Endpoints',
        'Azure DevOps CI/CD pipeline YAML templates and agent setup'
      ],
      metrics: [
        { label: 'Services Covered', value: '20+ Azure Services' },
        { label: 'IaC Patterns', value: 'Terraform & Bicep' }
      ]
    },
    {
      title: 'ECR to ECS Deployment with GitHub Actions',
      techStack: ['Terraform', 'ECS', 'GitHub Actions', 'Docker', 'AWS'],
      description:
        'Automated deployment pipeline for containerized Python applications to AWS ECS Fargate using GitHub Actions and Terraform.',
      link: {
        label: 'github.com/NotHarshhaa/tf-ecr-ecs-gh-deploy',
        href: 'https://github.com/NotHarshhaa/tf-ecr-ecs-gh-deploy'
      },
      category: 'CI/CD & Containers',
      architecture:
        'Serverless container deployment pipeline using GitHub Actions to build Docker images, push to Amazon ECR, and trigger ECS task updates.',
      highlights: [
        'Serverless container orchestration using AWS ECS Fargate and ALB',
        'Automated task definition revision updates via GitHub Actions workflow',
        'Terraform-managed IAM roles, log groups, and Application Load Balancer'
      ],
      metrics: [
        { label: 'Compute', value: 'AWS ECS Fargate' },
        { label: 'Deployment', value: 'Zero-Downtime Rolling' }
      ]
    }
  ],
  certifications: [
    {
      title: 'Claude Certified Architect, Foundations (CCA)',
      issuer: 'Anthropic',
      issueDate: '2026',
      badges: ['Anthropic', 'GenAI']
    },
    {
      title: 'Microsoft Certified: Azure AI Engineer (AI-103)',
      issuer: 'Microsoft',
      issueDate: '2026',
      badges: ['Microsoft', 'AI']
    },
    {
      title: 'AWS Certified AI Practitioner (AIF-C01)',
      issuer: 'Amazon Web Services',
      issueDate: '2026',
      badges: ['AWS', 'AI']
    },
    {
      title: 'Google AI Essentials',
      issuer: 'Google',
      issueDate: '2026',
      badges: ['Google', 'AI']
    },
    {
      title: 'Generative AI with Large Language Models',
      issuer: 'DeepLearning.AI',
      issueDate: '2025',
      badges: ['DeepLearning.AI', 'GenAI']
    }
  ]
}
