"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Info, Target, Eye, CheckCircle2 } from "lucide-react";

const tabs = [
    { id: "about", label: "About Us", icon: Info },
    { id: "mission", label: "Mission", icon: Target },
    { id: "vision", label: "Vision", icon: Eye },
];

const content = {
    about: {
        title: "About DEC",
        subtitle: "Who we are",
        description:
            "Daffodil Entrepreneurs' Club (DEC) is a student-driven platform at Daffodil International University dedicated to empowering aspiring entrepreneurs. Through hands-on learning, practical exposure, and a strong network of mentors and peers, DEC cultivates innovation, leadership, and a growth mindset.",
        highlights: [
            "Student-driven & university-backed",
            "Mentor network of 50+ industry experts",
            "Real-world startup exposure",
            "Community of 800+ driven members",
        ],
    },
    mission: {
        title: "Our Mission",
        subtitle: "What drives us forward",
        description:
            "To cultivate a thriving ecosystem of innovation where students are empowered to transform ideas into sustainable business ventures. We strive to bridge the gap between academic theory and practical business through mentorship, skill development, and real-world entrepreneurial experiences.",
        highlights: [
            "Transform ideas into sustainable ventures",
            "Bridge academia and business world",
            "Provide mentorship & skill development",
            "Inspire courageous action-taking",
        ],
    },
    vision: {
        title: "Our Vision",
        subtitle: "The future we're building",
        description:
            "To be the premier student-led entrepreneurial hub in Bangladesh, recognized globally for producing ethical, innovative, and socially responsible business leaders who contribute significantly to the national and global economy.",
        highlights: [
            "Premier entrepreneurial hub in Bangladesh",
            "Globally recognized program",
            "Ethical & socially responsible leaders",
            "National & global economic impact",
        ],
    },
};

export function AboutSection() {
    const [activeTab, setActiveTab] = useState("about");

    return (
        <section id="about" className="min-h-screen snap-start py-20 bg-gradient-to-b from-white to-slate-50 flex items-center">
            <div className="container mx-auto px-6 max-w-7xl">

                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block bg-gradient-to-r from-primary to-orange-400 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg shadow-yellow-500/20"
                    >
                        About Daffodil Entrepreneurs' Club
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight"
                    >
                        <span className="text-primary">Discover</span> Our Story
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-500 text-lg max-w-2xl mx-auto"
                    >
                        Explore our mission, vision, and the journey that defines who we are
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">

                    {/* YouTube Video */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="relative rounded-3xl overflow-hidden shadow-2xl bg-black border border-slate-100 w-full aspect-video"
                    >
                        <iframe
                            width="100%"
                            height="100%"
                            src="https://www.youtube.com/embed/jXOIS10QwaY?autoplay=0&mute=0&loop=1&playlist=jXOIS10QwaY&controls=1&showinfo=0&rel=0&modestbranding=1"
                            title="DEC Story"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            className="absolute inset-0 w-full h-full"
                        />
                    </motion.div>

                    {/* Tab Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="flex flex-col gap-6"
                    >
                        {/* Tab Buttons */}
                        <div className="flex flex-wrap gap-3 bg-slate-100 p-2 rounded-2xl w-fit">
                            {tabs.map((tab) => {
                                const isActive = activeTab === tab.id;
                                const Icon = tab.icon;
                                return (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${isActive
                                                ? "bg-gradient-to-r from-primary to-orange-400 text-white shadow-lg shadow-yellow-500/20"
                                                : "text-slate-500 hover:text-slate-800 hover:bg-white"
                                            }`}
                                    >
                                        <Icon size={16} />
                                        {tab.label}
                                    </button>
                                );
                            })}
                        </div>

                        {/* Content Card */}
                        <div className="bg-white rounded-3xl p-8 shadow-[0_10px_50px_-10px_rgba(0,0,0,0.1)] border border-slate-100 flex-1 flex flex-col justify-between gap-6">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeTab}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -12 }}
                                    transition={{ duration: 0.3 }}
                                    className="space-y-5"
                                >
                                    <div>
                                        <p className="text-xs font-black text-primary uppercase tracking-[0.2em] mb-1">
                                            {content[activeTab].subtitle}
                                        </p>
                                        <h3 className="text-2xl md:text-3xl font-black text-slate-900">{content[activeTab].title}</h3>
                                    </div>
                                    <p className="text-slate-600 leading-relaxed text-[15px]">{content[activeTab].description}</p>

                                    {/* Highlights */}
                                    <div className="grid grid-cols-1 gap-3 pt-2">
                                        {content[activeTab].highlights.map((point, i) => (
                                            <div key={i} className="flex items-start gap-3">
                                                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                                                <span className="text-slate-700 text-sm font-semibold">{point}</span>
                                            </div>
                                        ))}
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
