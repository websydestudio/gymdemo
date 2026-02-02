"use client";

import { Container } from "@/components/ui/container";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function PeakSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end start"]
    });

    const scale = useTransform(scrollYProgress, [0.3, 0.5], [0.8, 1.2]);
    const opacity = useTransform(scrollYProgress, [0.3, 0.4], [0, 1]);
    const textY = useTransform(scrollYProgress, [0.3, 0.5], [100, 0]);

    return (
        <section ref={containerRef} className="h-screen flex items-center justify-center bg-bg-secondary overflow-hidden relative">
            <Container className="relative z-10 text-center">
                <motion.div style={{ scale, opacity }}>
                    <h2 className="text-[10vw] font-black uppercase tracking-tighter leading-[0.8] text-white">
                        Dominate <br />
                        <span className="text-accent">Everything</span>
                    </h2>
                </motion.div>

                <motion.p
                    style={{ y: textY, opacity }}
                    className="mt-8 text-2xl md:text-4xl font-light text-text-secondary uppercase tracking-widest"
                >
                    Your limits are mostly mental.
                </motion.p>
            </Container>

            {/* Background Pulse */}
            <motion.div
                style={{ scale: useTransform(scrollYProgress, [0.4, 0.6], [1, 1.5]), opacity: useTransform(scrollYProgress, [0.4, 0.6], [0.1, 0]) }}
                className="absolute inset-0 bg-accent/20 rounded-full blur-[200px]"
            />

        </section>
    );
}
