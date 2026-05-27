import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Phone } from "lucide-react";

export default function AdmissionBanner() {
  return (
    <section className="relative py-20 overflow-hidden">
      <div className="absolute inset-0 bg-secondary" />
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 50%, white 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="relative max-w-4xl mx-auto text-center px-4"
      >
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-white mb-4">
          Admissions Open 2025–26
        </h2>
        <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
          Give your child the head start they deserve. Join SR Prime School and be part of a legacy of excellence.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/contact"
            className="bg-white text-primary font-semibold px-8 py-3.5 rounded-lg hover:bg-white/90 transition-colors text-sm"
          >
            Enquire Now
          </Link>
          <a
            href="tel:+919121307171"
            className="flex items-center gap-2 text-white border border-white/30 px-8 py-3.5 rounded-lg hover:bg-white/10 transition-colors text-sm font-semibold"
          >
            <Phone className="w-4 h-4" />
            +91 91213 07171
          </a>
        </div>
      </motion.div>
    </section>
  );
}