import React from "react";

import { Link } from "react-router-dom";

import { motion } from "framer-motion";

import {
  BookOpen,
  Building2,
  Baby,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: BookOpen,

    title: "Prime Programme",

    description:
      "A comprehensive parallel coaching programme for IIT & Medical Entrance from classes 5–10, conceived by renowned faculty.",

    link: "/curriculum",

    image: "/img3.jpeg",
  },

  {
    icon: Building2,

    title: "Infrastructure",

    description:
      "Global-standard facilities with the best education platform, bringing quality education within affordable reach.",

    link: "/infrastructure",

    image: "/img2.jpeg",
  },

  {
    icon: Baby,

    title:
      "Pre-Primary (Dimples)",

    description:
      "Fun-filled learning with sound, colour & pictures — making going to school an unforgettable experience for tiny tots.",

    link: "/pre-primary",

    image: "/dimple.jpg",
  },
];

export default function FeatureCards() {
  return (
    <section className="py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <span className="text-secondary font-semibold text-sm tracking-widest uppercase">
            What We Offer
          </span>

          <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2 text-foreground">
            Excellence in Every
            Aspect
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{
                opacity: 0,
                y: 40,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                delay: i * 0.15,
                duration: 0.5,
              }}
            >
              <Link
                to={f.link}
                className="group block bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border/50"
              >
                {/* Image */}
                <div className="h-56 overflow-hidden">
                  <img
                    src={f.image}
                    alt={f.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="w-11 h-11 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                    <f.icon className="w-5 h-5 text-secondary" />
                  </div>

                  <h3 className="font-heading text-xl font-bold text-foreground mb-2">
                    {f.title}
                  </h3>

                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {f.description}
                  </p>

                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-secondary transition-colors">
                    Learn More

                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}