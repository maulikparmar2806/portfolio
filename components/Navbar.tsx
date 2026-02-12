"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Prevent body scroll when menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
    }, [isMenuOpen]);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Services", href: "/#services" },
        { name: "Experience", href: "/#experience" },
        { name: "Projects", href: "/#projects" },
        // { name: "Skills", href: "/#skills" },
        // { name: "Education", href: "/#education" },
        { name: "Dev Ledger", href: "/dev-ledger" },
        { name: "Contact", href: "/#contact" },
    ];

    return (
        <>
            <nav
                className={`fixed top-0 left-0 right-0 transition-all duration-300 h-20 ${isScrolled ? "glass py-4 border-none shadow-lg" : "bg-transparent py-6"
                    } ${isMenuOpen ? "z-[100]" : "z-50"}`}
            >
                <div className="max-w-7xl mx-auto px-6 mt-2 flex justify-between items-center">
                    <Link
                        href="/"
                        className="text-4xl font-bold tracking-tight text-white focus:outline-none"
                        onClick={() => setIsMenuOpen(false)}
                    >
                        MP<span className="text-primary">.</span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-lg font-medium text-text-secondary hover:text-white transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden text-white p-2 focus:outline-none z-[70] relative group"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {isMenuOpen ? (
                            <div className="relative w-6 h-6 flex items-center justify-center">
                                <span className="absolute w-6 h-[2px] bg-white rotate-45 transition-transform duration-300"></span>
                                <span className="absolute w-6 h-[2px] bg-white -rotate-45 transition-transform duration-300"></span>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-1.5 items-end group-hover:items-center transition-all duration-300">
                                <span className="w-6 h-[2.5px] bg-white rounded-full transition-all duration-300 group-hover:bg-primary"></span>
                                <span className="w-4 h-[2.5px] bg-white rounded-full transition-all duration-300 group-hover:w-6 group-hover:bg-primary"></span>
                                <span className="w-6 h-[2.5px] bg-white rounded-full transition-all duration-300 group-hover:bg-primary"></span>
                            </div>
                        )}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Backdrop */}
            <div
                className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-[80] md:hidden transition-opacity duration-300 ${isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                onClick={() => setIsMenuOpen(false)}
            />

            {/* Mobile Menu Side Drawer */}
            <div
                className={`fixed top-0 right-0 bottom-0 w-[300px] glass z-[90] md:hidden border-l border-white/10 transition-transform duration-300 ease-in-out ${isMenuOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="flex flex-col p-8 pt-24 gap-6">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-xl font-medium text-text-secondary hover:text-white transition-colors border-b border-white/5 pb-2 hover:border-primary/30"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
}
