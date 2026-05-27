import React from "react";
import { motion } from "framer-motion";
import PageHero from "../components/shared/PageHero";
import { CheckCircle, BookOpen, Brain, Target, Lightbulb, Heart, Shield } from "lucide-react";

const primeOptions = [
    { icon: Lightbulb, label: "Conceptual clarity & Competency skills" },
    { icon: Brain, label: "Logical thinking" },
    { icon: Target, label: "Integrated approach" },
    { icon: BookOpen, label: "Application skills" },
    { icon: Heart, label: "Stress-Free environment" },
    { icon: Shield, label: "Geared to face challenges" },
];

const salientFeatures = [
    "Syllabus conceived from State/ICSE/CBSE",
    "Developed by renowned IIT & Medical Faculty",
    "Highly experienced IIT faculty will be involved",
    "Designed by Psychologists for all IQ levels and is stress-free",
    "A parallel IIT and Medical foundation program without deviating from regular curriculum",
    "Individual attention on students to excel in all competitive exams",
    "Microanalysis of student progress at regular intervals",
    "Makes ready for competitive exams – IIT, Medical & Olympiads",
    "Study material with conceptual clarity & practice papers",
];

export default function Curriculum() {
    return (
        <div>
            <div className="-mt-16">
                <PageHero title="Curriculum" subtitle="CBSE-affiliated education with the powerful Prime Programme" />
            </div>

            {/* CBSE Section */}
            <section className="py-16 md:py-20">
                <div className="max-w-6xl mx-auto px-4 md:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="grid md:grid-cols-5 gap-10 items-start"
                    >
                        <div className="md:col-span-2 flex justify-center">
                            <div className="bg-card rounded-2xl shadow-lg p-8 border border-border/50">
                                <img
                                    src="https://www.srprimeschoolrangaraopalli.com/assets/images/Cbse.jpg"
                                    alt="CBSE"
                                    className="w-full max-w-[250px] mx-auto rounded-lg"
                                />
                            </div>
                        </div>
                        <div className="md:col-span-3">
                            <span className="text-secondary font-semibold text-sm tracking-widest uppercase">Affiliation</span>
                            <h2 className="font-heading text-3xl font-bold mt-2 mb-5 text-foreground">
                                Central Board of Secondary Education
                            </h2>
                            <p className="text-muted-foreground leading-relaxed mb-4">
                                Taking a cue from its Vision to provide quality education, SR offers the PRIME PROGRAM for IIT and MEDICAL ENTRANCE EXAMINATION. This is a comprehensive parallel coaching programme offered to all students from classes 5-10th for all schools of SR.
                            </p>
                            <p className="text-muted-foreground leading-relaxed">
                                We believe for the child to get ready for the future, they need to start early, practice regularly and keep up the lead. The student's success is our top priority.
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Prime Programme */}
            <section className="py-16 bg-muted/50">
                <div className="max-w-6xl mx-auto px-4 md:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <div className="text-center mb-12">
                            <span className="text-secondary font-semibold text-sm tracking-widest uppercase">Signature Programme</span>
                            <h2 className="font-heading text-3xl md:text-4xl font-bold mt-2 text-foreground">
                                The Prime Programme
                            </h2>
                            <p className="text-muted-foreground mt-3 max-w-2xl mx-auto">
                                Program for IIT & Medical Entrance Examinations — Derived from the Latin word "Prima" meaning The First, Foremost & The Best.
                            </p>
                        </div>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
                            {primeOptions.map((opt, i) => (
                                <motion.div
                                    key={opt.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08 }}
                                    className="bg-card rounded-xl p-5 flex items-center gap-4 shadow-sm border border-border/50"
                                >
                                    <div className="w-10 h-10 rounded-lg bg-secondary/10 flex items-center justify-center flex-shrink-0">
                                        <opt.icon className="w-5 h-5 text-secondary" />
                                    </div>
                                    <span className="font-medium text-sm text-foreground">{opt.label}</span>
                                </motion.div>
                            ))}
                        </div>

                        <div className="bg-card rounded-2xl p-8 md:p-10 shadow-sm border border-border/50">
                            <h3 className="font-heading text-2xl font-bold mb-6 text-foreground">Salient Features</h3>
                            <div className="grid md:grid-cols-2 gap-4">
                                {salientFeatures.map((f) => (
                                    <div key={f} className="flex gap-3 items-start">
                                        <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                                        <p className="text-muted-foreground text-sm">{f}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}