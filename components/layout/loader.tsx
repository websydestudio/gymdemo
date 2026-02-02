"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export function CinematicLoader({ onComplete }: { onComplete: () => void }) {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(timer);
                    return 100;
                }
                return prev + Math.random() * 10;
            });
        }, 150);

        const timeout = setTimeout(() => {
            setProgress(100);
        }, 2000);

        return () => {
            clearInterval(timer);
            clearTimeout(timeout);
        }
    }, []);

    useEffect(() => {
        if (progress === 100) {
            setTimeout(onComplete, 800); // Wait a bit after 100%
        }
    }, [progress, onComplete]);

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-bg-primary text-white"
        >
            <div className="relative overflow-hidden mb-8">
                <motion.h1
                    initial={{ y: 100 }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-6xl md:text-8xl font-black uppercase tracking-tighter"
                >
                    Build <span className="text-accent">Power</span>
                </motion.h1>
            </div>

            <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden mt-4">
                <motion.div
                    className="h-full bg-accent"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ ease: "linear" }}
                />
            </div>
            <div className="mt-2 text-xs font-mono text-text-secondary">
                {Math.min(100, Math.floor(progress))}%
            </div>
        </motion.div>
    );
}
