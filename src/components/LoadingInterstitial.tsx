"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Radar, ShieldAlert } from "lucide-react";

interface LoadingInterstitialProps {
  messages: string[];
  badge: string;
}

export function LoadingInterstitial({
  messages,
  badge,
}: LoadingInterstitialProps) {
  const [messageIdx, setMessageIdx] = useState(0);

  useEffect(() => {
    if (messages.length <= 1) return;
    const interval = setInterval(() => {
      setMessageIdx((prev) => (prev + 1) % messages.length);
    }, 680);
    return () => clearInterval(interval);
  }, [messages]);

  return (
    <motion.section
      key="loading-interstitial"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.02 }}
      transition={{ duration: 0.25 }}
      className="mx-auto flex w-full max-w-lg flex-col items-center justify-center py-12 sm:py-16"
    >
      <div className="editorial-card w-full p-7 sm:p-10 text-center">
        <div className="mb-5 inline-flex items-center gap-2 border-2 border-[#111111] bg-[#111111] px-3 py-1 font-mono-code text-xs font-bold uppercase tracking-widest text-white">
          <ShieldAlert className="h-3.5 w-3.5 text-[#FF3B1D]" />
          {badge}
        </div>

        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#111111] bg-[#FFE8E3]"
        >
          <Radar className="h-8 w-8 text-[#FF3B1D]" />
        </motion.div>

        <motion.p
          key={messageIdx}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display text-xl font-bold tracking-tight text-[#111111] sm:text-2xl"
        >
          {messages[messageIdx]}
        </motion.p>

        {/* Animated scanner bar */}
        <div className="mt-6 h-3 w-full overflow-hidden border-2 border-[#111111] bg-[#F6F2EA]">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
            className="h-full w-1/2 bg-[#FF3B1D]"
          />
        </div>

        <p className="mt-4 font-mono-code text-[11px] uppercase tracking-wider text-[#55524D]">
          Do not close this tab. That counts as fleeing the scene.
        </p>
      </div>
    </motion.section>
  );
}
