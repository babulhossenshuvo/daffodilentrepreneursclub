"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [scrolled, setScrolled] = useState(false);
    const pathname = usePathname();

    const isHome = pathname === "/";

    // Track scroll inside the snap-container
    useEffect(() => {
        const container = document.querySelector(".snap-container");
        const target = container || window;

        const handleScroll = () => {
            const scrollY = container ? container.scrollTop : window.scrollY;
            setScrolled(scrollY > 60);
        };

        target.addEventListener("scroll", handleScroll, { passive: true });
        return () => target.removeEventListener("scroll", handleScroll);
    }, []);

    // On home page: transparent until scrolled; on other pages: always solid
    const isTransparent = isHome && !scrolled;

    const navLinks = [
        { name: "Home", href: "/" },
        {
            name: "About Us",
            href: "#",
            dropdown: [
                { name: "DEC at a Glance", href: "/about/at-a-glance" },
                { name: "Executive Committee", href: "/about/executive-committee" },
                { name: "Former Presidents", href: "/about/former-presidents" },
                { name: "Advising Panel", href: "/about/advisors" },
                { name: "Convener", href: "/about/convener" },
            ]
        },
        {
            name: "Members",
            href: "#",
            dropdown: [
                { name: "Club Members", href: "/members" },
            ]
        },
        { name: "Entrepreneurs", href: "/entrepreneurs" },
        { name: "Events", href: "/events" },
        { name: "Gallery", href: "/gallery" },
        { name: "Blog", href: "/blog" },
        { name: "Contact Us", href: "/contact" },
    ];

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isTransparent
                    ? "bg-transparent border-b border-white/10"
                    : "bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm"
                }`}
        >
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center group">
                    <div className="relative w-16 h-12 transition-transform group-hover:scale-105">
                        <Image
                            src="/assets/DSC.png"
                            alt="DEC Logo"
                            fill
                            className={`object-contain transition-all duration-500 ${isTransparent ? "brightness-0 invert" : ""
                                }`}
                            priority
                        />
                    </div>
                </Link>

                {/* Desktop Navigation */}
                <div className={`hidden md:flex items-center gap-6 text-sm font-semibold transition-colors duration-500 ${isTransparent ? "text-white/90" : "text-slate-600"
                    }`}>
                    {navLinks.map((link) => (
                        <div key={link.name} className="relative group">
                            {link.dropdown ? (
                                <button
                                    className={`flex items-center gap-1 py-4 transition-colors duration-200 ${isTransparent
                                            ? "hover:text-primary"
                                            : "hover:text-primary"
                                        }`}
                                    onMouseEnter={() => setActiveDropdown(link.name)}
                                    onMouseLeave={() => setActiveDropdown(null)}
                                >
                                    {link.name}
                                    <ChevronDown className="w-4 h-4" />

                                    {/* Dropdown */}
                                    <AnimatePresence>
                                        {activeDropdown === link.name && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: 10 }}
                                                className="absolute top-full left-0 w-56 bg-white border border-slate-100 rounded-xl shadow-xl overflow-hidden py-2 z-50"
                                            >
                                                {link.dropdown.map((item) => (
                                                    <Link
                                                        key={item.name}
                                                        href={item.href}
                                                        className="block px-4 py-2.5 text-slate-600 hover:bg-primary/5 hover:text-primary transition-colors text-sm"
                                                    >
                                                        {item.name}
                                                    </Link>
                                                ))}
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </button>
                            ) : (
                                <Link
                                    href={link.href}
                                    className={`transition-colors duration-200 hover:text-primary ${pathname === link.href
                                            ? "text-primary font-bold"
                                            : ""
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            )}
                        </div>
                    ))}
                </div>

                {/* CTA Button */}
                <div className="hidden md:flex items-center">
                    <a
                        href="https://forms.gle/CpuFHbPMCwXcUPAY8"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 shadow-lg ${isTransparent
                                ? "bg-primary text-slate-900 hover:bg-orange-400 shadow-primary/30"
                                : "bg-primary text-slate-900 hover:bg-orange-400 shadow-primary/20"
                            }`}
                    >
                        Become a Member
                    </a>
                </div>

                {/* Mobile Hamburger */}
                <button
                    className={`md:hidden p-2 transition-colors ${isTransparent ? "text-white hover:text-primary" : "text-slate-600 hover:text-primary"
                        }`}
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Toggle menu"
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Navigation */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-slate-100 overflow-hidden"
                    >
                        <div className="flex flex-col p-4 space-y-4">
                            {navLinks.map((link) => (
                                <div key={link.name}>
                                    {link.dropdown ? (
                                        <div className="space-y-2">
                                            <div className="font-bold text-slate-800">{link.name}</div>
                                            <div className="pl-4 border-l-2 border-slate-100 space-y-2">
                                                {link.dropdown.map((item) => (
                                                    <Link
                                                        key={item.name}
                                                        href={item.href}
                                                        className="block text-sm text-slate-500 hover:text-primary transition-colors py-1"
                                                        onClick={() => setIsOpen(false)}
                                                    >
                                                        {item.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    ) : (
                                        <Link
                                            href={link.href}
                                            className={`block font-semibold transition-colors hover:text-primary ${pathname === link.href ? "text-primary" : "text-slate-700"
                                                }`}
                                            onClick={() => setIsOpen(false)}
                                        >
                                            {link.name}
                                        </Link>
                                    )}
                                </div>
                            ))}
                            <hr className="border-slate-100" />
                            <a
                                href="https://forms.gle/CpuFHbPMCwXcUPAY8"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="block font-bold text-primary hover:text-orange-500 transition-colors"
                                onClick={() => setIsOpen(false)}
                            >
                                Become a Member →
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
