"use client";

import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function Navbar() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-bg-primary/80 backdrop-blur-md">
            <Container className="flex h-16 items-center justify-between">
                <Link href="/" className="text-2xl font-extrabold uppercase tracking-tighter text-white">
                    GYM<span className="text-accent">M</span>.
                </Link>

                <nav className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-wide text-text-secondary">
                    <Link href="#problem" className="hover:text-white transition-colors">
                        Problem
                    </Link>
                    <Link href="#system" className="hover:text-white transition-colors">
                        System
                    </Link>
                    <Link href="#pricing" className="hover:text-white transition-colors">
                        Membership
                    </Link>
                </nav>

                <div className="flex items-center gap-4">
                    <Button variant="primary" size="sm" className="hidden sm:flex">
                        Join The Movement
                    </Button>
                    <button className="md:hidden text-white">
                        {/* Mobile Menu Icon Placeholder */}
                        <div className="space-y-1.5 cursor-pointer group">
                            <span className="block w-6 h-0.5 bg-white group-hover:bg-accent transition-colors"></span>
                            <span className="block w-6 h-0.5 bg-white group-hover:bg-accent transition-colors"></span>
                        </div>
                    </button>
                </div>
            </Container>
        </header>
    );
}
