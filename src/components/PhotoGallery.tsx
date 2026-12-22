import { AnimatePresence, motion } from 'framer-motion';
import { Camera, FolderKanban, GraduationCap, Image as ImageIcon, Terminal, Trophy, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { galleryCategories, galleryItems } from '../data/gallery';
import type { GalleryCategory, GalleryItem } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const COLLECTION_TRACKS = [
  {
    title: 'Professional Portraits',
    description: 'Headshots and engineering profile photography supplied by the owner.',
    icon: Camera,
  },
  {
    title: 'Hackathon Events',
    description: 'Smart India Hackathon ideation, collaborative sprints, and demos.',
    icon: Trophy,
  },
  {
    title: 'Technical Events',
    description: 'Workshops, developer meetups, and AI/ML community sessions.',
    icon: Terminal,
  },
  {
    title: 'Academic Activities',
    description: 'GEC Jamui laboratory sessions and CSE (AI & ML) academic milestones.',
    icon: GraduationCap,
  },
  {
    title: 'Project Screenshots',
    description: 'Authentic interface captures from EduPredict AI and platform prototypes.',
    icon: FolderKanban,
  },
] as const;

export function PhotoGallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All');
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const filteredItems =
    activeCategory === 'All'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  return (
    <section
      id="gallery"
      className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]/55 py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="08"
          eyebrow="VISUAL DOCUMENTATION"
          title="Professional Gallery."
          subtitle="Curated visual archive dedicated strictly to authentic portraits, hackathons, technical events, academic milestones, and project screenshots supplied by the owner."
        />

        {galleryItems.length > 0 ? (
          <>
            <div className="mb-8 flex flex-wrap gap-2">
              {galleryCategories.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isActive
                        ? 'border-[var(--border-accent)] bg-[var(--badge-bg)] text-[var(--text-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="columns-1 gap-5 space-y-5 sm:columns-2 lg:columns-3">
              {filteredItems.map((item) => (
                <motion.figure
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4 }}
                  className="surface-panel surface-panel-interactive break-inside-avoid overflow-hidden rounded-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setLightboxItem(item)}
                    className="block w-full text-left"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.alt}
                      loading="lazy"
                      className="w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                    />
                    <figcaption className="p-4">
                      <span className="font-mono-tech text-[10px] tracking-wider text-[var(--accent-primary)] uppercase">
                        {item.category}
                      </span>
                      <div className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                        {item.title}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {item.caption}
                      </p>
                    </figcaption>
                  </button>
                </motion.figure>
              ))}
            </div>
          </>
        ) : (
          <div className="surface-panel rounded-3xl p-6 sm:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-accent)] bg-[var(--badge-bg)] text-[var(--accent-primary)]">
                  <ImageIcon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                    Owner-Supplied Media Archive
                  </h3>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Structured across five documentary tracks for verified portraits, hackathon moments, and project captures.
                  </p>
                </div>
              </div>
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1 font-mono-tech text-[11px] text-[var(--text-secondary)]">
                5 Curated Tracks
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {COLLECTION_TRACKS.map((track, idx) => {
                const Icon = track.icon;
                return (
                  <motion.div
                    key={track.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4"
                  >
                    <span className="mb-3 flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent-primary)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h4 className="font-display text-sm font-bold text-[var(--text-primary)]">
                      {track.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {track.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {lightboxItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-md"
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={lightboxItem.title}
              onClick={(e) => e.stopPropagation()}
              className="surface-elevated relative max-h-[90vh] max-w-4xl overflow-hidden rounded-3xl p-4 sm:p-6"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image preview"
                className="absolute top-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass-strong)] text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.alt}
                className="max-h-[72vh] w-full rounded-2xl object-contain"
              />
              <div className="mt-3">
                <div className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {lightboxItem.title}
                </div>
                <p className="text-sm text-[var(--text-secondary)]">{lightboxItem.caption}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
