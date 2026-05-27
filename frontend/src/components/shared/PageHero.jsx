import React from "react";
import { motion } from "framer-motion";

export default function PageHero({ title, subtitle, image }) {
  return (
    <section className="relative h-56 md:h-72 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-primary" />
      {image && (
        <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover opacity-20" />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/80 to-primary" />
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative text-center px-4"
      >
        <h1 className="font-heading text-3xl md:text-5xl font-bold text-white">{title}</h1>
        {subtitle && <p className="mt-3 text-white/70 text-lg max-w-xl mx-auto">{subtitle}</p>}
      </motion.div>
    </section>
  );
}