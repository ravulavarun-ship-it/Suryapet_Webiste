import React from "react";
import { motion } from "framer-motion";
import PageHero from "../components/shared/PageHero";
import { CheckCircle, Building, Users, BookOpen, Monitor } from "lucide-react";

const highlights = [
    { icon: Building, title: "Modern Campus", desc: "State-of-the-art buildings with world-class amenities." },
    { icon: Monitor, title: "Digital Classrooms", desc: "Technology-enabled learning with smart boards." },
    { icon: Users, title: "Expert Faculty", desc: "Experienced teachers dedicated to student success." },
    { icon: BookOpen, title: "Rich Library", desc: "Extensive collection of books and digital resources." },
];

const commitments = [
    "Counsel and motivate students to give their very best",
    "Complete involvement in the teaching process",
    "Regular feedbacks from students on the quality of teaching",
    "Be easily accessible to students",
];

export default function Infrastructure() {
    return (
        <div>
            <div className="-mt-16">
                <PageHero title="Infrastructure" subtitle="World-class facilities nurturing growth and excellence" />
            </div>

            <section className="py-16 md:py-20">
                <div className="max-w-4xl mx-auto px-4 md:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-muted-foreground leading-relaxed text-lg mb-4">
                            In step with its mission, SR has not only provided the ideal education platform on level with global technological changes, it has brought quality education within affordable reach of one and all! With a lineage of over 50 years, SR Digi School has set up landmark institutions and provides the best infrastructure to nurture growth.
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                            Working continuously to shape and encourage young minds, SR is the perfect threshold for those who want to make a mark and rub shoulders with the best in the world. The SR umbrella covers the entire span from education to employability.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Highlights */}
            <section className="py-16 bg-muted/50">
                <div className="max-w-6xl mx-auto px-4 md:px-8">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {highlights.map((h, i) => (
                            <motion.div
                                key={h.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-card rounded-2xl p-6 text-center shadow-sm border border-border/50"
                            >
                                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                                    <h.icon className="w-7 h-7 text-primary" />
                                </div>
                                <h3 className="font-heading text-lg font-bold text-foreground mb-2">{h.title}</h3>
                                <p className="text-muted-foreground text-sm">{h.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership */}
            <section className="py-16 md:py-20">
                <div className="max-w-4xl mx-auto px-4 md:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <span className="text-secondary font-semibold text-sm tracking-widest uppercase">Leadership</span>
                        <h2 className="font-heading text-3xl font-bold mt-2 mb-5 text-foreground">
                            The Men at the Helm
                        </h2>
                        <p className="text-muted-foreground leading-relaxed mb-3">
                            <span className="font-semibold text-secondary"></span> &nbsp;|&nbsp; <span className="font-semibold text-secondary">Shri Santhosh Reddy, Director</span>
                        </p>
                        <p className="text-muted-foreground leading-relaxed mb-8">
                            The new generation of Directors carry the SR tradition ahead in every respect. Building on the foundations set up by Shri Varadha Reddy, they work towards ensuring that the SR name goes with quality education at every stage.
                        </p>
                        <h3 className="font-semibold text-foreground mb-4">Their commitment to students:</h3>
                        <div className="space-y-3">
                            {commitments.map((item) => (
                                <div key={item} className="flex gap-3 items-start">
                                    <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                                    <p className="text-muted-foreground">{item}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}