import { motion, AnimatePresence } from "framer-motion";
import { X, Smartphone, Download } from "lucide-react";

interface AppDownloadModalProps {
  isOpen: boolean;
  onClose: () => void;
  action?: string;
}

export const AppDownloadModal = ({ isOpen, onClose, action = "This feature" }: AppDownloadModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-background/80 backdrop-blur-md"
            onClick={onClose}
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-0 left-0 right-0 z-50 md:bottom-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:max-w-lg"
          >
            <div className="bg-surface border border-border rounded-t-3xl md:rounded-3xl p-8 shadow-lg">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-6 right-6 w-10 h-10 rounded-full bg-muted hover:bg-surface-hover flex items-center justify-center transition-colors"
              >
                <X size={18} className="text-foreground-secondary" />
              </button>

              {/* Content */}
              <div className="text-center pt-4">
                {/* Icon */}
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center"
                >
                  <Smartphone size={36} className="text-primary" />
                </motion.div>

                {/* Title */}
                <h3 className="font-display text-2xl font-semibold mb-3">
                  Available on Our App
                </h3>

                {/* Description */}
                <p className="text-foreground-secondary leading-relaxed mb-8">
                  {action} is available exclusively on our mobile app. 
                  Download from Play Store to enjoy the complete LuxeLounge experience.
                </p>

                {/* Play Store Button */}
                <div className="relative group">
                  <button
                    disabled
                    className="w-full py-4 px-6 rounded-2xl bg-muted border border-border flex items-center justify-center gap-3 cursor-not-allowed opacity-70"
                  >
                    <Download size={20} className="text-foreground-secondary" />
                    <span className="font-medium text-foreground-secondary">
                      Google Play Store
                    </span>
                  </button>
                  
                  {/* Coming Soon Badge */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-primary to-secondary"
                  >
                    <span className="text-xs font-semibold text-primary-foreground">
                      Coming Soon
                    </span>
                  </motion.div>
                </div>

                {/* Subtle hint */}
                <p className="mt-6 text-sm text-foreground-muted">
                  We're putting the finishing touches on our app
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
