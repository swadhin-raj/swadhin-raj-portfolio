import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';
import type { PlaceholderDialogInfo } from '../data/portfolio';

interface PlaceholderModalProps {
  info: PlaceholderDialogInfo | null;
  onClose: () => void;
}

export function PlaceholderModal({ info, onClose }: PlaceholderModalProps) {
  return (
    <AnimatePresence>
      {info ? (
        <motion.div
          key="placeholder-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="placeholder-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#8B5CF6]/35 bg-[#11131A] p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 text-[#38BDF8]">
                  <Info className="h-5 w-5" />
                </div>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#8B5CF6]">
                    Editable Placeholder
                  </span>
                  <h3 id="placeholder-modal-title" className="text-lg font-bold text-white">
                    {info.title}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close placeholder notice"
                className="rounded-lg p-1.5 text-[#A1A1AA] transition-colors hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#A1A1AA]">{info.message}</p>

            <div className="mt-4 rounded-xl border border-white/10 bg-[#08090D] p-3 font-mono text-xs text-[#38BDF8]">
              {info.configHint}
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-[#8B5CF6] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#7C3AED]"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
