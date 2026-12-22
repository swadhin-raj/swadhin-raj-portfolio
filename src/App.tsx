import { MotionConfig } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { About } from './components/About';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Skills } from './components/Skills';
import { ThemeProvider } from './components/ThemeProvider';

const NeuralMap = lazy(() =>
  import('./components/NeuralMap').then((m) => ({ default: m.NeuralMap }))
);
const Projects = lazy(() =>
  import('./components/Projects').then((m) => ({ default: m.Projects }))
);
const ExperienceTimeline = lazy(() =>
  import('./components/ExperienceTimeline').then((m) => ({ default: m.ExperienceTimeline }))
);
const EducationTimeline = lazy(() =>
  import('./components/EducationTimeline').then((m) => ({ default: m.EducationTimeline }))
);
const CertificateGallery = lazy(() =>
  import('./components/CertificateGallery').then((m) => ({ default: m.CertificateGallery }))
);
const PhotoGallery = lazy(() =>
  import('./components/PhotoGallery').then((m) => ({ default: m.PhotoGallery }))
);
const Contact = lazy(() =>
  import('./components/Contact').then((m) => ({ default: m.Contact }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);

function SectionFallback() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8" aria-hidden="true">
      <div className="h-40 animate-pulse rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)]/50" />
    </div>
  );
}

export function App() {
  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <div className="relative min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased">
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950"
          >
            Skip to main content
          </a>

          <Navbar />

          <main id="main-content">
            <Hero />
            <About />
            <Skills />
            <Suspense fallback={<SectionFallback />}>
              <NeuralMap />
              <Projects />
              <ExperienceTimeline />
              <EducationTimeline />
              <CertificateGallery />
              <PhotoGallery />
              <Contact />
            </Suspense>
          </main>

          <Suspense fallback={null}>
            <Footer />
          </Suspense>
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
