"use client";

import { motion } from "framer-motion";

export default function Navbar({ name }: { name: string }) {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="fixed top-0 left-0 w-full h-16 flex items-center justify-between px-4 sm:px-8 z-50 bg-[#0D0D0D]/70 backdrop-blur-md border-b border-[#FF2D8D]/15"
    >
      <div className="flex items-center gap-3">
        <img
          src="https://cdn.prod.website-files.com/68f550992570ca0322737dc2/68f7b6fb5da51efb6c236bb2_colo-colo-footballlogos-org.svg"
          alt="Colo-Colo"
          className="w-7 h-7 sm:w-8 sm:h-8 object-contain"
        />
        <span className="text-[10px] sm:text-[11px] font-semibold text-fucsia uppercase tracking-[2px]">
          Eterno Campe&oacute;n
        </span>
      </div>
      <div className="text-sm sm:text-base font-medium text-white">
        Bienvenido, <span className="text-fucsia">{name}</span>
      </div>
    </motion.nav>
  );
}
