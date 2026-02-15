"use client";

import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const banners = [
    {
        id: 1,
        image: "/banners/banner1.jpg",
        alt: "Grand Max Infinity Banner 1",
        type: "desktop",
    },
    {
        id: 2,
        image: "/banners/banner2.jpg",
        alt: "Grand Max Infinity Banner 2",
        type: "desktop",
    },
    {
        id: 3,
        image: "/banners/mobile-banner1.jpg",
        alt: "Grand Max Infinity Banner 1",
        type: "mobile",
    },
    {
        id: 4,
        image: "/banners/mobile-banner2.jpg",
        alt: "Grand Max Infinity Banner 2",
        type: "mobile",
    },
];

export default function HeroSection() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [filteredBanners, setFilteredBanners] = useState(banners.filter(b => b.type === "desktop"));

    useEffect(() => {
        const handleResize = () => {
            const isMobile = window.innerWidth < 768; // Tailwind's md breakpoint is 768px
            const newBanners = banners.filter(b => b.type === (isMobile ? "mobile" : "desktop"));
            setFilteredBanners(newBanners);
            // Reset index if it goes out of bounds for the new list
            setCurrentIndex(prev => prev >= newBanners.length ? 0 : prev);
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const prevSlide = useCallback(() => {
        const isFirstSlide = currentIndex === 0;
        const newIndex = isFirstSlide ? filteredBanners.length - 1 : currentIndex - 1;
        setCurrentIndex(newIndex);
    }, [currentIndex, filteredBanners.length]);

    const nextSlide = useCallback(() => {
        const isLastSlide = currentIndex === filteredBanners.length - 1;
        const newIndex = isLastSlide ? 0 : currentIndex + 1;
        setCurrentIndex(newIndex);
    }, [currentIndex, filteredBanners.length]);

    useEffect(() => {
        if (filteredBanners.length === 0) return;
        const timer = setInterval(() => {
            nextSlide();
        }, 5000);
        return () => clearInterval(timer);
    }, [nextSlide, filteredBanners.length]);

    return (
        <section className="bg-white">
            <div className="max-w-[1500px] mx-auto px-0 sm:px-4 md:px-6 lg:px-8 pt-4">
                <div className="relative h-[350px] sm:h-[450px] md:h-[550px] lg:h-[600px] w-full rounded-2xl overflow-hidden group shadow-2xl">
                    {/* Banners */}
                    {filteredBanners.map((banner, index) => (
                        <div
                            key={banner.id}
                            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                                }`}
                        >
                            <Image
                                src={banner.image}
                                alt={banner.alt}
                                fill
                                priority={index === 0}
                                className="object-cover"
                            />
                        </div>
                    ))}

                    {/* Navigation Arrows */}
                    {filteredBanners.length > 1 && (
                        <>
                            <button
                                onClick={prevSlide}
                                className="hidden group-hover:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40 transition border border-white/30"
                            >
                                <ChevronLeft size={24} />
                            </button>
                            <button
                                onClick={nextSlide}
                                className="hidden group-hover:flex absolute right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-md text-white hover:bg-white/40 transition border border-white/30"
                            >
                                <ChevronRight size={24} />
                            </button>
                        </>
                    )}

                    {/* Pagination Dots */}
                    {filteredBanners.length > 1 && (
                        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                            {filteredBanners.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`w-3 h-3 rounded-full transition-all duration-300 ${index === currentIndex
                                        ? "bg-grandmax-blue w-8"
                                        : "bg-white/50 hover:bg-white/80"
                                        }`}
                                />
                            ))}
                        </div>
                    )}

                    {/* Subtle Overlay to make it feel premium */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none z-10" />
                </div>
            </div>
        </section>
    );
}
