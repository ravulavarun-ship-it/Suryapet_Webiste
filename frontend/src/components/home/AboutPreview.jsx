import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Award, Users, GraduationCap, Trophy } from "lucide-react";

const stats = [
  { icon: Award, value: "50+", label: "Years of Legacy" },
  { icon: Trophy, value: "Top 20", label: "IIT Ranks" },
  { icon: Users, value: "1000+", label: "Students" },
  { icon: GraduationCap, value: "CBSE", label: "Affiliated" },
];

export default function AboutPreview() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-secondary font-semibold text-sm tracking-widest uppercase">About Us</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2 mb-6 text-foreground">
              Shaping Futures Since 1976
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              SR has always been in the forefront of innovation, offering the best educational facilities. We are identified with quality and result-oriented IIT & Medical Entrance coaching, backed by a proven track record that includes all-India open category rank holders.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Today, SR has a host of educational institutions to help students get a proper foundation before they are ready to face the challenges of the global world.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors"
            >
              Read More <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 gap-5"
          >
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-card rounded-2xl p-6 text-center shadow-sm border border-border/50 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mx-auto mb-3">
                  <stat.icon className="w-6 h-6 text-secondary" />
                </div>
                <div className="font-heading text-2xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}