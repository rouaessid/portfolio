import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../types';
import { getDomain } from '../data/domains';
import DomainGlyph from './DomainGlyph';

export default function ProjectCard({ project, large = false }: { project: Project; large?: boolean }) {
  const domain = getDomain(project.domain)!;
  const tags = project.technologies.slice(0, large ? 6 : 4);
  const more = project.technologies.length - tags.length;

  return (
    <Link
      to={`/project/${project.slug}`}
      style={{ '--accent': domain.accent } as CSSProperties}
      className={`group flex h-full overflow-hidden rounded-xl border border-ink-600 bg-ink-900 transition-colors hover:border-[color:var(--accent)] ${
        large ? 'flex-col lg:flex-row' : 'flex-col'
      }`}
    >
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-ink-800 ${
          large ? 'h-48 lg:h-auto lg:w-[44%]' : 'h-36'
        }`}
        style={{ color: domain.accent }}
      >
        <div className="bg-grid absolute inset-0 opacity-70" />
        <DomainGlyph domain={project.domain} className={`relative ${large ? 'w-3/4 max-w-[320px]' : 'w-3/5 max-w-[200px]'}`} />
        <span className="absolute left-3 top-3 font-mono text-[10px] uppercase tracking-widest opacity-80">
          D{domain.number} · {domain.short}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="label">{project.subtitle}</p>
        <h3 className={`mt-2 font-semibold ${large ? 'text-xl sm:text-2xl' : 'text-lg'}`}>{project.title}</h3>
        <p className={`mt-3 text-sm text-slate-400 ${large ? '' : 'line-clamp-3'}`}>{project.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
          {more > 0 && <span className="chip text-slate-500">+{more}</span>}
          {project.technologies.length === 0 && <span className="chip text-slate-500">stack to add</span>}
        </div>
        <span className="mt-auto flex items-center gap-1 pt-5 text-sm font-semibold" style={{ color: domain.accent }}>
          View case study
          <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
