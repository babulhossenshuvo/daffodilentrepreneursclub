"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const sections = [
    { id: "hero", label: "Home" },
    { id: "about", label: "About" },
    { id: "values", label: "Values" },
    { id: "events", label: "Events" },
    { id: "gallery", label: "Gallery" },
    { id: "join", label: "Join Us" },
];

export function SectionNav() {
    const [active, setActive] = useState("hero");

    useEffect(() => {
        const observers = [];
        sections.forEach(({ id }) => {
            const el = document.getElementById(id);
            if (!el) return;
            const observer = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) setActive(id);
                },
                { threshold: 0.4 }
            );
            observer.observe(el);
            observers.push(observer);
        });
        return () => observers.forEach((o) => o.disconnect());
    }, []);

    const scrollTo = (id) => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <div className="fixed right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
            {sections.map((sec) => (
                <button
                    key={sec.id}
                    onClick={() => scrollTo(sec.id)}
                    title={sec.label}
                    className="group flex items-center gap-2 justify-end"
                >
                    <span className="text-xs font-bold text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-white/90 px-2 py-1 rounded-lg shadow-sm">
                        {sec.label}
                    </span>
                    <motion.div
                        animate={{
                            width: active === sec.id ? 28 : 8,
                            backgroundColor: active === sec.id ? "#FFC107" : "#CBD5E1",
                        }}
                        transition={{ duration: 0.3 }}
                        className="h-2 rounded-full"
                    />
                </button>
            ))}
        </div>
    );
}
