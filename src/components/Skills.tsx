import { skills } from '../data/career';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function Skills() {
  return (
    <section id="skills" className="border-t border-ink-600">
      <div className="container-x scroll-mt-20 py-20">
        <SectionHeading eyebrow="Toolkit" title="Engineering toolkit" />
        <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((g, i) => (
            <Reveal key={g.title} delay={(i % 3) * 0.05}>
              <h3 className="label mb-3 text-signal">{g.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="chip text-sm">
                    {s}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
