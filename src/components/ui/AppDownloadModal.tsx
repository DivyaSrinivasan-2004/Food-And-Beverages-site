import { X, Smartphone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface AppDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  action?: string;
}

export function AppDownloadModal({
  isOpen,
  onClose,
}: AppDownloadModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end md:items-center justify-center bg-black/70 backdrop-blur-sm px-4"
        >
          {/* Modal */}
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative w-full max-w-md rounded-2xl bg-[#17181D] p-8 text-center shadow-xl"
          >
            {/* Close Button (VISIBLE EVERYWHERE) */}
            <button
              onClick={onClose}
              className="absolute right-4 top-4 rounded-full p-2 text-white/60 hover:text-white hover:bg-white/10 transition"
            >
              <X size={18} />
            </button>

            {/* Icon */}
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 border border-primary/20">
              <Smartphone className="text-primary" size={28} />
            </div>

            {/* Title */}
            <h3 className="text-xl font-semibold text-white mb-3">
              Available on Our App
            </h3>

            {/* Description */}
            <p className="text-sm text-white/60 leading-relaxed mb-8">
              Ordering is available exclusively on our mobile app.
              Download from Play Store to enjoy the complete Fusion Lounge experience.
            </p>

            {/* Play Store Button (VISIBLE EVERYWHERE) */}
            <button
              disabled
              className="w-full rounded-xl bg-white/10 py-3 text-sm text-white/50 cursor-not-allowed mb-3"
            >
              Google Play Store
            </button>

            {/* Coming Soon Badge */}
            <span className="inline-block rounded-full bg-primary/15 px-4 py-1 text-xs text-primary">
              Coming Soon
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
