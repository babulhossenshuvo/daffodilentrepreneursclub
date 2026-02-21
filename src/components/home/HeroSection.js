"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
    ArrowRight, Play, Users, Rocket, Calendar, Handshake, ChevronDown
} from "lucide-react";

const stats = [
    { label: "Active Members", value: "800+", icon: Users },
    { label: "Startups Launched", value: "50+", icon: Rocket },
    { label: "Live Events", value: "120+", icon: Calendar },
    { label: "Industry Partners", value: "25+", icon: Handshake },
];

export function HeroSection() {
    return (
        <section
            id="hero"
            className="relative w-full snap-start"
            style={{ height: "100vh", minHeight: 600 }}
        >
            {/* ─── Background ─── */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <Image
                    src="/assets/hero.jpg"
                    alt="Daffodil Entrepreneurs Club"
                    fill
                    className="object-cover object-center"
                    priority
                    quality={95}
                />

                {/* Dark base */}
                <div className="absolute inset-0" style={{ background: "rgba(5,5,15,0.52)" }} />

                {/* Top strip — navbar blend */}
                <div
                    className="absolute top-0 inset-x-0 h-32"
                    style={{ background: "linear-gradient(to bottom, rgba(5,5,15,0.75) 0%, transparent 100%)" }}
                />

                {/* Bottom strip — stats zone */}
                <div
                    className="absolute bottom-0 inset-x-0 h-56"
                    style={{ background: "linear-gradient(to top, rgba(5,5,15,0.92) 0%, rgba(5,5,15,0.5) 60%, transparent 100%)" }}
                />

                {/* Central amber halo */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            "radial-gradient(ellipse 65% 50% at 50% 38%, rgba(255,193,7,0.20) 0%, rgba(255,140,0,0.08) 50%, transparent 75%)",
                    }}
                />

                {/* Corner vignette */}
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            "radial-gradient(ellipse 100% 90% at 50% 50%, transparent 30%, rgba(0,0,0,0.65) 100%)",
                    }}
                />

                {/* Top-left cool accent */}
                <div
                    className="absolute -top-24 -left-24 w-[500px] h-[500px] pointer-events-none rounded-full"
                    style={{
                        background:
                            "radial-gradient(circle, rgba(56,189,248,0.09) 0%, transparent 70%)",
                    }}
                />
            </div>

            {/* ─── Content wrapper ─── */}
            <div className="absolute inset-0 flex flex-col">

                {/* ── Main content — vertically centered ── */}
                <div className="flex-1 flex items-center justify-center px-4 md:px-8">
                    <div className="w-full max-w-6xl mx-auto flex flex-col items-center text-center">

                        {/* Pill badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="mb-6 md:mb-8 inline-flex items-center gap-2.5 px-5 py-2 rounded-full text-[11px] md:text-xs font-extrabold uppercase tracking-[0.28em] text-white/85"
                            style={{
                                background: "rgba(255,255,255,0.09)",
                                border: "1px solid rgba(255,255,255,0.16)",
                                backdropFilter: "blur(10px)",
                            }}
                        >
                            <span
                                className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"
                                style={{ boxShadow: "0 0 8px #fbbf24" }}
                            />
                            Daffodil Entrepreneurs Club · Est. 2019
                        </motion.div>

                        {/* Headline */}
                        <motion.h1
                            initial={{ opacity: 0, y: 22 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.75, ease: "easeOut", delay: 0.1 }}
                            className="w-full font-black leading-[1.06] tracking-tight mb-5 md:mb-7"
                            style={{
                                fontSize: "clamp(2.6rem, 7vw, 6.5rem)",
                                textShadow: "0 4px 48px rgba(0,0,0,0.7)",
                            }}
                        >
                            <span className="text-white">Building </span>
                            <span
                                style={{
                                    color: "#FFC107",
                                    textShadow:
                                        "0 0 40px rgba(255,193,7,0.65), 0 0 80px rgba(255,193,7,0.30), 0 4px 24px rgba(0,0,0,0.5)",
                                    fontStyle: "italic",
                                }}
                            >
                                Leaders
                            </span>
                            <br />
                            <span className="text-white">Empowering </span>
                            <span
                                style={{
                                    fontStyle: "italic",
                                    backgroundImage:
                                        "linear-gradient(135deg, #FFE082 0%, #FFC107 40%, #FF9800 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    filter: "drop-shadow(0 0 30px rgba(255,193,7,0.55))",
                                }}
                            >
                                Innovators
                            </span>
                        </motion.h1>

                        {/* Glowing divider under headline */}
                        <motion.div
                            initial={{ scaleX: 0, opacity: 0 }}
                            animate={{ scaleX: 1, opacity: 1 }}
                            transition={{ delay: 0.45, duration: 0.6 }}
                            className="mb-6 md:mb-8"
                        >
                            <div
                                className="h-[3px] rounded-full mx-auto"
                                style={{
                                    width: "clamp(120px, 22vw, 280px)",
                                    background:
                                        "linear-gradient(to right, transparent, #FFC107, #FF9800, transparent)",
                                    boxShadow:
                                        "0 0 18px rgba(255,193,7,0.75), 0 0 40px rgba(255,193,7,0.30)",
                                }}
                            />
                        </motion.div>

                        {/* Sub-headline */}
                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3, duration: 0.6 }}
                            className="mb-8 md:mb-10 text-white/70 leading-relaxed font-medium"
                            style={{
                                fontSize: "clamp(0.9rem, 1.8vw, 1.15rem)",
                                maxWidth: "min(680px, 90vw)",
                            }}
                        >
                            DEC is more than a club — it's a{" "}
                            <span
                                className="font-bold text-amber-300"
                                style={{ textShadow: "0 0 18px rgba(255,193,7,0.40)" }}
                            >
                                high-impact entrepreneurial ecosystem
                            </span>{" "}
                            where mindset meets mentorship, industry exposure, and real-world investment opportunities.
                        </motion.p>

                        {/* CTA Buttons */}
                        <motion.div
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.44, duration: 0.6 }}
                            className="flex flex-row flex-wrap items-center justify-center gap-4"
                        >
                            <a
                                href="https://forms.gle/CpuFHbPMCwXcUPAY8"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-2.5 rounded-xl font-extrabold uppercase tracking-widest transition-all duration-300 hover:-translate-y-0.5 hover:brightness-110 active:scale-95"
                                style={{
                                    padding: "clamp(10px,1.5vw,14px) clamp(22px,3vw,40px)",
                                    fontSize: "clamp(0.7rem,1vw,0.82rem)",
                                    background: "linear-gradient(135deg,#FFC107 0%,#FF9800 100%)",
                                    color: "#111",
                                    boxShadow:
                                        "0 6px 28px rgba(255,193,7,0.50), 0 2px 8px rgba(0,0,0,0.35), inset 0 1px 0 rgba(255,255,255,0.28)",
                                }}
                            >
                                Join the Ecosystem
                                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                            </a>

                            <Link
                                href="/about/at-a-glance"
                                className="group inline-flex items-center gap-2.5 rounded-xl font-bold uppercase tracking-widest text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/15 active:scale-95"
                                style={{
                                    padding: "clamp(10px,1.5vw,14px) clamp(22px,3vw,40px)",
                                    fontSize: "clamp(0.7rem,1vw,0.82rem)",
                                    border: "1.5px solid rgba(255,255,255,0.25)",
                                    background: "rgba(255,255,255,0.08)",
                                    backdropFilter: "blur(14px)",
                                    boxShadow: "0 4px 20px rgba(0,0,0,0.22)",
                                }}
                            >
                                <Play
                                    className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                                    style={{ filter: "drop-shadow(0 0 5px #FFC107)" }}
                                />
                                Watch Our Story
                            </Link>
                        </motion.div>
                    </div>
                </div>

                {/* ── Stats bar — bottom ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 0.7 }}
                    className="px-4 md:px-8 pb-6"
                >
                    <div
                        className="max-w-4xl mx-auto grid grid-cols-4 rounded-2xl overflow-hidden"
                        style={{
                            background: "rgba(5,5,15,0.65)",
                            backdropFilter: "blur(24px)",
                            border: "1px solid rgba(255,255,255,0.09)",
                            boxShadow:
                                "0 8px 40px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.07)",
                        }}
                    >
                        {stats.map((s, i) => {
                            const Icon = s.icon;
                            return (
                                <div
                                    key={i}
                                    className="group flex flex-col items-center justify-center gap-1.5 py-4 px-2 cursor-default transition-colors duration-300"
                                    style={{
                                        borderRight:
                                            i < 3 ? "1px solid rgba(255,255,255,0.07)" : "none",
                                    }}
                                    onMouseEnter={e => (e.currentTarget.style.background = "rgba(255,193,7,0.07)")}
                                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                                >
                                    <div
                                        className="w-8 h-8 rounded-lg flex items-center justify-center mb-0.5 transition-transform duration-300 group-hover:scale-110"
                                        style={{
                                            background: "rgba(255,193,7,0.14)",
                                            border: "1px solid rgba(255,193,7,0.22)",
                                        }}
                                    >
                                        <Icon className="w-4 h-4 text-amber-400" />
                                    </div>
                                    <span
                                        className="font-black text-white"
                                        style={{ fontSize: "clamp(1.3rem,2.5vw,2rem)" }}
                                    >
                                        {s.value}
                                    </span>
                                    <span
                                        className="text-white/40 font-bold uppercase tracking-widest text-center"
                                        style={{ fontSize: "clamp(8px,0.7vw,10px)" }}
                                    >
                                        {s.label}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Scroll cue */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="absolute bottom-24 right-6 md:right-10 flex flex-col items-center gap-1"
                >
                    <div
                        className="w-5 h-8 rounded-full flex items-start justify-center pt-1.5"
                        style={{ border: "1.5px solid rgba(255,255,255,0.18)" }}
                    >
                        <motion.div
                            animate={{ y: [0, 9, 0] }}
                            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                            className="w-1.5 h-1.5 rounded-full"
                            style={{
                                background: "#FFC107",
                                boxShadow: "0 0 8px #FFC107",
                            }}
                        />
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-white/20" />
                </motion.div>
            </div>
        </section>
    );
}
