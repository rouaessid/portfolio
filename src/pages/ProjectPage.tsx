import type { CSSProperties, ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { getProject } from '../data/projects';
import { getDomain } from '../data/domains';
import { useMeta } from '../lib/useMeta';
import ArchitectureDiagram from '../components/ArchitectureDiagram';
import DomainGlyph from '../components/DomainGlyph';
import Placeholder from '../components/Placeholder';
import NotFound from './NotFound';

const SECTIONS = [
  { id: 'introduction', title: 'Introduction' },
  { id: 'problem', title: 'Problem statement' },
  { id: 'objectives', title: 'Objectives' },
  { id: 'approach', title: 'Technical approach' },
  { id: 'architecture', title: 'System architecture' },
  { id: 'technologies', title: 'Technologies and tools' },
  { id: 'features', title: 'Main features' },
  { id: 'contributions', title: 'My engineering contributions' },
  { id: 'challenges', title: 'Challenges and solutions' },
  { id: 'visuals', title: 'Screenshots and visuals' },
  { id: 'links', title: 'Code and demo' },
];

function Block({ id, title, index, children }: { id: string; title: string; index: number; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-ink-600 py-10 first:border-t-0 first:pt-0">
      <p className="label" style={{ color: 'var(--accent)' }}>
        {String(index + 1).padStart(2, '0')}
      </p>
      <h2 className="mb-5 mt-1 text-xl font-semibold sm:text-2xl">{title}</h2>
      {children}
    </section>
  );
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((i) => (
        <li key={i} className="flex gap-3 text-slate-300">
          <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full" style={{ background: 'var(--accent)' }} aria-hidden="true" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectPage() {
  const { slug } = useParams();
  const project = slug ? getProject(slug) : undefined;
  useMeta(project ? `${project.title} | Roua Essid` : 'Project not found', project?.summary);
  if (!project) return <NotFound />;
  const domain = getDomain(project.domain)!;

  const content: ReactNode[] = [
    <>
      <p className="max-w-2xl text-slate-300">{project.summary}</p>
      {project.dataset && (
        <p className="mt-3 text-sm text-slate-400">
          <span className="font-semibold text-slate-300">Dataset: </span>
          {project.dataset}
        </p>
      )}
      <div className="mt-6">
        <p className="label mb-2">This case study emphasizes</p>
        <ul className="flex flex-wrap gap-2">
          {domain.focus.map((f) => (
            <li key={f} className="chip">
              {f}
            </li>
          ))}
        </ul>
      </div>
    </>,
    project.problem ? (
      <p className="max-w-2xl text-slate-300">{project.problem}</p>
    ) : (
      <Placeholder label="Describe the problem this project addresses." hint={`problem · ${project.slug}`} />
    ),
    project.objectives?.length ? (
      <List items={project.objectives} />
    ) : (
      <Placeholder label="List the objectives of the project." hint={`objectives · ${project.slug}`} />
    ),
    project.approach?.length ? (
      <List items={project.approach} />
    ) : (
      <Placeholder label="Explain the technical approach: methods, models, design choices." hint={`approach · ${project.slug}`} />
    ),
    project.architecture ? (
      <ArchitectureDiagram stages={project.architecture.stages} draft={project.architecture.draft} />
    ) : (
      <Placeholder label="Add the system architecture as a list of stages." hint={`architecture.stages · ${project.slug}`} />
    ),
    project.technologies.length ? (
      <ul className="flex flex-wrap gap-2">
        {project.technologies.map((t) => (
          <li key={t} className="chip text-sm">
            {t}
          </li>
        ))}
      </ul>
    ) : (
      <Placeholder label="Add the technologies and tools actually used." hint={`technologies · ${project.slug}`} />
    ),
    project.keyAspects.length ? (
      <List items={project.keyAspects} />
    ) : (
      <Placeholder label="List the main features." hint={`keyAspects · ${project.slug}`} />
    ),
    project.contributions?.length ? (
      <List items={project.contributions} />
    ) : (
      <Placeholder label="Describe what you personally designed and built." hint={`contributions · ${project.slug}`} />
    ),
    project.challenges?.length ? (
      <div className="space-y-5">
        {project.challenges.map((c) => (
          <div key={c.challenge} className="rounded-lg border border-ink-600 bg-ink-900 p-4">
            <p className="font-semibold text-white">{c.challenge}</p>
            <p className="mt-2 text-sm text-slate-400">{c.solution}</p>
          </div>
        ))}
      </div>
    ) : (
      <Placeholder label="Add technical challenges and how you solved them." hint={`challenges · ${project.slug}`} />
    ),
    project.screenshots?.length ? (
      <div className="grid gap-4 sm:grid-cols-2">
        {project.screenshots.map((s) => (
          <figure key={s.src} className="overflow-hidden rounded-lg border border-ink-600">
            <img src={s.src} alt={s.alt} loading="lazy" className="w-full" />
            {s.caption && <figcaption className="p-3 text-sm text-slate-400">{s.caption}</figcaption>}
          </figure>
        ))}
      </div>
    ) : (
      <Placeholder
        label="Add screenshots or diagrams: put images in /public and list them in the screenshots field."
        hint={`screenshots · ${project.slug}`}
      />
    ),
    project.links?.github || project.links?.demo ? (
      <div className="flex flex-wrap gap-3">
        {project.links.github && (
          <a href={project.links.github} className="btn" target="_blank" rel="noopener noreferrer">
            <Github size={16} /> GitHub repository
          </a>
        )}
        {project.links.demo && (
          <a href={project.links.demo} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
            <ExternalLink size={16} /> Live demo
          </a>
        )}
      </div>
    ) : (
      <Placeholder label="Add the GitHub repository and live demo when available." hint={`links · ${project.slug}`} />
    ),
  ];

  return (
    <div style={{ '--accent': domain.accent } as CSSProperties}>
      <section className="relative overflow-hidden border-b border-ink-600">
        <div className="bg-grid absolute inset-0 opacity-60" />
        <div className="container-x relative grid items-center gap-8 py-14 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <Link to={`/domain/${domain.id}`} className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white">
              <ArrowLeft size={14} /> {domain.short}
            </Link>
            <p className="label mt-6">{project.subtitle}</p>
            <h1 className="mt-2 text-3xl font-bold sm:text-4xl">{project.title}</h1>
            {project.context && <p className="mt-3 font-mono text-xs text-slate-400">{project.context}</p>}
          </div>
          <div className="hidden justify-center lg:flex" style={{ color: domain.accent }}>
            <DomainGlyph domain={project.domain} className="w-full max-w-xs" />
          </div>
        </div>
      </section>

      <div className="container-x grid gap-12 py-14 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <nav aria-label="Case study sections" className="sticky top-24">
            <p className="label mb-3">Case study</p>
            <ol className="space-y-2 border-l border-ink-600 pl-4 text-sm">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="text-slate-400 transition-colors hover:text-white">
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <article className="min-w-0 max-w-3xl">
          {SECTIONS.map((s, i) => (
            <Block key={s.id} id={s.id} title={s.title} index={i}>
              {content[i]}
            </Block>
          ))}
        </article>
      </div>
    </div>
  );
}
