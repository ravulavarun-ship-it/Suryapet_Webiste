import React, { useState } from "react";
import { motion } from "framer-motion";
import PageHero from "../components/shared/PageHero";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const contactInfo = [
    {
        icon: MapPin,
        title: "Address",
        lines: ["H.no.3-266, Suryapet, Telangana 508214"],
    },
    {
        icon: Phone,
        title: "Phone",
        lines: ["+91 96424 22233", "+91 95739 27070"],
        href: "tel:+919642422233",
    },
    {
        icon: Mail,
        title: "Email",
        lines: ["suryapetsrprimeschool@gmail.com"],
        href: "mailto:suryapetsrprimeschool@gmail.com",
    },
    {
        icon: Clock,
        title: "Working Hours",
        lines: ["Mon – Sat: 8:00 AM – 5:00 PM", "Sunday: Closed"],
    },
];

const googleMapsUrl =
    "https://www.google.com/maps/place/SR+PRIME+SCHOOL/@17.1065395,79.6668555,832m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3a34dfa402718d5f:0x8bc9478f4f0422f0!8m2!3d17.1065395!4d79.6668555!16s%2Fg%2F11ydyz05bm?entry=ttu&g_ep=EgoyMDI2MDUxMy4wIKXMDSoASAFQAw%3D%3D";

const mapEmbedUrl =
    "https://maps.google.com/maps?q=SR%20PRIME%20SCHOOL%2C%2017.1065395%2C79.6668555&z=17&t=k&output=embed";

const particles = [
    { left: "10%", top: "18%", delay: 0, size: "h-1 w-1" },
    { left: "18%", top: "72%", delay: 0.8, size: "h-1.5 w-1.5" },
    { left: "28%", top: "30%", delay: 1.4, size: "h-1 w-1" },
    { left: "69%", top: "20%", delay: 0.4, size: "h-1.5 w-1.5" },
    { left: "78%", top: "68%", delay: 1.1, size: "h-1 w-1" },
    { left: "90%", top: "38%", delay: 1.8, size: "h-1.5 w-1.5" },
];

export default function Contact() {
    const [isMapBright, setIsMapBright] = useState(false);

    return (
        <div>
            <div className="-mt-16">
                <PageHero title="Contact Us" subtitle="We'd love to hear from you — visit us or reach out anytime" />
            </div>

            <section className="py-16 md:py-20">
                <div className="max-w-6xl mx-auto px-4 md:px-8">
                    <div className="grid md:grid-cols-2 gap-10">
                        {/* Contact Cards */}
                        <div className="space-y-5">
                            {contactInfo.map((info, i) => (
                                <motion.div
                                    key={info.title}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="bg-card rounded-2xl p-6 shadow-sm border border-border/50 flex gap-4"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center flex-shrink-0">
                                        <info.icon className="w-6 h-6 text-secondary" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-foreground mb-1">{info.title}</h3>
                                        {info.lines.map((line) => (
                                            <p key={line} className="text-muted-foreground text-sm">
                                                {info.href ? (
                                                    <a href={info.href} className="hover:text-primary transition-colors">
                                                        {line}
                                                    </a>
                                                ) : (
                                                    line
                                                )}
                                            </p>
                                        ))}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Map */}
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="rounded-2xl overflow-hidden shadow-lg border border-border/50 h-[400px] md:h-full min-h-[350px]"
                        >
                            <iframe
                                src={mapEmbedUrl}
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen
                                loading="lazy"
                                title="SR Prime School Location"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Visit Campus */}
            <section className="relative h-[500px] overflow-hidden bg-black">
                <motion.div
                    aria-hidden="true"
                    className={`absolute inset-0 scale-110 transition duration-700 ${isMapBright ? "brightness-110" : "brightness-95"}`}
                    animate={{ scale: [1.1, 1.16, 1.1], x: [0, -10, 0], y: [0, 8, 0] }}
                    transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                >
                    <iframe
                        src={mapEmbedUrl}
                        title="SR Prime School Satellite Map"
                        className="h-full w-full pointer-events-none blur-[1px]"
                        style={{ border: 0 }}
                        loading="lazy"
                        tabIndex="-1"
                    />
                </motion.div>

                <div className="absolute inset-0 bg-black/20" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black/55" />

                {particles.map((particle) => (
                    <motion.span
                        key={`${particle.left}-${particle.top}`}
                        aria-hidden="true"
                        className={`absolute rounded-full bg-white/70 shadow-[0_0_18px_rgba(255,255,255,0.75)] ${particle.size}`}
                        style={{ left: particle.left, top: particle.top }}
                        animate={{ opacity: [0.2, 0.85, 0.2], y: [0, -18, 0] }}
                        transition={{
                            duration: 4,
                            delay: particle.delay,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                    />
                ))}

                <div className="pointer-events-none absolute left-1/2 top-[24%] z-20 -translate-x-1/2 -translate-y-1/2 md:top-[28%]">
                    <motion.div
                        className="relative flex h-24 w-24 items-center justify-center"
                        animate={{ y: [0, -12, 0] }}
                        transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <motion.span
                            className="absolute h-24 w-24 rounded-full border border-red-400/70 bg-red-500/15 shadow-[0_0_50px_rgba(239,68,68,0.75)]"
                            animate={{ scale: [0.72, 1.25, 0.72], opacity: [0.75, 0.08, 0.75] }}
                            transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                        />
                        <span className="relative flex h-16 w-16 items-center justify-center rounded-full bg-red-500 shadow-[0_0_38px_rgba(239,68,68,0.95)] ring-8 ring-red-500/20">
                            <MapPin className="h-9 w-9 fill-red-500 text-white drop-shadow-lg" />
                        </span>
                    </motion.div>
                </div>

                <div className="relative z-10 flex h-full items-end justify-center px-4 pb-12 text-center md:pb-16">
                    <motion.div
                        className="mx-auto max-w-3xl"
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, ease: "easeOut" }}
                    >
                        <h2 className="font-heading text-3xl font-bold text-white drop-shadow-lg md:text-5xl">
                            Visit Our Campus
                        </h2>
                        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80 drop-shadow md:text-xl">
                            To explore more, please visit the campus. We look forward to welcoming you!
                        </p>
                        <a
                            href={googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onMouseEnter={() => setIsMapBright(true)}
                            onMouseLeave={() => setIsMapBright(false)}
                            onFocus={() => setIsMapBright(true)}
                            onBlur={() => setIsMapBright(false)}
                            className="mt-9 inline-flex items-center justify-center rounded-xl border border-white/35 bg-white/15 px-8 py-3.5 text-sm font-semibold text-white shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-white/25 hover:shadow-[0_24px_70px_rgba(0,0,0,0.36)] focus:outline-none focus:ring-2 focus:ring-white/70 focus:ring-offset-2 focus:ring-offset-primary"
                        >
                            Open in Google Maps
                        </a>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
