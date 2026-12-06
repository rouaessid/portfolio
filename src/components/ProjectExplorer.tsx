import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { domains } from '../data/domains';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import SectionHeading from './SectionHeading';

export default function ProjectExplorer() {
  const [active, setActive] = useState<string>('all');
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (active === 'all' || p.domain === active) &&
          (!q || [p.title, p.subtitle, ...p.technologies].join(' ').toLowerCase().includes(q)),
      ),
    [active, q],
  );

  const chip = (id: string, label: string, count: number) => (
    <button
      key={id}
      type="button"
      onClick={() => setActive(id)}
      aria-pressed={active === id}
      className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
        active === id ? 'border-volt bg-volt/15 text-white' : 'border-ink-500 text-slate-400 hover:text-white'
      }`}
    >
      {label} <span className="ml-1 font-mono text-xs text-slate-500">{count}</span>
    </button>
  );

  return (
    <section id="projects" className="container-x scroll-mt-20 py-20">
      <SectionHeading eyebrow="Project explorer" title="All projects">
        Filter by engineering domain or search by name or technology.
      </SectionHeading>

      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {chip('all', 'All', projects.length)}
          {domains.map((d) => chip(d.id, d.short, projects.filter((p) => p.domain === d.id).length))}
        </div>
        <label className="relative block w-full lg:w-72">
          <span className="sr-only">Search projects</span>
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name or technology"
            className="w-full rounded-md border border-ink-500 bg-ink-900 py-2.5 pl-9 pr-3 text-sm text-white placeholder:text-slate-500 focus:border-volt focus:outline-none"
          />
        </label>
      </div>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {filtered.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.22 }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
      {filtered.length === 0 && (
        <p className="py-12 text-center text-slate-500" role="status">
          No project matches this search.
        </p>
      )}
    </section>
  );
}
