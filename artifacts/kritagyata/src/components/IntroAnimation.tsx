import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroAnimation() {
  const [visible, setVisible] = useState(() => {
    try {
      return !sessionStorage.getItem("kritagyata_intro_seen");
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem("kritagyata_intro_seen", "1");
      } catch {}
    }, 3000);
    return () => clearTimeout(timer);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center"
          style={{
            background:
              "linear-gradient(160deg, hsl(345,65%,10%) 0%, hsl(345,55%,17%) 60%, hsl(37,40%,20%) 100%)",
          }}
        >
          {/* Ambient glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 60% 50% at 50% 50%, hsl(37,70%,40%,0.15) 0%, transparent 70%)",
            }}
          />

          {/* Logo */}
          <motion.img
            src="/logo.png"
            alt="Project Kritagyata"
            className="w-32 h-32 object-contain rounded-full"
            style={{
              boxShadow: "0 0 60px hsl(37,70%,50%,0.35), 0 0 120px hsl(37,60%,40%,0.15)",
            }}
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Ring pulse */}
          <motion.div
            className="absolute rounded-full border border-[hsl(37,70%,58%,0.3)]"
            initial={{ width: 128, height: 128, opacity: 0.8 }}
            animate={{ width: 220, height: 220, opacity: 0 }}
            transition={{ duration: 1.8, ease: "easeOut", delay: 0.4, repeat: Infinity }}
          />

          {/* Name */}
          <motion.h1
            className="mt-8 font-serif text-3xl sm:text-4xl text-[hsl(36,30%,95%)] tracking-widest"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
          >
            Project Kritagyata
          </motion.h1>

          {/* Tagline */}
          <motion.p
            className="mt-3 font-serif italic text-[hsl(37,60%,65%)] text-base sm:text-lg tracking-widest"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.0, ease: "easeOut" }}
          >
            कृतज्ञता — Grateful hearts
          </motion.p>

          {/* Bottom fade hint */}
          <motion.div
            className="absolute bottom-10 flex flex-col items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.5 }}
          >
            <motion.div
              className="w-px h-8 bg-[hsl(37,60%,58%)]"
              animate={{ scaleY: [0, 1, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
