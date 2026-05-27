import axios from "axios";
import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "../components/shared/PageHero";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import {
    getStrapiMediaItems,
    getStrapiMediaUrl,
    STRAPI_URL,
} from "../lib/strapi";

const fallbackImages = Array.from({ length: 12 }, (_, i) => ({
    src: `//https://www.srprimeschoolrangaraopalli.com/assets/images/Gallery/${i + 1}.jpeg`,
    alt: `School Activity ${i + 1}`,
}));

export default function Gallery() {
    const [selected, setSelected] = useState(null);
    const [images, setImages] = useState(fallbackImages);

    useEffect(() => {
        axios
            .get(`${STRAPI_URL}/api/galleries?populate=*`)
            .then((res) => {
                console.log(res.data);

                const galleryImages = res.data.data.flatMap((gallery) =>
                    getStrapiMediaItems(gallery.image)
                        .map((img) => ({
                            src: getStrapiMediaUrl(img, "medium"),
                            alt:
                                img.alternativeText ||
                                gallery.title ||
                                "Gallery Image",
                        }))
                        .filter((img) => img.src)
                );

                if (galleryImages.length > 0) {
                    setImages(galleryImages);
                }
            })
            .catch((err) => {
                console.error(err);

                setImages(fallbackImages);
            });
    }, []);

    const navigate = (dir) => {
        if (selected === null) return;

        const next =
            (selected + dir + images.length) %
            images.length;

        setSelected(next);
    };

    return (
        <div>
            <div className="-mt-16">
                <PageHero
                    title="Gallery"
                    subtitle="Glimpses of life at SR Prime School"
                />
            </div>

            <section className="py-16 md:py-20">
                <div className="max-w-7xl mx-auto px-4 md:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {images.map((img, i) => (
                            <motion.button
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{
                                    opacity: 1,
                                    scale: 1,
                                }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.05 }}
                                onClick={() => setSelected(i)}
                                className="group relative aspect-square rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow"
                            >
                                <img
                                    src={img.src}
                                    alt={img.alt}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />

                                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors" />
                            </motion.button>
                        ))}
                    </div>
                </div>
            </section>

            <AnimatePresence>
                {selected !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
                        onClick={() => setSelected(null)}
                    >
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelected(null);
                            }}
                            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
                        >
                            <X className="w-6 h-6" />
                        </button>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                navigate(-1);
                            }}
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>

                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                navigate(1);
                            }}
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>

                        <motion.img
                            key={selected}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            src={images[selected].src}
                            alt={images[selected].alt}
                            className="max-w-full max-h-[85vh] object-contain rounded-lg"
                            onClick={(e) => e.stopPropagation()}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
