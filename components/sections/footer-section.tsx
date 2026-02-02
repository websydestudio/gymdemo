"use client";

import { useRef } from "react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "framer-motion";

export function FooterSection() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start end", "end end"],
    });

    const y = useTransform(scrollYProgress, [0, 1], [-100, 0]);
    const opacity = useTransform(scrollYProgress, [0.5, 1], [0, 1]);

    return (
        <footer ref={containerRef} className="relative h-screen flex items-center justify-center bg-bg-secondary overflow-hidden">
            {/* Background Noise/Texture could go here */}

            <Container className="relative z-10 flex flex-col items-center text-center">
                <motion.h2
                    style={{ y, opacity }}
                    className="text-5xl md:text-8xl font-black uppercase tracking-tighter text-white mb-8"
                >
                    This Is Where <br />
                    <span className="text-text-secondary">Serious Training</span> <br />
                    Begins.
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="flex flex-col sm:flex-row gap-4"
                >
                    <Button variant="primary" size="lg" className="px-12 text-xl">
                        Apply Now
                    </Button>
                    <Button variant="outline" size="lg" className="px-12 text-xl">
                        Book a Demo
                    </Button>
                </motion.div>

                <div className="absolute bottom-8 left-0 right-0 flex justify-between items-center px-8 text-xs text-text-secondary uppercase tracking-widest">
                    <span>© 2024 Gym Brand Inc.</span>
                    <div className="flex gap-4">
                        <a href="#" className="hover:text-white transition-colors">Instagram</a>
                        <a href="#" className="hover:text-white transition-colors">Twitter</a>
                        <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                    </div>
                </div>
            </Container>
        </footer>
    );
}
