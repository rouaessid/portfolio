import { featuredProjects } from '../data/projects';
import ProjectCard from './ProjectCard';
import Reveal from './Reveal';
import SectionHeading from './SectionHeading';

export default function FeaturedWork() {
  const [lead, ...rest] = featuredProjects;
  return (
    <section id="featured" className="border-t border-ink-600 bg-ink-900/40">
      <div className="container-x scroll-mt-20 py-20">
        <SectionHeading eyebrow="Featured work" title="Systems I am most proud of">
          Five projects across AI engineering, machine learning and security. Each one opens a full case study.
        </SectionHeading>
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="md:col-span-2">
            <ProjectCard project={lead} large />
          </Reveal>
          {rest.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.06}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
