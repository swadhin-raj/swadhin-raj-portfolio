import { AnimatePresence, motion } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { portfolioData, type PlaceholderDialogInfo } from '../data/portfolio';
import { useActiveSection } from '../hooks/useActiveSection';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
] as const;

interface NavbarProps {
  onOpenPlaceholder: (info: PlaceholderDialogInfo) => void;
}

export function Navbar({ onOpenPlaceholder }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeSection = useActiveSection(NAV_ITEMS.map((item) => item.id));

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleResumeClick = () => {
    setMobileOpen(false);
    if (portfolioData.identity.resumeUrl) {
      const link = document.createElement('a');
      link.href = portfolioData.identity.resumeUrl;
      link.download = 'Swadhin_Raj_Resume.pdf';
      link.click();
      return;
    }

    onOpenPlaceholder({
      title: 'Resume PDF Placeholder',
      message: portfolioData.identity.resumePlaceholderNote,
      configHint: 'shared/portfolioData.json -> identity.resumeUrl: "/resume.pdf"',
    });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/8 bg-[#08090D]/80 backdrop-blur-xl">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* SR Personal Logo */}
        <button
          type="button"
          onClick={() => scrollToSection('home')}
          className="group flex items-center gap-2.5 text-left focus:outline-none"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#8B5CF6]/45 bg-[#11131A] text-sm font-extrabold tracking-tight text-white shadow-[0_0_20px_-6px_rgba(139,92,246,0.75)] transition group-hover:border-[#38BDF8]">
            {portfolioData.identity.brandMark}
            <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#38BDF8]" />
          </span>
          <span className="hidden text-sm font-bold tracking-tight text-white sm:inline">
            SR<span className="text-[#8B5CF6]">.</span>
          </span>
        </button>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-[#A1A1AA] hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]"
                    />
                  ) : null}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleResumeClick}
            className="hidden items-center gap-2 rounded-xl border border-[#8B5CF6]/40 bg-[#11131A] px-3.5 py-2 text-xs font-semibold text-white transition hover:border-[#38BDF8] hover:bg-[#8B5CF6]/15 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5 text-[#38BDF8]" />
            <span>Resume</span>
            {!portfolioData.identity.resumeUrl ? (
              <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[10px] text-[#A1A1AA]">
                Slot
              </span>
            ) : null}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#11131A] text-white transition hover:border-[#8B5CF6]/50 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-white/10 bg-[#08090D] md:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                      isActive
                        ? 'border border-[#8B5CF6]/40 bg-[#11131A] text-white'
                        : 'text-[#A1A1AA] hover:bg-[#11131A] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <button
                type="button"
                onClick={handleResumeClick}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl border border-[#8B5CF6]/45 bg-[#8B5CF6]/15 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4 text-[#38BDF8]" />
                <span>
                  Resume {!portfolioData.identity.resumeUrl ? '(Placeholder Slot)' : 'PDF'}
                </span>
              </button>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
