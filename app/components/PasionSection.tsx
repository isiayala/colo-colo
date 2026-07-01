"use client";

import { motion } from "framer-motion";
import { Heart, Award, Star, Sparkles, Shield, Flame, Trophy, ChevronRight } from "lucide-react";

const reasons = [
  { icon: Trophy, text: "Tiene el tama\u00f1o perfecto para llevarlo todos los d\u00edas a la universidad." },
  { icon: Snowflake, text: "Mantiene el agua fr\u00eda por m\u00e1s de 12 horas." },
  { icon: Flame, text: "Conserva bebidas calientes." },
  { icon: Shield, text: "Cabe f\u00e1cilmente en mi mochila." },
  { icon: Sparkles, text: "Tiene un dise\u00f1o hermoso." },
  { icon: Star, text: "Es de Colo-Colo y tomar agua en \u00e9l me dar\u00eda mucha motivaci\u00f3n." },
  { icon: Heart, text: "Me ayudar\u00eda a mantenerme hidratado durante largas jornadas en Duoc." },
];

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08 },
  },
};

const fadeItem = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function PasionSection() {
  return (
    <section id="pasion" className="relative px-4 sm:px-8 py-24 sm:py-32 max-w-6xl mx-auto">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-[radial-gradient(circle,rgba(255,45,141,0.04)_0%,transparent_60%)] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 lg:grid-cols-[1.6fr_1fr] gap-6 sm:gap-8"
      >
        <motion.div
          variants={fadeItem}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative bg-[#171717] rounded-2xl border border-white/[0.06] p-8 sm:p-12 overflow-hidden group hover:border-fucsia/30 transition-colors duration-500"
        >
          <span className="inline-block text-[11px] font-semibold text-fucsia uppercase tracking-[2px] mb-4">
            ALBO HASTA EL FIN
          </span>

          <h2 className="font-serif font-bold text-[clamp(32px,5vw,56px)] text-white leading-[1.1] mb-6">
            Pasi&oacute;n en cada sorbo
          </h2>

          <p className="font-sans text-base sm:text-lg text-text-gray leading-relaxed max-w-[500px]">
            Este vaso representa m&aacute;s que un simple accesorio. Simboliza la historia, la pasi&oacute;n,
            la perseverancia y el orgullo de ser alba. Tenerlo conmigo en Duoc me dar&iacute;a la
            motivaci&oacute;n que necesito para afrontar cada d&iacute;a con m&aacute;s fuerza y alegr&iacute;a.
            Porque cuando llevas al Colo en el coraz&oacute;n, todo se vive con m&aacute;s intensidad.
          </p>

          <div className="absolute bottom-6 right-6 w-12 h-12 opacity-[0.04]">
            <img
              src="https://cdn.prod.website-files.com/68f550992570ca0322737dc2/68f7b6fb5da51efb6c236bb2_colo-colo-footballlogos-org.svg"
              alt=""
              className="w-full h-full object-contain"
            />
          </div>
        </motion.div>

        <motion.div
          variants={fadeItem}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-[#171717] rounded-2xl border border-white/[0.06] p-6 sm:p-8 hover:border-fucsia/30 transition-colors duration-500"
        >
          <div className="flex items-center gap-3 mb-6">
            <Heart className="w-5 h-5 text-fucsia" />
            <h3 className="font-sans font-bold text-lg text-white">
              Razones por las que me lo deber&iacute;a regalar
            </h3>
          </div>

          <motion.ul
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-4"
          >
            {reasons.map((item, i) => (
              <motion.li key={i} variants={fadeItem} className="flex items-start gap-3">
                <item.icon className="w-4 h-4 text-fucsia shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base text-text-gray leading-relaxed">{item.text}</span>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Snowflake({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
      <path d="M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"/>
    </svg>
  );
}
