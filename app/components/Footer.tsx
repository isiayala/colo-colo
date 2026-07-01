"use client";

import { motion } from "framer-motion";
import { Heart, Share2 } from "lucide-react";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="border-t border-white/[0.06] px-4 sm:px-8 py-10 sm:py-12"
    >
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 sm:gap-4">
        <div className="text-center sm:text-left">
          <p className="font-serif font-bold text-lg text-white">ALBO CORAZ&Oacute;N</p>
          <p className="font-sans text-xs text-text-gray mt-1">
            &copy; 2026 Alba Coraz&oacute;n. Made with love for Cacique.
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs text-text-gray font-medium">
          <a href="#" className="hover:text-fucsia transition-colors duration-200">Privacy</a>
          <a href="#" className="hover:text-fucsia transition-colors duration-200">Terms</a>
          <a href="#" className="hover:text-fucsia transition-colors duration-200">Support</a>
        </div>

        <div className="flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-full border border-white/[0.12] flex items-center justify-center text-white/60 hover:text-fucsia hover:border-fucsia/50 transition-all duration-300 cursor-pointer bg-transparent"
          >
            <Share2 className="w-4 h-4" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-full border border-white/[0.12] flex items-center justify-center text-white/60 hover:text-fucsia hover:border-fucsia/50 transition-all duration-300 cursor-pointer bg-transparent"
          >
            <Heart className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </motion.footer>
  );
}
