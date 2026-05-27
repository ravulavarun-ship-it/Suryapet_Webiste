import React, {
    useState,
    useEffect,
} from "react";

import axios from "axios";
import {
    getStrapiMediaItems,
    getStrapiMediaUrl,
    STRAPI_URL,
} from "../../lib/strapi";

import {
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

const fallbackSlides = [
    {
        src: "https://www.srprimeschoolrangaraopalli.com/assets/images/Carousel/1.jpeg",
    },
];

export default function HeroCarousel() {
    const [current, setCurrent] =
        useState(0);

    const [slides, setSlides] =
        useState(fallbackSlides);

    useEffect(() => {
        axios
            .get(
                `${STRAPI_URL}/api/banners?populate=*`
            )
            .then((res) => {
                const bannerSlides =
                    res.data.data.flatMap(
                        (item) =>
                            getStrapiMediaItems(
                                item.image
                            )
                                .map((image) => ({
                                    src: getStrapiMediaUrl(
                                        image,
                                        "large"
                                    ),
                                }))
                                .filter(
                                    (slide) =>
                                        slide.src
                                )
                    );

                if (
                    bannerSlides.length > 0
                ) {
                    setSlides(
                        bannerSlides
                    );
                }
            })
            .catch((err) => {
                console.error(err);
            });
    }, []);

    useEffect(() => {
        const interval =
            setInterval(() => {
                setCurrent(
                    (prev) =>
                        (prev + 1) %
                        slides.length
                );
            }, 5000);

        return () =>
            clearInterval(interval);
    }, [slides.length]);

    const nextSlide = () => {
        setCurrent(
            (prev) =>
                (prev + 1) %
                slides.length
        );
    };

    const prevSlide = () => {
        setCurrent(
            (prev) =>
                (prev - 1 +
                    slides.length) %
                slides.length
        );
    };

    return (
        <section className="relative w-full h-[250px] md:h-[500px] lg:h-[650px] overflow-hidden">
            {/* Banner Image */}
            <img
                src={slides[current]?.src}
                alt="Banner"
                className="w-full h-full object-cover object-center"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/40" />

            {/* Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-end text-center px-4 pb-20 md:pb-28 z-10">
                <h1 className="text-white text-3xl md:text-5xl lg:text-6xl font-bold drop-shadow-lg">
                    Welcome to SR Prime School
                </h1>

                <p className="text-white text-base md:text-xl mt-4">
                    Admissions are open! To
                    explore more, please visit
                    the campus.
                </p>
            </div>

            {/* Left Arrow */}
            <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full backdrop-blur-sm"
            >
                <ChevronLeft />
            </button>

            {/* Right Arrow */}
            <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 text-white p-2 rounded-full backdrop-blur-sm"
            >
                <ChevronRight />
            </button>

            {/* Dots */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                {slides.map((_, i) => (
                    <button
                        key={i}
                        onClick={() =>
                            setCurrent(i)
                        }
                        className={`w-3 h-3 rounded-full transition-all ${current === i
                                ? "bg-white scale-125"
                                : "bg-white/50"
                            }`}
                    />
                ))}
            </div>
        </section>
    );
}
