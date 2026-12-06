import { ArrowDown, Download, Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { domains } from '../data/domains';
import { projects } from '../data/projects';
import NetworkCanvas from './NetworkCanvas';

export default function Hero() {
  const { linkedin, github, cv } = profile.links;
  const readout: Array<[string, string]> = [
    ['focus', 'AI Engineering'],
    ['domains', String(domains.length).padStart(2, '0')],
    ['projects', String(projects.length).padStart(2, '0')],
    ['experience', 'Talan Tunisia ×2'],
    ['education', 'ENICarthage 2026'],
    ['location', profile.location],
  ];

  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black_65%,transparent)]">
        <div className="bg-grid absolute inset-0" />
        <NetworkCanvas className="absolute inset-0" />
      </div>

      <div className="container-x grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.35fr_1fr]">
        <div>
          <p className="label flex items-center gap-2 text-signal">
            <span className="blink inline-block h-2 w-2 rounded-full bg-signal" aria-hidden="true" />
            Digital engineering lab
          </p>
          <h1 className="mt-5 text-[clamp(2.4rem,6vw,4.4rem)] font-bold uppercase leading-[1.02] tracking-tight">
            {profile.name}
          </h1>
          <p className="mt-4 font-display text-lg font-medium text-slate-200 sm:text-xl">
            {profile.title}
            <span className="block text-volt">{profile.subtitle}</span>
          </p>
          <p className="mt-6 max-w-xl font-mono text-sm text-signal">{profile.heroLine}</p>
          <p className="mt-4 max-w-xl text-slate-400">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#universe" className="btn btn-primary">
              Explore my work <ArrowDown size={16} />
            </a>
            {cv && (
              <a href={cv} download className="btn">
                <Download size={16} /> Download my CV
              </a>
            )}
            {linkedin && (
              <a href={linkedin} target="_blank" rel="noopener noreferrer" className="btn">
                <Linkedin size={16} /> LinkedIn
              </a>
            )}
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer" className="btn">
                <Github size={16} /> GitHub
              </a>
            )}
            <Link to="/#contact" className="btn">
              <Mail size={16} /> Contact me
            </Link>
          </div>
        </div>

        <aside
          aria-label="Profile summary"
          className="rounded-xl border border-ink-600 bg-ink-900/85 p-5 font-mono text-sm backdrop-blur-sm"
        >
          <p className="label mb-4">engineer.status</p>
          <dl className="divide-y divide-ink-600">
            {readout.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-2.5">
                <dt className="text-slate-500">{k}</dt>
                <dd className="text-right text-slate-200">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-xs text-slate-500">{profile.tagline}</p>
        </aside>
      </div>
    </section>
  );
}
