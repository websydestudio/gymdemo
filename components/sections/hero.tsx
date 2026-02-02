"use client";

import { useRef } from "react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";

export function HeroSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });


    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    // Parallax for shapes
    const shapeY = useTransform(scrollYProgress, [0, 1], [0, -100]);

    return (
        <section ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-bg-primary">

            {/* Abstract Background Shapes */}
            <motion.div
                style={{ y: shapeY }}
                className="absolute top-[-20%] right-[-10%] w-[800px] h-[800px] bg-bg-secondary rounded-full opacity-50 blur-[100px] pointer-events-none"
            />
            <motion.div
                style={{ y: shapeY }}
                className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] pointer-events-none"
            />

            {/* Grain Overlay */}
            <div className="absolute inset-0 opacity-20 pointer-events-none mix-blend-overlay"
                style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 400 400\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E")' }}
            />

            <Container className="relative z-10 flex flex-col items-center text-center">
                <motion.h1
                    className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold uppercase tracking-tighter text-white leading-[0.9] mb-6"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
                >
                    Build <span className="text-accent">Power</span>.<br />
                    Break <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">Limits</span>.
                </motion.h1>

                <motion.p
                    className="max-w-xl text-lg md:text-xl text-text-secondary font-medium tracking-wide mb-10"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                >
                    Elite training systems for athletes, lifters, and gym owners.
                    Push beyond average.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
                >
                    <Button size="lg" className="w-full sm:w-auto text-lg px-8">
                        Join The Movement
                    </Button>
                    <Button variant="outline" size="lg" className="w-full sm:w-auto text-lg px-8">
                        Explore The System
                    </Button>
                </motion.div>
            </Container>

            {/* Scroll Indicator */}
            <motion.div
                style={{ opacity }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-secondary text-xs uppercase tracking-widest"
            >
                <span>Scroll Trigger</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-accent to-transparent" />
            </motion.div>

        </section>
    );
}
