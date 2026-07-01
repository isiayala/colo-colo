"use client";

import { motion } from "framer-motion";
import { Sparkles, Gift } from "lucide-react";

export default function MaterialSection() {
  return (
    <section className="relative px-4 sm:px-8 py-24 sm:py-32 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6 sm:gap-8"
      >
        <motion.div
          whileHover={{ y: -4, boxShadow: "0 0 30px rgba(255,45,141,0.15)" }}
          className="bg-[#171717] rounded-2xl border border-white/[0.06] p-8 sm:p-10 transition-all duration-300"
        >
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-fucsia uppercase tracking-[2px] mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            MATERIAL PREMIUM
          </span>

          <h3 className="font-serif font-bold text-[28px] sm:text-[32px] text-white leading-[1.15] mb-4">
            Acero inoxidable 304
          </h3>

          <p className="font-sans text-base sm:text-lg text-text-gray leading-relaxed">
            Resistente, duradero y con un acabado suave al tacto.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ y: -4, boxShadow: "0 0 30px rgba(255,45,141,0.15)" }}
          className="relative bg-[#171717] rounded-2xl border border-white/[0.06] p-8 sm:p-12 transition-all duration-300 overflow-hidden group"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] opacity-[0.03] pointer-events-none group-hover:opacity-[0.05] transition-opacity duration-700">
            <img
              src="https://cdn.prod.website-files.com/68f550992570ca0322737dc2/68f7b6fb5da51efb6c236bb2_colo-colo-footballlogos-org.svg"
              alt=""
              className="w-full h-full object-contain"
            />
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-4">
              <Gift className="w-5 h-5 text-fucsia" />
              <h3 className="font-serif font-bold text-[28px] sm:text-[32px] text-white">
                Regalo con Sentimiento
              </h3>
            </div>

            <p className="font-sans text-base sm:text-lg text-text-gray leading-relaxed max-w-[500px]">
              Porque el amor por el Albo se hereda y se celebra.
              <br />
              Este vaso es m&aacute;s que un accesorio, es parte de nuestra historia.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
