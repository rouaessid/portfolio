import { education } from '../data/career';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section id="education" className="border-t border-ink-600 bg-ink-900/40">
      <div className="container-x scroll-mt-20 py-20">
        <SectionHeading eyebrow="Education" title="Academic background" />
        <div className="grid gap-6 md:grid-cols-2">
          {education.map((e, i) => (
            <Reveal key={e.id} delay={i * 0.06}>
              <article className="h-full rounded-xl border border-ink-600 bg-ink-900 p-6">
                <p className="label">{e.period}</p>
                <h3 className="mt-2 text-lg font-semibold">{e.degree}</h3>
                <p className="mt-1 text-slate-400">
                  {e.school}
                  {e.location ? `, ${e.location}` : ''}
                </p>
                {e.distinction && <p className="mt-3 text-sm text-signal">{e.distinction}</p>}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
