"use client";

import { Container } from "@/components/ui/container";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function SystemSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // 3 steps
    const step1Opacity = useTransform(scrollYProgress, [0.1, 0.25, 0.35, 0.5], [0, 1, 1, 0]);
    const step1Y = useTransform(scrollYProgress, [0.1, 0.25, 0.35, 0.5], [50, 0, 0, -50]);

    const step2Opacity = useTransform(scrollYProgress, [0.4, 0.55, 0.65, 0.8], [0, 1, 1, 0]);
    const step2Y = useTransform(scrollYProgress, [0.4, 0.55, 0.65, 0.8], [50, 0, 0, -50]);

    const step3Opacity = useTransform(scrollYProgress, [0.7, 0.85, 0.95, 1], [0, 1, 1, 1]);
    const step3Y = useTransform(scrollYProgress, [0.7, 0.85, 0.95, 1], [50, 0, 0, 0]);

    return (
        <section id="system" ref={containerRef} className="relative h-[300vh] bg-bg-primary">
            <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
                <Container className="text-center relative z-10">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div style={{ opacity: step1Opacity, y: step1Y }} className="absolute">
                            <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter text-white">
                                Strength
                            </h2>
                            <p className="mt-4 text-xl text-text-secondary uppercase tracking-widest">
                                Foundation of everything
                            </p>
                        </motion.div>

                        <motion.div style={{ opacity: step2Opacity, y: step2Y }} className="absolute">
                            <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter text-white">
                                Discipline
                            </h2>
                            <p className="mt-4 text-xl text-text-secondary uppercase tracking-widest">
                                The fuel for growth
                            </p>
                        </motion.div>

                        <motion.div style={{ opacity: step3Opacity, y: step3Y }} className="absolute">
                            <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter text-accent">
                                Consistency
                            </h2>
                            <p className="mt-4 text-xl text-white uppercase tracking-widest">
                                The only secret
                            </p>
                        </motion.div>
                    </div>
                </Container>

                {/* Background Progress Bar */}
                <div className="absolute right-8 top-1/2 -translate-y-1/2 h-64 w-1 bg-white/10 rounded-full hidden md:block">
                    <motion.div
                        style={{ height: scrollYProgress }}
                        className="w-full bg-accent rounded-full origin-top"
                    />
                </div>
            </div>
        </section>
    );
}
