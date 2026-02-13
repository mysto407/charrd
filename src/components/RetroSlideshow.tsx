"use client";

import { useState, useEffect } from "react";

const images = [1, 2, 3, 4, 5, 6].map((n) => `/ch${n}.jpg`);

export default function RetroSlideshow() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isGlitching, setIsGlitching] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            // Trigger glitch effect
            setIsGlitching(true);

            // Change image after brief glitch delay
            setTimeout(() => {
                setCurrentIndex((prev) => (prev + 1) % images.length);
            }, 150);

            // Stop glitch effect
            setTimeout(() => {
                setIsGlitching(false);
            }, 400);
        }, 3000); // Change every 3 seconds

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="mt-auto pt-12">
            <div className="aspect-square relative overflow-hidden group bg-[#F5F5F0] border-2 border-black">
                {images.map((src, index) => (
                    <img
                        key={src}
                        src={src}
                        alt={`Gallery image ${index + 1}`}
                        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-300 ${index === currentIndex ? "opacity-100" : "opacity-0"
                            } ${isGlitching ? "glitch-image" : ""}`}
                    />
                ))}

                {/* Glitch overlay effects */}
                {isGlitching && (
                    <>
                        <div className="absolute inset-0 glitch-overlay-1"></div>
                        <div className="absolute inset-0 glitch-overlay-2"></div>
                        <div className="absolute inset-0 animate-glitch-scan bg-gradient-to-b from-transparent via-white/30 to-transparent"></div>
                        <div className="absolute inset-0 glitch-noise bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-60 pointer-events-none animate-noise-flicker"></div>
                    </>
                )}

                {/* CRT/Scanline overlay effect */}
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
                <div className="absolute inset-0 ring-1 ring-inset ring-black/10 pointer-events-none"></div>
            </div>

            <div className="flex justify-between items-end mt-2">
                <p className="font-mono text-[10px] uppercase opacity-40 hover:opacity-100 transition-opacity cursor-default tracking-widest">
                    Fig. 0{currentIndex + 1} — Gallery
                </p>
                <div className="flex gap-1">
                    {images.map((_, idx) => (
                        <div
                            key={idx}
                            className={`w-1 h-1 rounded-full transitions-all duration-300 ${idx === currentIndex ? 'bg-black' : 'bg-black/20'}`}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
