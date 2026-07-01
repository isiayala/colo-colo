"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CupImage from "./CupImage";

export default function Hero({ name, isMasculine = false }: { name: string; isMasculine?: boolean }) {
  const [siScale, setSiScale] = useState(1);
  const [siX, setSiX] = useState(0);
  const [noClicks, setNoClicks] = useState(0);
  const [noOpacity, setNoOpacity] = useState(1);
  const [showSheet, setShowSheet] = useState(false);

  const handleNo = () => {
    if (noOpacity <= 0) return;
    setNoClicks((c) => c + 1);
    setSiScale((s) => s + 0.15);
    setSiX((x) => x + 7);
    setNoOpacity((o) => o - 0.1);
  };

  const feminine = [
    "¿Segura?",
    "¿Estás segura?",
    "Piénsalo bien...",
    "No te arrepientes...",
    "¡Dale otra oportunidad!",
    "¡Ya po, dilo!",
    "Vamos, confía...",
    "No puedes decir que no",
    "Tus ojos dicen que sí",
    "El corazón sabe...",
    "Sabes que quieres...",
  ];

  const masculine = [
    "¿Seguro?",
    "¿Estás seguro?",
    "Piénsalo bien...",
    "No te arrepientes...",
    "¡Dale otra oportunidad!",
    "¡Ya po, dilo!",
    "Vamos, confía...",
    "No puedes decir que no",
    "Tus ojos dicen que sí",
    "El corazón sabe...",
    "Sabes que quieres...",
  ];

  const messages = isMasculine ? masculine : feminine;
  const noHidden = noOpacity <= 0;

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 py-28 overflow-hidden">
      <div className="absolute w-[600px] h-[600px] sm:w-[800px] sm:h-[800px] rounded-full bg-[radial-gradient(circle,rgba(255,45,141,0.12)_0%,transparent_70%)] pointer-events-none -top-[200px] -left-[200px]" />
      <div className="absolute w-[600px] h-[600px] sm:w-[800px] sm:h-[800px] rounded-full bg-[radial-gradient(circle,rgba(255,45,141,0.06)_0%,transparent_60%)] pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(255,45,141,0.12)_0%,transparent_70%)] pointer-events-none -bottom-[150px] -right-[150px]" />

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
        className="font-serif font-bold text-[clamp(40px,8vw,80px)] text-center leading-[1.15] text-white max-w-[700px] mb-6 relative z-10"
      >
        {name} de mi albo{" "}
        <span className="text-fucsia italic">coraz&oacute;n</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.4 }}
        className="font-sans text-[clamp(16px,2.5vw,22px)] font-normal text-text-gray text-center max-w-[520px] leading-relaxed mb-4 relative z-10"
      >
        &iquest;Ves este hermoso vasito rosado de Colo-Colo?
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.5 }}
        className="font-serif text-[clamp(22px,4vw,36px)] font-bold text-white text-center mb-8 relative z-10"
      >
        &iquest;Me lo regalas?
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
        className="relative z-10 mb-8"
      >
        <CupImage />
      </motion.div>

      <div className="relative z-10 mb-4" style={{ height: 56 }}>
        <div className="absolute left-1/2 top-0 -translate-x-1/2 flex items-center gap-6">
          <motion.button
            animate={{ scale: siScale, x: siX }}
            style={{ zIndex: 10 }}
            whileTap={{ scale: siScale - 0.05 }}
            onClick={() => setShowSheet(true)}
            className="rounded-xl bg-fucsia text-white font-sans font-bold text-[15px] uppercase tracking-[2px] cursor-pointer transition-shadow duration-300 hover:shadow-[0_0_40px_rgba(255,45,141,0.5)] whitespace-nowrap px-8 h-14"
          >
            &iexcl;S&iacute;!
          </motion.button>

          <AnimatePresence mode="wait">
            {!noHidden && (
              <motion.button
                key={noClicks}
                initial={{ opacity: 0, x: -5 }}
                animate={{ opacity: noOpacity, scale: noOpacity, x: 0 }}
                exit={{ opacity: 0, scale: 0, x: 5 }}
                transition={{ duration: 0.2 }}
                onClick={handleNo}
                className="rounded-xl border border-white/30 text-white/70 font-sans font-semibold text-[13px] tracking-[1px] cursor-pointer transition-colors duration-300 bg-transparent px-5 h-12"
              >
                {noClicks === 0 ? "No" : messages[Math.min(noClicks - 1, messages.length - 1)]}
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {showSheet && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative z-20 bg-[#171717] border border-white/[0.08] rounded-2xl p-6 sm:p-8 max-w-md w-full mx-4 mb-4 shadow-[0_0_60px_rgba(255,45,141,0.12)]"
          >
            <p className="font-serif text-lg sm:text-xl text-white font-bold mb-2">
              &iexcl;Sab&iacute;a que dir&iacute;as que s&iacute;!
            </p>
            <p className="font-sans text-sm text-text-gray mb-5">
              Puedes comprar el Vaso Tumbler Pink Colo-Colo ac&aacute;:
            </p>
            <a
              href="https://www.falabella.com/falabella-cl/product/153573086/mug-sintra-pink-colo-colo/153573089"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-fucsia text-white text-sm font-semibold rounded-xl px-5 py-3 hover:shadow-[0_0_30px_rgba(255,45,141,0.4)] transition-all duration-300"
            >
              Comprar ahora
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                <polyline points="15 3 21 3 21 9" />
                <line x1="10" y1="14" x2="21" y2="3" />
              </svg>
            </a>
            <button
              onClick={() => setShowSheet(false)}
              className="block mt-4 text-xs text-text-gray hover:text-white transition-colors duration-200 font-sans"
            >
              Cerrar
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        href="#pasion"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="text-xs text-white/30 font-sans uppercase tracking-[2px] hover:text-fucsia transition-colors duration-200 relative z-10"
      >
        Ver detalles &darr;
      </motion.a>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/25 text-[11px] font-medium uppercase tracking-[1px]"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 animate-bounce">
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
        <span>Descubre m&aacute;s</span>
      </motion.div>
    </section>
  );
}
