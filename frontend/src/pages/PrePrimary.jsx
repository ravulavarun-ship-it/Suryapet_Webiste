import React from "react";
import { motion } from "framer-motion";
import PageHero from "../components/shared/PageHero";
import { CheckCircle, Sparkles, Palette, Music, Heart, Users } from "lucide-react";

const benefits = [
    { icon: Sparkles, text: "Provides a stimulating, age-appropriate program in a safe, positive & nurturing environment" },
    { icon: Palette, text: "Encourages kids to observe, get creative, be active, make choices & experience new things in life" },
    { icon: Heart, text: "Promotes communication, self-esteem & confidence" },
    { icon: Music, text: "The digital medium is less stressful & more recreational in nature" },
    { icon: Users, text: "Introduces the world where companionship & sharing become routine in a social environment beyond family" },
];

export default function PrePrimary() {
    return (
        <div>
            <div className="-mt-16">
                <PageHero title="Dimples — Pre-Primary" subtitle="Making learning fun with sound, colour and pictures" />
            </div>

            <section className="py-16 md:py-20">
                <div className="max-w-4xl mx-auto px-4 md:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-muted-foreground leading-relaxed text-lg mb-4">
                            Turning learning into fun by adding sound, colour and pictures, SR makes going to school an unforgettable experience for tiny tots. Offering the ideal play environment, the SR pre-primary program 'Dimples' uses the latest technology to introduce education in a fun-filled environment.
                        </p>
                        <p className="text-muted-foreground leading-relaxed mb-10">
                            The Digital Classrooms give young minds an opportunity to get creative, inquisitive and enjoy themselves while they learn and play.
                        </p>
                    </motion.div>

                    {/* Mission */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-secondary/10 rounded-2xl p-8 md:p-10 mb-12"
                    >
                        <h2 className="font-heading text-2xl font-bold text-foreground mb-3">Our Mission</h2>
                        <p className="text-muted-foreground leading-relaxed text-lg">
                            To help children take full advantage of every learning opportunity.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-muted-foreground leading-relaxed mb-8">
                            The program is designed to help & build children's learning blocks at an early age. Dimples works on their social, emotional, cognitive & physical skills.
                        </p>

                        <h3 className="font-heading text-xl font-bold text-foreground mb-6">What Dimples Offers</h3>
                        <div className="space-y-5">
                            {benefits.map((b, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="flex gap-4 items-start bg-card rounded-xl p-5 shadow-sm border border-border/50"
                                >
                                    <div className="w-10 h-10 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                                        <b.icon className="w-5 h-5 text-accent" />
                                    </div>
                                    <p className="text-muted-foreground text-sm leading-relaxed">{b.text}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}