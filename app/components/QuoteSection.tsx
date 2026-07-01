"use client";

import { motion } from "framer-motion";

export default function QuoteSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 py-28 overflow-hidden">
      <div className="absolute w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(255,45,141,0.06)_0%,transparent_60%)] pointer-events-none top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center max-w-[700px] relative z-10 px-4"
      >
        <span className="font-serif text-[80px] sm:text-[120px] leading-none text-fucsia/30 block mb-4">
          &ldquo;
        </span>

        <p className="font-serif text-[clamp(24px,4vw,40px)] text-white leading-[1.4] font-medium mb-8">
          Para el hincha m&aacute;s grande, el regalo m&aacute;s especial.
          <br />
          Por siempre de blanco y negro, con toques de vida y pasi&oacute;n.
        </p>

        <span className="font-serif text-[80px] sm:text-[120px] leading-none text-fucsia/30 block -mt-8 mb-8">
          &rdquo;
        </span>

        <p className="font-sans text-sm sm:text-base font-semibold text-fucsia uppercase tracking-[3px]">
          COLO-COLO ES CHILE Y VIDA
        </p>
      </motion.div>
    </section>
  );
}
