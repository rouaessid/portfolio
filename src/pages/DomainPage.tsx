import type { CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { domains, getDomain } from '../data/domains';
import { projects } from '../data/projects';
import { useMeta } from '../lib/useMeta';
import DomainGlyph from '../components/DomainGlyph';
import ProjectCard from '../components/ProjectCard';
import NotFound from './NotFound';

export default function DomainPage() {
  const { id } = useParams();
  const domain = id ? getDomain(id) : undefined;
  useMeta(
    domain ? `${domain.short} | Roua Essid` : 'Domain not found',
    domain?.description,
  );
  if (!domain) return <NotFound />;

  const list = projects.filter((p) => p.domain === domain.id);
  const idx = domains.findIndex((d) => d.id === domain.id);
  const prev = domains[(idx + domains.length - 1) % domains.length];
  const next = domains[(idx + 1) % domains.length];

  return (
    <div style={{ '--accent': domain.accent } as CSSProperties}>
      <section className="relative overflow-hidden border-b border-ink-600">
        <div className="bg-grid absolute inset-0 opacity-60" />
        <div className="container-x relative grid items-center gap-10 py-16 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Link to="/#universe" className="inline-flex items-center gap-1 text-sm text-slate-400 hover:text-white">
              <ArrowLeft size={14} /> All domains
            </Link>
            <p className="label mt-6" style={{ color: domain.accent }}>
              Domain {domain.number}
              {domain.primary ? ' · Primary specialization' : ''}
            </p>
            <h1 className="mt-3 text-3xl font-bold sm:text-4xl">{domain.name}</h1>
            <p className="mt-4 max-w-xl text-slate-400">{domain.description}</p>
            <div className="mt-6">
              <p className="label mb-2">Case studies emphasize</p>
              <ul className="flex flex-wrap gap-2">
                {domain.focus.map((f) => (
                  <li key={f} className="chip">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex justify-center" style={{ color: domain.accent }}>
            <DomainGlyph domain={domain.id} className="w-full max-w-sm" />
          </div>
        </div>
      </section>

      <section className="container-x py-16">
        <h2 className="mb-8 text-2xl font-semibold">
          {list.length} {list.length === 1 ? 'project' : 'projects'}
        </h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <ProjectCard key={p.slug} project={p} />
          ))}
        </div>

        <nav aria-label="Other domains" className="mt-16 flex flex-col justify-between gap-3 border-t border-ink-600 pt-6 sm:flex-row">
          <Link to={`/domain/${prev.id}`} className="btn">
            <ArrowLeft size={16} /> {prev.short}
          </Link>
          <Link to={`/domain/${next.id}`} className="btn">
            {next.short} <ArrowRight size={16} />
          </Link>
        </nav>
      </section>
    </div>
  );
}
