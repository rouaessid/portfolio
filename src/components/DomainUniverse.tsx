import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { domains } from '../data/domains';
import { projects } from '../data/projects';
import type { DomainId } from '../types';
import DomainGlyph from './DomainGlyph';
import SectionHeading from './SectionHeading';

export default function DomainUniverse() {
  const [active, setActive] = useState<DomainId>('ai');
  const domain = domains.find((d) => d.id === active)!;
  const list = projects.filter((p) => p.domain === active);

  return (
    <section id="universe" className="container-x scroll-mt-20 py-20">
      <SectionHeading eyebrow="Engineering universe" title="Explore my engineering universe">
        Five domains, one thread: building systems that work. AI engineering is my primary specialization, supported by
        data science, software, big data and security work.
      </SectionHeading>

      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <div role="tablist" aria-orientation="vertical" aria-label="Engineering domains" className="flex flex-col gap-2">
          {domains.map((d) => {
            const selected = d.id === active;
            return (
              <button
                key={d.id}
                role="tab"
                id={`tab-${d.id}`}
                aria-selected={selected}
                aria-controls={`panel-${d.id}`}
                type="button"
                onClick={() => setActive(d.id)}
                style={{ '--accent': d.accent } as CSSProperties}
                className={`rounded-lg border text-left transition-colors ${d.primary ? 'p-5' : 'p-4'} ${
                  selected
                    ? 'border-[color:var(--accent)] bg-ink-700'
                    : 'border-ink-600 bg-ink-900 hover:border-ink-500'
                }`}
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs" style={{ color: d.accent }}>
                    {d.number}
                  </span>
                  {d.primary && (
                    <span className="rounded-full border border-[color:var(--accent)] px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider" style={{ color: d.accent }}>
                      Primary focus
                    </span>
                  )}
                </span>
                <span className={`mt-1 block font-display font-semibold text-white ${d.primary ? 'text-lg' : 'text-base'}`}>
                  {d.short}
                </span>
                <span className="mt-1 block text-xs text-slate-500">
                  {projects.filter((p) => p.domain === d.id).length} projects
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={`panel-${active}`}
          aria-labelledby={`tab-${active}`}
          className="min-w-0 overflow-hidden rounded-xl border border-ink-600 bg-ink-900"
          style={{ '--accent': domain.accent } as CSSProperties}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <div className="relative flex h-44 items-center justify-center bg-ink-800 sm:h-52" style={{ color: domain.accent }}>
                <div className="bg-grid absolute inset-0 opacity-70" />
                <DomainGlyph domain={active} className="relative h-full max-h-40 w-auto p-3" />
                <span className="absolute left-4 top-4 font-mono text-[10px] uppercase tracking-widest opacity-80">
                  Domain {domain.number}
                </span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold sm:text-2xl">{domain.name}</h3>
                <p className="mt-3 max-w-2xl text-slate-400">{domain.description}</p>
                <ul className="mt-6 divide-y divide-ink-600 border-y border-ink-600">
                  {list.map((p) => (
                    <li key={p.slug}>
                      <Link
                        to={`/project/${p.slug}`}
                        className="flex items-center justify-between gap-4 py-3 text-sm text-slate-200 transition-colors hover:text-white"
                      >
                        <span>
                          {p.title}
                          <span className="ml-2 text-slate-500">{p.subtitle}</span>
                        </span>
                        <ArrowRight size={16} style={{ color: domain.accent }} />
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link to={`/domain/${domain.id}`} className="btn mt-6">
                  Open domain overview <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
