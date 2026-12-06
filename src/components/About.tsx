import { profile } from '../data/profile';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function About() {
  return (
    <section id="about" className="border-t border-ink-600">
      <div className="container-x scroll-mt-20 py-20">
        <SectionHeading eyebrow="About" title="The engineer behind the systems" />
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <Reveal className="space-y-4 text-slate-300">
            {profile.about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>
          <Reveal delay={0.08} className="space-y-8">
            <div>
              <h3 className="label mb-3">Technical interests</h3>
              <ul className="space-y-2 text-sm">
                {profile.interests.map((i) => (
                  <li key={i} className="flex gap-3 border-l-2 border-volt pl-3">
                    {i}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="label mb-3">Engineering philosophy</h3>
              <dl className="space-y-3 text-sm">
                {profile.philosophy.map((p) => (
                  <div key={p.title}>
                    <dt className="font-semibold text-white">{p.title}</dt>
                    <dd className="text-slate-400">{p.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
