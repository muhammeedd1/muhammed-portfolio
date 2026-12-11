import { Hero } from '../sections/Hero';
import { About } from '../sections/About';
import { Skills } from '../sections/Skills';
import { Projects } from '../sections/Projects';
import { Education } from '../sections/Education';
import { Training } from '../sections/Training';
import { Exploring } from '../sections/Exploring';
import { Services } from '../sections/Services';
import { Contact } from '../sections/Contact';
import { useDocumentMeta } from '../lib/useDocumentMeta';

export default function Home() {
  useDocumentMeta();
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Education />
      <Training />
      <Exploring />
      <Services />
      <Contact />
    </>
  );
}
