"use client";

import { motion } from "framer-motion";
import { ArrowRight, Users, Zap, Award, Globe } from "lucide-react";

const perks = [
    { icon: Users, title: "Thriving Community", desc: "Join 800+ like-minded entrepreneurs and innovators" },
    { icon: Zap, title: "Hands-On Learning", desc: "Real workshops, competitions, and startup challenges" },
    { icon: Award, title: "Mentorship Access", desc: "Connect directly with industry leaders and investors" },
    { icon: Globe, title: "Global Exposure", desc: "Participate in globally recognized entrepreneurship events" },
];

export function JoinSection() {
    return (
        <section id="join" className="min-h-screen snap-start py-20 flex items-center bg-[#0a0b1e] relative overflow-hidden">
            {/* Decorative blobs */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/15 rounded-full blur-[140px] pointer-events-none -translate-y-1/3 translate-x-1/3" />
            <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-orange-500/10 rounded-full blur-[140px] pointer-events-none translate-y-1/3 -translate-x-1/3" />

            <div className="container mx-auto px-6 max-w-6xl relative z-10">
                <div className="text-center space-y-16">

                    {/* Badge & Headline */}
                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-primary/15 border border-primary/30 text-xs font-black text-primary uppercase tracking-[0.25em]"
                        >
                            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                            Ready to Make Your Move?
                        </motion.div>

                        <motion.h2
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.15 }}
                            className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tight"
                        >
                            Become Part of{" "}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-300">
                                DEC
                            </span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.25 }}
                            className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed"
                        >
                            Your entrepreneurial journey starts here. Join a community that believes in turning bold ideas into
                            real-world impact. Applications are open — don't miss this chance.
                        </motion.p>
                    </div>

                    {/* Perks Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {perks.map((perk, i) => {
                            const Icon = perk.icon;
                            return (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    whileHover={{ y: -6 }}
                                    className="group bg-white/5 border border-white/10 rounded-3xl p-6 text-left flex flex-col gap-4 cursor-default hover:bg-white/10 hover:border-primary/30 transition-all duration-300"
                                >
                                    <div className="w-12 h-12 bg-primary/15 rounded-2xl flex items-center justify-center group-hover:bg-primary/25 transition-colors">
                                        <Icon className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <h4 className="text-white font-black text-base mb-1">{perk.title}</h4>
                                        <p className="text-slate-500 text-sm leading-relaxed">{perk.desc}</p>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>

                    {/* CTA Button */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-5"
                    >
                        <a
                            href="https://forms.gle/CpuFHbPMCwXcUPAY8"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group h-16 px-12 rounded-2xl bg-gradient-to-r from-primary to-orange-400 text-slate-900 font-black flex items-center gap-3 hover:from-orange-400 hover:to-primary transition-all shadow-2xl shadow-primary/25 transform hover:-translate-y-1 uppercase text-sm tracking-widest"
                        >
                            Apply Now — It's Free
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <p className="text-slate-500 text-sm font-semibold">
                            Open to all DIU students · No prior experience needed
                        </p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
