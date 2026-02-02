"use client";

import { Container } from "@/components/ui/container";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function ProblemSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end end"]
    });

    const xLeft = useTransform(scrollYProgress, [0, 0.4], [-100, 0]);
    const xRight = useTransform(scrollYProgress, [0, 0.4], [100, 0]);
    const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);

    return (
        <section ref={containerRef} id="problem" className="min-h-screen bg-bg-secondary flex items-center justify-center py-20 overflow-hidden relative">
            <Container className="grid md:grid-cols-2 gap-12 items-center">

                <motion.div style={{ x: xLeft, opacity }} className="relative z-10">
                    <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none mb-6 text-white">
                        Average <br />
                        <span className="text-text-secondary">Results</span> <br />
                        Are Not An <br />
                        <span className="text-accent">Option.</span>
                    </h2>
                    <div className="w-24 h-2 bg-accent mt-8" />
                </motion.div>

                <motion.div style={{ x: xRight, opacity }} className="space-y-8 text-lg text-text-secondary md:pl-10 border-l-0 md:border-l border-border/50">
                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-white uppercase tracking-tight">The Trap</h3>
                        <p>
                            Most training plans fail because they lack intensity and purpose.
                            You go through the motions. You count reps. You check boxes.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-white uppercase tracking-tight">The Reality</h3>
                        <p>
                            Without a system, you are guessing. Growth requires
                            calculated stress and progressive overload.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-2xl font-bold text-white uppercase tracking-tight">The Solution</h3>
                        <p>
                            Structure. Discipline. Relentless execution.
                        </p>
                    </div>
                </motion.div>

            </Container>

            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-bg-primary/50 to-transparent pointer-events-none" />
        </section>
    );
}
