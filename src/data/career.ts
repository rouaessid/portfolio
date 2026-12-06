import type { EducationItem, ExperienceItem, SkillGroup } from '../types';

export const experience: ExperienceItem[] = [
  {
    id: 'talan-fyp',
    org: 'Talan Tunisia',
    role: 'Final Year Engineering Project',
    period: 'February 2026 – June 2026',
    project: 'Decentralized AI Agents Marketplace',
    projectSlug: 'agents-marketplace',
    focus: 'AI agent orchestration, intelligent systems, evaluation, decentralized identity and Docker isolation.',
  },
  {
    id: 'talan-intern',
    org: 'Talan Tunisia',
    role: 'AI Engineering Intern',
    period: 'July 2025 – August 2025',
    project: 'CONVEXIA: B2B Lead Intelligence & Automation',
    projectSlug: 'convexia',
    focus: 'Multi-agent systems, LLM integration, prospect intelligence, RAG, and backend development.',
  },
];

export const education: EducationItem[] = [
  {
    id: 'enicarthage',
    school: 'ENICarthage',
    degree: 'National Engineering Degree in Computer Engineering',
    period: '2023 – 2026',
    location: 'Tunisia',
    distinction: 'Graduated with highest honors (mention Excellente)',
  },
  {
    id: 'ipeit',
    school: 'IPEIT',
    degree: 'Preparatory Studies in Mathematics and Physics',
    period: '2021 – 2023',
  },
];

export const skills: SkillGroup[] = [
  { title: 'Programming', items: ['Python', 'Java', 'C', 'C++', 'SQL'] },
  {
    title: 'AI & Machine Learning',
    items: ['LLMs', 'RAG', 'NLP', 'Multimodal AI', 'Agentic AI', 'Machine Learning', 'RAGAS'],
  },
  { title: 'AI Frameworks', items: ['LangChain', 'LangGraph'] },
  { title: 'Backend & Frontend', items: ['FastAPI', 'Spring Boot', 'Node.js', 'React', 'Angular'] },
  { title: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'ChromaDB'] },
  { title: 'Big Data', items: ['Hadoop', 'Apache Spark', 'PySpark'] },
  { title: 'Infrastructure & Tools', items: ['Docker', 'Git', 'GitHub Actions', 'Pytest'] },
];
