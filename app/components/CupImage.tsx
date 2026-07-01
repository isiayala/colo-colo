"use client";

import { motion } from "framer-motion";

const IMG_URL = "/cup-pink.jpg";

export default function CupImage() {
  return (
    <motion.div
      animate={{ y: [0, -12, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="relative w-[200px] sm:w-[260px] drop-shadow-[0_20px_60px_rgba(255,45,141,0.25)]"
    >
      <div className="absolute inset-0 rounded-2xl bg-fucsia/20 blur-3xl opacity-60" />
      <img
        src={IMG_URL}
        alt="Vaso Tumbler Pink Colo-Colo 700ml Edición Especial"
        className="w-full h-auto relative z-10 rounded-2xl"
      />
    </motion.div>
  );
}
