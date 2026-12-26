import { MotionProvider } from '../components/Motion.tsx';
import { Contact } from '../sections/Contact.tsx';
import { CurrentWork } from '../sections/CurrentWork.tsx';
import { Hero } from '../sections/Hero.tsx';
import { Journey } from '../sections/Journey.tsx';
import { MainProject } from '../sections/MainProject.tsx';
import { Projects } from '../sections/Projects.tsx';
import { Rescue } from '../sections/Rescue.tsx';
import { Skills } from '../sections/Skills.tsx';
import { Strip } from '../sections/Strip.tsx';

export function App() {
  return (
    <MotionProvider>
      <Hero />
      <Strip />
      <main>
        <MainProject />
        <CurrentWork />
        <Rescue />
        <Projects />
        <Skills />
        <Journey />
      </main>
      <Contact />
    </MotionProvider>
  );
}
