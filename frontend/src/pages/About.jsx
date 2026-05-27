import React from "react";
import { motion } from "framer-motion";
import PageHero from "../components/shared/PageHero";
import { CheckCircle } from "lucide-react";

// ✅ add these imports
import Navbar from "../components/layout/Navbar";

const commitments = [
    "Counsel and motivate students to give their very best.",
    "Complete involvement in the teaching process.",
    "Regular feedbacks from students on the quality of teaching.",
    "Be easily accessible to students.",
];

export default function About() {
    return (
        <div className="flex flex-col min-h-screen">

            {/* Navbar */}
            <Navbar />

            {/* Page Content */}
            <main className="flex-1">
                <div className="-mt-16">
                    <PageHero
                        title="About Us"
                        subtitle="Building futures with a legacy of 50+ years in education"
                    />
                </div>

                {/* Intro Section */}
                <section className="py-16 md:py-20">
                    <div className="max-w-4xl mx-auto px-4 md:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="prose prose-lg max-w-none"
                        >
                            <p className="text-muted-foreground leading-relaxed text-lg">
                                We at SR understand that education is the foremost and the most critical aspect of one's life. Focused education that hones the skills of a child to face the new world that runs on the wheels of new age technology, is the MAIN focus and hence the PRIME FOCUS.
                            </p>
                            <p className="text-muted-foreground leading-relaxed mt-4">
                                SR has always been in the forefront of innovation offering the best educational facilities and is identified with its quality & result oriented IIT & Medical Entrance coaching for its intermediate students. This is backed by a proven track record that includes all India open category rank holders in IIT and many prestigious ranks in JEE Mains.
                            </p>
                            <p className="text-muted-foreground leading-relaxed mt-4">
                                SR has not only set benchmarks but has also carved a niche for itself in the field of education. Today it has a host of educational institutions to help students get a proper foundation before they are ready to face the challenges of the global world.
                            </p>
                        </motion.div>
                    </div>
                </section>

                {/* Founder Section */}
                <section className="py-16 bg-muted/50">
                    <div className="max-w-6xl mx-auto px-4 md:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="grid md:grid-cols-5 gap-10 items-center"
                        >
                            <div className="md:col-span-2">
                                <div className="rounded-2xl overflow-hidden shadow-lg">
                                    <img
                                        src="/Chairman-2.png"
                                        alt="Shri Varadha Reddy, Chairman"
                                        className="w-full h-auto"
                                    />
                                </div>
                            </div>

                            <div className="md:col-span-3">
                                <span className="text-secondary font-semibold text-sm tracking-widest uppercase">
                                    About the Founder
                                </span>
                                <h2 className="font-heading text-3xl font-bold mt-2 mb-5 text-foreground">
                                    Shri Varadha Reddy
                                </h2>

                                <p className="text-muted-foreground leading-relaxed mb-4">
                                    With a single-minded focus on providing equal opportunities to every student, Shri Varadha Reddy has enabled SR towards unparalleled growth.
                                </p>

                                <blockquote className="border-l-4 border-secondary pl-5 py-2 my-6 bg-card rounded-r-lg">
                                    <p className="text-foreground italic font-medium">
                                        "Students must be made to feel that all our efforts are for their benefit in the future."
                                    </p>
                                    <cite className="text-sm text-muted-foreground mt-2 block not-italic">
                                        — Shri Varadha Reddy, Chairman SR Group
                                    </cite>
                                </blockquote>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* Mission Section */}
                <section className="py-16 md:py-20">
                    <div className="max-w-6xl mx-auto px-4 md:px-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="grid md:grid-cols-5 gap-10 items-center"
                        >
                            <div className="md:col-span-3">
                                <span className="text-secondary font-semibold text-sm tracking-widest uppercase">
                                    In Step with its Mission
                                </span>

                                <h2 className="font-heading text-3xl font-bold mt-2 mb-5 text-foreground">
                                    The Directors
                                </h2>

                                <p className="text-muted-foreground leading-relaxed mb-4">
                                    The new generation of Directors carry the SR tradition ahead in every respect.
                                </p>

                                <h3 className="font-semibold text-foreground mt-8 mb-4">
                                    Their commitment is four-fold:
                                </h3>

                                <div className="space-y-3">
                                    {commitments.map((item) => (
                                        <div key={item} className="flex gap-3 items-start">
                                            <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                                            <p className="text-muted-foreground">{item}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="md:col-span-2">
                                <div className="rounded-2xl overflow-hidden shadow-lg">
                                    <img
                                        src="/Director.png"
                                        alt="Shri Santhosh Reddy, Director"
                                        className="w-full h-auto"
                                    />
                                </div>

                                <p className="text-center mt-4 font-semibold text-foreground">
                                    Shri Santhosh Reddy
                                </p>
                                <p className="text-center text-sm text-muted-foreground">
                                    Director, SR Group
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </section>
            </main>

        </div>
    );
}
