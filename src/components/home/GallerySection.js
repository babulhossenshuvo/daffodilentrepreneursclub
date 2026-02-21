"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const memories = [
    { id: 1, src: "/assets/GEW_2025/gew_1.jpg", alt: "Global Entrepreneurship Week 2025" },
    { id: 2, src: "/assets/486670610_1071599498343052_1888330629765212462_n.jpg", alt: "Club Meetup Moments" },
    { id: 3, src: "/assets/GEW_2025/gew_2.jpg", alt: "GEW Celebration" },
    { id: 4, src: "/assets/486959948_1071599525009716_7744494800565695251_n.jpg", alt: "Workshop Highlights" },
    { id: 5, src: "/assets/GEW_2025/gew_3.jpg", alt: "GEW Event Highlights" },
];

export function GallerySection() {
    return (
        <section id="gallery" className="min-h-screen snap-start py-20 bg-white flex flex-col justify-center">
            <div className="container mx-auto px-4 max-w-7xl">

                {/* Header */}
                <div className="text-center mb-16 space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-block bg-primary/10 border border-primary/20 text-primary px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest"
                    >
                        Club Moments
                    </motion.div>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight"
                    >
                        Explore The <span className="text-primary italic">Club Albums</span>
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-slate-500 text-lg max-w-2xl mx-auto"
                    >
                        A visual journey through our events, workshops, competitions, and unforgettable moments.
                    </motion.p>
                </div>

                {/* Panoramic Gallery */}
                <div className="relative w-full max-w-[1400px] mx-auto mb-16">
                    <div className="flex justify-center items-center h-[420px] md:h-[500px] gap-3">
                        {memories.map((item, index) => {
                            const isCenter = index === 2;
                            const isMid = index === 1 || index === 3;
                            const height = isCenter ? "h-[380px] md:h-[460px]" : isMid ? "h-[330px] md:h-[390px]" : "h-[270px] md:h-[320px]";
                            const rotateY =
                                index === 0 ? "18deg" : index === 1 ? "9deg" : index === 2 ? "0deg" : index === 3 ? "-9deg" : "-18deg";
                            const zIndex = isCenter ? 30 : isMid ? 20 : 10;

                            return (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    whileHover={{ scale: 1.08, zIndex: 50 }}
                                    style={{
                                        transform: `perspective(2000px) rotateY(${rotateY})`,
                                        zIndex,
                                    }}
                                    className={`relative flex-1 min-w-0 overflow-hidden shadow-2xl rounded-2xl bg-gray-100 ${height} transition-all duration-500 cursor-pointer`}
                                >
                                    <div className="relative w-full h-full">
                                        <Image
                                            src={item.src}
                                            alt={item.alt}
                                            fill
                                            className="object-cover"
                                            sizes="(max-width: 768px) 100vw, 20vw"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40 hover:opacity-10 transition-opacity duration-300" />
                                        <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 hover:opacity-100 transition-opacity duration-300">
                                            <p className="text-white text-xs font-bold truncate">{item.alt}</p>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Dark CTA Banner */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative w-full rounded-[2rem] overflow-hidden bg-[#0a0b1e] text-center px-6 py-16 shadow-2xl isolate"
                >
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2 -z-10" />
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-[120px] -translate-x-1/2 translate-y-1/2 -z-10" />
                    <div className="relative z-10 space-y-6">
                        <h3 className="text-3xl md:text-5xl font-black text-white tracking-tight">
                            Every Moment. Every Memory.
                        </h3>
                        <p className="text-slate-400 font-semibold tracking-[0.2em] text-sm uppercase">
                            Be A Part of Our Growing Story
                        </p>
                        <Link href="/gallery">
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center gap-3 bg-primary text-slate-900 px-10 py-4 rounded-xl font-black text-lg hover:bg-orange-400 transition-all shadow-xl shadow-primary/20 mt-4"
                            >
                                Explore Full Gallery
                                <ArrowRight className="w-5 h-5" />
                            </motion.button>
                        </Link>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
