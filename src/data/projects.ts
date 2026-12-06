import type { Project } from '../types';

/**
 * All projects live here. To add one, copy an entry and change the fields.
 * Rules used for this file:
 *  - Only facts you gave are written down. No results, metrics, screenshots or repository URLs are invented.
 *  - Any field left undefined (or an empty array) shows an editable placeholder on the project page.
 *  - `architecture.draft: true` marks a diagram built from the technologies and aspects listed,
 *    not from the real implementation. Refine the stages, then remove `draft`.
 */
export const projects: Project[] = [
  /* ------------------------------ 01 · AI ENGINEERING ------------------------------ */
  {
    slug: 'agents-marketplace',
    title: 'Decentralized AI Agents Marketplace',
    subtitle: 'Final year engineering project',
    domain: 'ai',
    featured: true,
    featuredOrder: 1,
    context: 'Final Year Engineering Project · Talan Tunisia · February – June 2026',
    summary:
      'A decentralized platform for publishing, discovering, and executing specialized AI agents, with validation of their work and an on-chain identity and reputation.',
    technologies: [
      'Python',
      'FastAPI',
      'LangGraph',
      'LangChain',
      'Docker',
      'Solidity',
      'PostgreSQL',
      'React',
      'IPFS',
      'Base Sepolia',
    ],
    keyAspects: [
      'Multi-agent orchestration',
      'AI agent discovery and execution',
      'Multi-judge validation and evaluation',
      'On-chain identity and reputation mechanisms',
      'Isolated Docker execution',
      'AI reliability and trust mechanisms',
    ],
    problem:
      'Autonomous AI agents are hard to trust and hard to pay. There is no shared way to verify who an agent is, to check that it really did the work it claims, to settle payment for it, and to carry its track record from one task to the next. The project addresses these four locks: trust, verification, payment and reputation.',
    objectives: [
      'Let providers publish specialized agents and let users discover and run them.',
      'Execute each agent in an isolated environment with traceable actions.',
      'Validate outputs through a panel of AI judges instead of a single opinion.',
      'Anchor agent identity and reputation on-chain so they are portable and verifiable.',
    ],
    approach: [
      'A planner decomposes a task into a graph of subtasks (DAG), and each subtask is handled by a single agent.',
      'Each agent runs in a Docker sandbox that records API calls, tool use and tokens, so its work can be audited.',
      'A validation jury of LLM judges scores the trace, the quality of the response and the tool usage, using a commit-reveal consensus.',
      'Identity, staking and reputation follow the ERC-8004 model, with metadata on IPFS and contracts deployed on Base Sepolia.',
      'Reputation is computed with an EigenTrust-style trust graph and feeds the matching of agents to future tasks.',
    ],
    architecture: {
      stages: [
        { label: 'Client', detail: 'React interface with wallet connection to browse agents and submit tasks.' },
        { label: 'Backend API', detail: 'FastAPI service coordinating tasks and persisting state in PostgreSQL.' },
        { label: 'Planner', detail: 'LangGraph-based planner splitting a task into a DAG of subtasks and matching agents.' },
        { label: 'Sandbox', detail: 'Docker isolation per execution, with traces of API calls, tools and tokens.' },
        { label: 'Validation jury', detail: 'LLM-as-judge panel checking trace, response quality and tool use, with commit-reveal consensus.' },
        { label: 'On-chain layer', detail: 'Identity, staking, reputation and validation registries on Base Sepolia, metadata on IPFS.' },
      ],
    },
    contributions: [],
    challenges: [],
    screenshots: [],
    links: {},
  },
  {
    slug: 'ai-compliance-assistant',
    title: 'AI Compliance Assistant',
    subtitle: 'Multimodal RAG',
    domain: 'ai',
    featured: true,
    featuredOrder: 2,
    summary:
      'A multimodal RAG assistant that analyzes documents using OCR and vision-language models, retrieves evidence with a hybrid strategy, and measures hallucinations and retrieval quality with RAGAS.',
    technologies: ['Python', 'RAG', 'OCR', 'Vision-Language Models', 'Hybrid Retrieval', 'RAGAS'],
    keyAspects: [
      'Intelligent document analysis',
      'Multimodal information extraction',
      'Hybrid retrieval',
      'OCR and visual document understanding',
      'Retrieval quality optimization',
      'Hallucination evaluation',
    ],
    problem:
      'Compliance documents mix running text, tables, scans and visual elements that text-only retrieval handles poorly, and an unsupported answer is costly. The assistant needs to read the whole document, retrieve the right evidence and be measurable on how faithful its answers are.',
    objectives: [
      'Extract information from text and from visual or scanned content.',
      'Retrieve relevant passages with a hybrid approach.',
      'Optimize and evaluate retrieval quality.',
      'Evaluate hallucinations in generated answers.',
    ],
    architecture: {
      draft: true,
      stages: [
        { label: 'Documents', detail: 'Input documents, including scanned and visual content.' },
        { label: 'OCR & VLM extraction', detail: 'OCR and vision-language models turn visual documents into usable content.' },
        { label: 'Indexing', detail: 'Extracted content prepared and indexed for retrieval.' },
        { label: 'Hybrid retrieval', detail: 'Combined retrieval strategy to find supporting evidence.' },
        { label: 'LLM answer', detail: 'Answer generated from the retrieved context.' },
        { label: 'RAGAS evaluation', detail: 'Retrieval quality and hallucination evaluation.' },
      ],
    },
  },
  {
    slug: 'secure-knowledge-assistant',
    title: 'Secure Knowledge Assistant',
    subtitle: 'Secure Agentic RAG',
    domain: 'ai',
    summary:
      'An agentic RAG assistant built with security in mind: access control, protection of sensitive information, exploration of prompt injection and isolated execution.',
    technologies: ['LangChain', 'MCP', 'RAG', 'Docker'],
    keyAspects: [
      'Secure agentic workflows',
      'Knowledge retrieval',
      'Prompt injection exploration',
      'Access control',
      'Sensitive information protection',
      'Isolated execution',
    ],
    problem:
      'Agents that can retrieve knowledge and call tools expose new attack surfaces. Prompt injection, unauthorized access and leakage of sensitive information have to be considered as part of the design, not added afterwards.',
    objectives: [
      'Provide knowledge retrieval through an agentic workflow.',
      'Restrict what each user can access.',
      'Explore prompt injection and protect sensitive information.',
      'Run tool execution in an isolated environment.',
    ],
    architecture: {
      draft: true,
      stages: [
        { label: 'User query', detail: 'Incoming request, potentially hostile.' },
        { label: 'Access control', detail: 'Checks what the user is allowed to see.' },
        { label: 'Agent (LangChain + MCP)', detail: 'Agentic workflow using tools exposed through MCP.' },
        { label: 'Retrieval', detail: 'RAG over the knowledge base.' },
        { label: 'Isolated execution', detail: 'Docker-based isolation for tool execution.' },
        { label: 'Response protection', detail: 'Protection of sensitive information before answering.' },
      ],
    },
  },
  {
    slug: 'convexia',
    title: 'CONVEXIA',
    subtitle: 'B2B Lead Intelligence & Automation',
    domain: 'ai',
    featured: true,
    featuredOrder: 3,
    context: 'AI Engineering Internship · Talan Tunisia · July – August 2025',
    summary:
      'A multi-agent system that automates prospect research, extracts and enriches leads, qualifies them with the GPCT framework, matches them to an Ideal Customer Profile and evaluates results with LLM-as-a-Judge.',
    technologies: ['Python', 'FastAPI', 'React', 'LangGraph', 'MongoDB', 'RAG'],
    keyAspects: [
      'Multi-agent orchestration',
      'Automated prospect research',
      'Lead extraction and enrichment',
      'GPCT lead qualification',
      'Ideal Customer Profile matching',
      'LLM-as-a-Judge evaluation',
    ],
    problem:
      'Finding and qualifying B2B prospects is slow and manual: research, enrichment and qualification are repeated for every lead. CONVEXIA automates this workflow with cooperating agents.',
    objectives: [
      'Automate prospect research and lead enrichment.',
      'Qualify leads with the GPCT framework and match them to an Ideal Customer Profile.',
      'Evaluate the quality of agent outputs with an LLM judge.',
    ],
    architecture: {
      draft: true,
      stages: [
        { label: 'Prospect research', detail: 'Agents search for companies and contacts.' },
        { label: 'Extraction & enrichment', detail: 'Lead data extracted and enriched, stored in MongoDB.' },
        { label: 'GPCT qualification', detail: 'Leads qualified with the GPCT framework.' },
        { label: 'ICP matching', detail: 'Matching against the Ideal Customer Profile.' },
        { label: 'LLM-as-a-Judge', detail: 'Automated evaluation of outputs.' },
        { label: 'API & interface', detail: 'FastAPI backend and React frontend.' },
      ],
    },
  },

  /* ------------------------------ 02 · DATA SCIENCE ------------------------------ */
  {
    slug: 'truesight',
    title: 'TrueSight',
    subtitle: 'Fake Review Detection',
    domain: 'data',
    featured: true,
    featuredOrder: 4,
    summary:
      'Fake review classification comparing a CNN with a RoBERTa-base model, with Integrated Gradients used to explain what the models rely on.',
    technologies: ['Python', 'Pandas', 'NLTK', 'CNN', 'RoBERTa-base', 'Integrated Gradients'],
    keyAspects: [
      'Fake review classification',
      'Deep learning model comparison',
      'Natural language processing',
      'Explainable AI',
      'Model interpretation',
    ],
    problem:
      'Fake reviews distort decisions and are difficult to spot by reading. The project builds classifiers and, just as importantly, looks at why a review is flagged.',
    objectives: [
      'Classify reviews as genuine or fake.',
      'Compare a CNN with a transformer-based model.',
      'Explain predictions with Integrated Gradients.',
    ],
    architecture: {
      draft: true,
      stages: [
        { label: 'Review dataset' },
        { label: 'Preprocessing', detail: 'Cleaning and text processing with Pandas and NLTK.' },
        { label: 'Modeling', detail: 'CNN and RoBERTa-base classifiers.' },
        { label: 'Evaluation', detail: 'Comparison of the two models.' },
        { label: 'Explainability', detail: 'Integrated Gradients to interpret predictions.' },
      ],
    },
  },
  {
    slug: 'compound-emotion-recognition',
    title: 'Compound Emotion Recognition',
    subtitle: 'Computer vision & machine learning',
    domain: 'data',
    summary:
      'Recognition of compound human emotions, approached as a computer vision and machine learning problem.',
    technologies: [],
    keyAspects: ['Compound emotion recognition', 'Computer vision', 'Machine learning'],
  },
  {
    slug: 'heart-disease-clustering',
    title: 'Heart Disease Analysis & Clustering',
    subtitle: 'Unsupervised learning',
    domain: 'data',
    summary:
      'Exploratory analysis and unsupervised learning on heart disease data: dimensionality reduction, clustering and interpretation of the resulting groups.',
    technologies: ['Python', 'Pandas', 'PCA', 'MCA', 'K-means', 'Hierarchical Clustering'],
    keyAspects: [
      'Exploratory data analysis',
      'Statistical patterns',
      'Dimensionality reduction',
      'Unsupervised learning',
      'Cluster interpretation',
    ],
    objectives: [
      'Explore the dataset and its statistical patterns.',
      'Reduce dimensionality with PCA and MCA.',
      'Group patients with K-means and hierarchical clustering, then interpret the clusters.',
    ],
    architecture: {
      draft: true,
      stages: [
        { label: 'Dataset' },
        { label: 'Exploratory analysis' },
        { label: 'PCA / MCA', detail: 'Dimensionality reduction for numerical and categorical variables.' },
        { label: 'Clustering', detail: 'K-means and hierarchical clustering.' },
        { label: 'Interpretation', detail: 'Reading the clusters.' },
      ],
    },
  },
  {
    slug: 'brfss-diabetes-analysis',
    title: 'BRFSS Diabetes Statistical Analysis',
    subtitle: 'Large-scale statistical analysis',
    domain: 'data',
    summary:
      'Statistical analysis of a large survey dataset on diabetes: hypothesis testing, confounding factors and logistic regression.',
    technologies: ['Python', 'Pandas', 'Statistical Analysis', 'Chi-square', 'Logistic Regression'],
    keyAspects: [
      'Large-scale dataset analysis',
      'Statistical hypothesis testing',
      'Confounding factor analysis',
      'Logistic regression',
      'Data-driven interpretation',
    ],
    dataset: 'BRFSS (Behavioral Risk Factor Surveillance System)',
    objectives: [
      'Test relationships between risk factors and diabetes.',
      'Account for confounding factors.',
      'Model the outcome with logistic regression and interpret it.',
    ],
    architecture: {
      draft: true,
      stages: [
        { label: 'BRFSS data' },
        { label: 'Cleaning', detail: 'Preparation of a large dataset with Pandas.' },
        { label: 'Hypothesis tests', detail: 'Chi-square tests.' },
        { label: 'Confounders', detail: 'Analysis of confounding factors.' },
        { label: 'Logistic regression' },
        { label: 'Interpretation' },
      ],
    },
  },

  /* ------------------------------ 03 · SOFTWARE ------------------------------ */
  {
    slug: 'university-document-management',
    title: 'University Document Management System',
    subtitle: 'Full-stack application',
    domain: 'software',
    summary:
      'A full-stack document management application for a university, with an Angular frontend, Spring Boot backend services and JWT-based authentication and authorization.',
    technologies: ['Angular', 'Spring Boot', 'Java', 'JWT'],
    keyAspects: ['Full-stack architecture', 'Document management', 'Backend services', 'Authentication and authorization'],
    architecture: {
      draft: true,
      stages: [
        { label: 'Angular client' },
        { label: 'REST API', detail: 'Spring Boot backend services.' },
        { label: 'JWT security', detail: 'Authentication and authorization.' },
        { label: 'Document services', detail: 'Document management logic.' },
        { label: 'Persistence' },
      ],
    },
  },
  {
    slug: 'clubs-events-platform',
    title: 'University Clubs & Events Platform',
    subtitle: 'Full-stack application with LLM assistant',
    domain: 'software',
    summary:
      'A platform to manage university clubs and events, with an intelligent assistant for rooms and events integrated through an LLM.',
    technologies: ['Angular', 'Node.js', 'MongoDB', 'JWT', 'LLM Integration'],
    keyAspects: [
      'Club and event management',
      'Application architecture',
      'Database integration',
      'Intelligent room and event assistant',
    ],
    architecture: {
      draft: true,
      stages: [
        { label: 'Angular client' },
        { label: 'Node.js API' },
        { label: 'JWT security' },
        { label: 'MongoDB', detail: 'Clubs, events and rooms data.' },
        { label: 'LLM assistant', detail: 'Intelligent room and event assistant.' },
      ],
    },
  },
  {
    slug: 'microservices-architecture',
    title: 'Microservices Architecture Project',
    subtitle: 'Distributed services',
    domain: 'software',
    summary: 'A project built around a microservices architecture.',
    technologies: [],
    keyAspects: ['Service architecture', 'Service communication'],
  },

  /* ------------------------------ 04 · BIG DATA ------------------------------ */
  {
    slug: 'hadoop-pyspark-analytics',
    title: 'Hadoop & PySpark Big Data Analytics',
    subtitle: 'Distributed data processing',
    domain: 'bigdata',
    summary:
      'Large-scale analytics with Hadoop and Apache Spark, using PySpark for distributed data transformations.',
    technologies: ['Hadoop', 'Apache Spark', 'PySpark'],
    keyAspects: [
      'Distributed data processing',
      'Large-scale analytics',
      'Data transformations',
      'Distributed computing workflows',
    ],
    architecture: {
      draft: true,
      stages: [
        { label: 'Distributed storage', detail: 'Hadoop-based storage.' },
        { label: 'Spark processing', detail: 'Apache Spark distributed engine.' },
        { label: 'PySpark transformations' },
        { label: 'Analytics output' },
      ],
    },
  },

  /* ------------------------------ 05 · SECURITY ------------------------------ */
  {
    slug: 'network-intrusion-detection',
    title: 'Network Intrusion Detection System',
    subtitle: 'ML-based IDS',
    domain: 'security',
    featured: true,
    featuredOrder: 5,
    summary:
      'A machine learning intrusion detection system trained on network traffic, comparing classifiers, handling class imbalance and exposing detection through an API.',
    technologies: ['Python', 'Pandas', 'Scikit-learn', 'Random Forest', 'SVM', 'XGBoost', 'SMOTE', 'FastAPI'],
    keyAspects: [
      'Network traffic analysis',
      'Dataset preprocessing',
      'Classification models',
      'Class imbalance handling',
      'Model comparison',
      'Intrusion detection API',
    ],
    dataset: 'CIC-IDS2017',
    problem:
      'Network traffic is large and heavily imbalanced: attacks are rare compared with normal flows. A useful detector must handle that imbalance and be compared fairly across models.',
    objectives: [
      'Prepare and engineer features from network traffic data.',
      'Handle class imbalance with SMOTE.',
      'Compare Random Forest, SVM and XGBoost.',
      'Expose the detector through a FastAPI service.',
    ],
    architecture: {
      draft: true,
      stages: [
        { label: 'CIC-IDS2017', detail: 'Network traffic dataset.' },
        { label: 'Preprocessing', detail: 'Cleaning and feature engineering with Pandas.' },
        { label: 'Balancing', detail: 'Class imbalance handled with SMOTE.' },
        { label: 'Models', detail: 'Random Forest, SVM and XGBoost.' },
        { label: 'Evaluation', detail: 'Model comparison.' },
        { label: 'Detection API', detail: 'FastAPI service.' },
      ],
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const featuredProjects = projects
  .filter((p) => p.featured)
  .sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));
