"use client";

import { motion } from "framer-motion";

export default function PixelatedOverlay({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        className="absolute inset-0 z-50 flex flex-col items-center px-6 pt-32 sm:pt-48"
        style={{
          background: "radial-gradient(ellipse at center, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.95) 100%)",
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-lg"
        >
          <p className="font-serif text-[clamp(28px,5vw,48px)] font-bold text-white leading-[1.2] mb-6">
            Esto no es para ti, pero si quieres aportar a la causa bienvenido sea
          </p>
          <div className="w-16 h-[2px] bg-fucsia mx-auto mb-6" />
          <p className="font-sans text-sm sm:text-base text-text-gray leading-relaxed">
            Esta experiencia es solo para dos personas especiales.
          </p>
        </motion.div>
      </div>

      <div
        className="min-h-screen w-full"
        style={{
          filter: "blur(12px) brightness(0.3)",
          imageRendering: "pixelated",
          pointerEvents: "none",
          userSelect: "none",
        }}
      >
        {children}
      </div>
    </div>
  );
}
