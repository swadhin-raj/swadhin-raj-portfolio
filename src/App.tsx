import { MotionConfig } from 'framer-motion';
import { useState } from 'react';
import { AIAssistant } from './components/AIAssistant';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PlaceholderModal } from './components/PlaceholderModal';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import type { PlaceholderDialogInfo } from './data/portfolio';

export function App() {
  const [placeholderInfo, setPlaceholderInfo] = useState<PlaceholderDialogInfo | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#08090D] text-white">
        <Navbar onOpenPlaceholder={setPlaceholderInfo} />
        <main>
          <Hero onOpenPlaceholder={setPlaceholderInfo} />
          <About />
          <Skills />
          <Projects onOpenPlaceholder={setPlaceholderInfo} />
          <Experience />
          <Education />
          <Contact onOpenPlaceholder={setPlaceholderInfo} />
        </main>
        <Footer onOpenPlaceholder={setPlaceholderInfo} />
        <AIAssistant />
        <PlaceholderModal
          info={placeholderInfo}
          onClose={() => setPlaceholderInfo(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
