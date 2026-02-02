"use client";

import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";

const cards = [
    {
        title: "Increase Retention",
        description: "Members stay for results. Our system delivers them consistently.",
    },
    {
        title: "Build Elite Culture",
        description: "Attract serious athletes who pay premium for quality.",
    },
    {
        title: "Stand Apart",
        description: "Stop competing on price. Compete on authority and dominance.",
    }
];

export function BusinessSection() {
    return (
        <section className="bg-bg-primary py-32 border-t border-border">
            <Container>
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tight text-white mb-4">
                        Not Just Training. <span className="text-accent">A System.</span>
                    </h2>
                    <p className="text-text-secondary text-lg max-w-2xl mx-auto">
                        For gym owners who demand excellence. transform your facility into a powerhouse.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {cards.map((card, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="bg-bg-secondary p-8 border border-border group hover:border-accent transition-colors duration-300"
                        >
                            <h3 className="text-2xl font-bold uppercase tracking-tight text-white mb-4 group-hover:text-accent transition-colors">
                                {card.title}
                            </h3>
                            <p className="text-text-secondary">
                                {card.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </Container>
        </section>
    );
}
