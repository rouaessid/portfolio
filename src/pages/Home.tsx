import { profile } from '../data/profile';
import { useMeta } from '../lib/useMeta';
import Hero from '../components/Hero';
import DomainUniverse from '../components/DomainUniverse';
import FeaturedWork from '../components/FeaturedWork';
import ProjectExplorer from '../components/ProjectExplorer';
import About from '../components/About';
import Experience from '../components/Experience';
import Skills from '../components/Skills';
import Education from '../components/Education';
import Contact from '../components/Contact';

export default function Home() {
  useMeta(
    `${profile.name} | ${profile.title}`,
    `Portfolio of ${profile.name}, ${profile.title} focused on ${profile.subtitle.toLowerCase()}: RAG, multi-agent systems, machine learning, backend and big data.`,
  );
  return (
    <>
      <Hero />
      <DomainUniverse />
      <FeaturedWork />
      <ProjectExplorer />
      <About />
      <Experience />
      <Skills />
      <Education />
      <Contact />
    </>
  );
}
