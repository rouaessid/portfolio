import { Link } from 'react-router-dom';
import { experience } from '../data/career';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Experience() {
  return (
    <section id="experience" className="border-t border-ink-600 bg-ink-900/40">
      <div className="container-x scroll-mt-20 py-20">
        <SectionHeading eyebrow="Experience" title="Professional experience" />
        <ol className="relative ml-2 space-y-10 border-l border-ink-500 pl-8">
          {experience.map((e, i) => (
            <li key={e.id} className="relative">
              <span className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full border-2 border-volt bg-ink-950" aria-hidden="true" />
              <Reveal delay={i * 0.06}>
                <p className="label">{e.period}</p>
                <h3 className="mt-2 text-xl font-semibold">{e.role}</h3>
                <p className="text-slate-400">{e.org}</p>
                <p className="mt-3 text-slate-200">
                  <Link to={`/project/${e.projectSlug}`} className="font-semibold text-signal underline-offset-4 hover:underline">
                    {e.project}
                  </Link>
                </p>
                <p className="mt-2 max-w-2xl text-sm text-slate-400">
                  <span className="font-semibold text-slate-300">Focus: </span>
                  {e.focus}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
