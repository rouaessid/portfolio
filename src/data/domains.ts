import type { Domain } from '../types';

export const domains: Domain[] = [
  {
    id: 'ai',
    number: '01',
    name: 'AI Engineering & Intelligent Systems',
    short: 'AI Engineering',
    description:
      'Designing and engineering intelligent systems powered by LLMs, retrieval architectures, multimodal AI, agentic workflows, and evaluation mechanisms.',
    accent: '#7C93FF',
    primary: true,
    focus: [
      'AI architecture',
      'Agent orchestration',
      'Retrieval pipelines',
      'Model evaluation',
      'System reliability',
      'Backend integration',
    ],
  },
  {
    id: 'data',
    number: '02',
    name: 'Data Science, Machine Learning & Statistics',
    short: 'Data Science & ML',
    description:
      'Transforming complex datasets into meaningful insights through statistical reasoning, machine learning, NLP, and explainable AI.',
    accent: '#2DD4E0',
    focus: ['Dataset characteristics', 'Preprocessing', 'Statistical methodology', 'Models', 'Evaluation', 'Interpretation'],
  },
  {
    id: 'software',
    number: '03',
    name: 'Software Development & Engineering',
    short: 'Software Engineering',
    description:
      'Engineering practical software solutions through backend development, full-stack applications, API design, and modular architectures.',
    accent: '#A78BFA',
    focus: ['Application architecture', 'API design', 'Backend and frontend', 'Database structure', 'Authentication'],
  },
  {
    id: 'bigdata',
    number: '04',
    name: 'Big Data Engineering',
    short: 'Big Data',
    description:
      'Exploring distributed computing and large-scale data processing through modern big data technologies.',
    accent: '#5EA8FF',
    focus: ['Distributed architecture', 'Processing workflows', 'Data transformations'],
  },
  {
    id: 'security',
    number: '05',
    name: 'Cybersecurity & Network Intelligence',
    short: 'Cybersecurity',
    description:
      'Applying data analysis and machine learning techniques to network traffic analysis and intrusion detection.',
    accent: '#6EE7B7',
    focus: ['Dataset processing', 'Feature engineering', 'Model evaluation', 'Network traffic classification'],
  },
];

export const getDomain = (id: string) => domains.find((d) => d.id === id);
