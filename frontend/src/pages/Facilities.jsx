import React from "react";
import { useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import PageHero from "../components/shared/PageHero";
import { FlaskConical, Home, Bus, Gamepad2, BookOpen } from "lucide-react";

const facilityData = {
    "/facilities/laboratories": {
        title: "Laboratories",
        icon: FlaskConical,
        description: "Our well-equipped laboratories provide hands-on experience in Physics, Chemistry, Biology and Computer Science. Students get the opportunity to perform experiments and develop practical skills that complement their theoretical knowledge.",
        features: ["Modern Physics Lab", "Advanced Chemistry Lab", "Biology Lab with Specimens", "Computer Lab with Latest Systems", "Mathematics Lab"],
    },
    "/facilities/hostel": {
        title: "Boarding & Hostel",
        icon: Home,
        description: "Our residential facility provides a safe, comfortable and home-like environment for students. With nutritious meals, recreational areas and study rooms, our hostels ensure holistic development of every child.",
        features: ["Spacious & Well-Ventilated Rooms", "Nutritious & Hygienic Meals", "24/7 Security", "Medical Facilities", "Recreation Rooms"],
    },
    "/facilities/transport": {
        title: "Transport",
        icon: Bus,
        description: "We offer a comprehensive fleet of buses covering all major routes in and around Karim Nagar. Safety is our priority with GPS-tracked vehicles and trained drivers ensuring secure commute for every student.",
        features: ["GPS-Tracked Vehicles", "Trained Drivers & Attendants", "Wide Network Coverage", "Regular Maintenance", "Safety-First Approach"],
    },
    "/facilities/games": {
        title: "Games & Sports",
        icon: Gamepad2,
        description: "SR Prime School believes in the all-round development of students. Our sports facilities include grounds for various outdoor and indoor games, promoting physical fitness and team spirit.",
        features: ["Spacious Playground", "Indoor Games Room", "Cricket & Football Fields", "Badminton & Table Tennis", "Annual Sports Day Events"],
    },
    "/facilities/library": {
        title: "Library",
        icon: BookOpen,
        description: "Our library is a treasure trove of knowledge with an extensive collection of books, journals, periodicals and digital resources. It provides a quiet and conducive environment for reading and research.",
        features: ["Vast Book Collection", "Digital Resources", "Reading Rooms", "Reference Section", "Regular Book Exhibitions"],
    },
};

export default function Facilities() {
    const location = useLocation();
    const data = facilityData[location.pathname] || facilityData["/facilities/laboratories"];
    const Icon = data.icon;

    return (
        <div>
            <div className="-mt-16">
                <PageHero title={data.title} subtitle="World-class facilities for holistic development" />
            </div>

            <section className="py-16 md:py-20">
                <div className="max-w-4xl mx-auto px-4 md:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center mx-auto mb-6">
                            <Icon className="w-8 h-8 text-secondary" />
                        </div>
                        <p className="text-muted-foreground leading-relaxed text-lg max-w-2xl mx-auto">
                            {data.description}
                        </p>
                    </motion.div>

                    <div className="grid sm:grid-cols-2 gap-4">
                        {data.features.map((f, i) => (
                            <motion.div
                                key={f}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.08 }}
                                className="bg-card rounded-xl p-5 shadow-sm border border-border/50 flex items-center gap-3"
                            >
                                <div className="w-3 h-3 rounded-full bg-secondary flex-shrink-0" />
                                <span className="font-medium text-foreground">{f}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}