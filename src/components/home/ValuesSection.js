"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Lightbulb, Star, TrendingUp, Rocket, Shield, Globe, Heart } from "lucide-react";

const values = [
    {
        icon: BrainCircuit,
        name: "Mindset",
        desc: "We believe the entrepreneurial journey starts with unshakeable mental conviction."
    },
    {
        icon: Lightbulb,
        name: "Innovation",
        desc: "We foster creative thinking and encourage bold, disruptive ideas to flourish."
    },
    {
        icon: Star,
        name: "Legacy",
        desc: "We build for the long term, leaving a lasting impact in every initiative we take.",
        highlight: true,
    },
    {
        icon: TrendingUp,
        name: "Investment",
        desc: "We connect members with investors and funding opportunities to accelerate growth."
    },
    {
        icon: Rocket,
        name: "Growth",
        desc: "Personal and professional growth is at the core of everything we do at DEC."
    },
    {
        icon: Shield,
        name: "Integrity",
        desc: "We act with transparency, ethics, and accountability in all our endeavors."
    },
    {
        icon: Globe,
        name: "Global Vision",
        desc: "We prepare members to think and act beyond borders for worldwide impact."
    },
    {
        icon: Heart,
        name: "Community",
        desc: "We build a supportive, inclusive environment where everyone can thrive."
    },
];

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
    }),
};

export function ValuesSection() {
    return (
        <section id="values" className="min-h-screen snap-start py-20 bg-white flex items-center border-t border-slate-50">
            <div className="container mx-auto px-6 max-w-7xl">

                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block bg-primary/10 border border-primary/20 text-primary px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest"
                    >
                        What We Stand For
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black text-slate-900 uppercase tracking-tight leading-tight"
                    >
                        Our Core <span className="text-primary italic">Values</span>
                    </motion.h2>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="h-1.5 w-24 bg-gradient-to-r from-primary to-orange-400 mx-auto rounded-full"
                    />
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.25 }}
                        className="text-slate-500 text-lg max-w-2xl mx-auto"
                    >
                        These core principles guide every decision, event, and initiative we take as a community.
                    </motion.p>
                </div>

                {/* Values Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
                    {values.map((val, i) => {
                        const Icon = val.icon;
                        return (
                            <motion.div
                                key={i}
                                custom={i}
                                variants={cardVariants}
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                whileHover={{ y: -6, scale: 1.02 }}
                                className={`relative group rounded-3xl p-7 border flex flex-col gap-4 transition-all duration-300 cursor-default overflow-hidden ${val.highlight
                                        ? "bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200 shadow-xl shadow-amber-500/10 ring-1 ring-amber-200/60"
                                        : "bg-white border-slate-100 shadow-sm hover:shadow-xl hover:border-primary/20"
                                    }`}
                            >
                                {/* Glow for highlight */}
                                {val.highlight && (
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-amber-300/20 rounded-full blur-3xl -z-10" />
                                )}

                                <div
                                    className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110 ${val.highlight ? "bg-amber-100 text-amber-500" : "bg-primary/10 text-primary"
                                        }`}
                                >
                                    <Icon className="w-6 h-6" />
                                </div>

                                <div>
                                    <h3
                                        className={`text-lg font-black mb-2 ${val.highlight ? "text-amber-700" : "text-slate-900"
                                            }`}
                                    >
                                        {val.name}
                                        {val.highlight && (
                                            <span className="ml-2 text-xs bg-amber-200 text-amber-700 px-2 py-0.5 rounded-full font-bold">
                                                Core
                                            </span>
                                        )}
                                    </h3>
                                    <p className="text-slate-500 text-sm leading-relaxed">{val.desc}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
