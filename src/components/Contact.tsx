import { Download, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import Placeholder from './Placeholder';

export default function Contact() {
  const { email, linkedin, github, cv } = profile.links;
  const hasLinks = Boolean(email || linkedin || github || cv);

  return (
    <section id="contact" className="border-t border-ink-600">
      <div className="container-x scroll-mt-20 py-24">
        <p className="label text-signal">Contact</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold sm:text-4xl">Have an interesting engineering challenge?</h2>
        <p className="mt-4 max-w-2xl text-slate-400">
          I am interested in opportunities where I can contribute to building intelligent systems, AI-powered
          applications, and innovative software solutions.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          {email && (
            <a className="btn btn-primary" href={`mailto:${email}`}>
              <Mail size={16} /> {email}
            </a>
          )}
          {linkedin && (
            <a className="btn" href={linkedin} target="_blank" rel="noopener noreferrer">
              <Linkedin size={16} /> LinkedIn
            </a>
          )}
          {github && (
            <a className="btn" href={github} target="_blank" rel="noopener noreferrer">
              <Github size={16} /> GitHub
            </a>
          )}
          {cv && (
            <a className="btn" href={cv} download>
              <Download size={16} /> Download CV
            </a>
          )}
          <span className="inline-flex items-center gap-2 px-2 text-sm text-slate-400">
            <MapPin size={16} /> {profile.location}
          </span>
        </div>

        {!hasLinks && (
          <div className="mt-8 max-w-xl">
            <Placeholder
              label="Contact links are not set yet."
              hint="Fill email, linkedin, github and cv in src/data/profile.ts."
            />
          </div>
        )}
      </div>
    </section>
  );
}
