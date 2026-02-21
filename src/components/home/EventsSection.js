"use client";

import { motion } from "framer-motion";
import { CalendarDays, MapPin, Clock, ArrowRight } from "lucide-react";
import Link from "next/link";

const events = [
    {
        id: 1,
        title: "Global Entrepreneurship Week 2025",
        date: "November 18–22, 2025",
        time: "10:00 AM",
        location: "DIU Campus, Dhaka",
        category: "Flagship Event",
        description:
            "A week-long celebration of innovation and entrepreneurship with workshops, panels, startup pitches, and networking events featuring industry leaders.",
        color: "from-amber-400 to-orange-500",
        light: "bg-amber-50 border-amber-100",
        tag: "bg-amber-100 text-amber-700",
    },
    {
        id: 2,
        title: "Breakfast Meetup & Startup Fair",
        date: "March 2025",
        time: "8:00 AM",
        location: "Student Activity Center",
        category: "Networking",
        description:
            "Connect over breakfast with fellow entrepreneurs, showcase early-stage ideas, and gain feedback from experienced mentors and investors.",
        color: "from-sky-400 to-blue-500",
        light: "bg-sky-50 border-sky-100",
        tag: "bg-sky-100 text-sky-700",
    },
    {
        id: 3,
        title: "Mindset Masterclass Series",
        date: "Every 2nd Friday",
        time: "3:00 PM",
        location: "DIU Auditorium",
        category: "Workshop",
        description:
            "Deep-dive sessions on entrepreneurial psychology, resilience, decision-making, and leadership from top speakers and successful founders.",
        color: "from-violet-400 to-purple-500",
        light: "bg-violet-50 border-violet-100",
        tag: "bg-violet-100 text-violet-700",
    },
    {
        id: 4,
        title: "Startup Pitch Competition",
        date: "May 2025",
        time: "9:00 AM",
        location: "Convention Hall, DIU",
        category: "Competition",
        description:
            "Present your startup idea to a panel of VCs and entrepreneurs. Win funding, mentorship, and incubation support for your next big venture.",
        color: "from-emerald-400 to-teal-500",
        light: "bg-emerald-50 border-emerald-100",
        tag: "bg-emerald-100 text-emerald-700",
    },
];

export function EventsSection() {
    return (
        <section id="events" className="min-h-screen snap-start py-20 bg-gradient-to-b from-slate-50 to-white flex items-center">
            <div className="container mx-auto px-6 max-w-7xl">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                    <div className="space-y-4">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="inline-block bg-primary/10 border border-primary/20 text-primary px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest"
                        >
                            Upcoming Events
                        </motion.div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight"
                        >
                            Events &amp; <span className="text-primary italic">Programs</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-slate-500 text-lg max-w-xl"
                        >
                            Stay engaged with our growing calendar of events designed to sharpen your entrepreneurial edge.
                        </motion.p>
                    </div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <Link
                            href="/events"
                            className="group inline-flex items-center gap-2 text-sm font-bold text-primary border border-primary/20 px-6 py-3 rounded-2xl hover:bg-primary hover:text-white transition-all duration-300"
                        >
                            See All Events
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </motion.div>
                </div>

                {/* Events Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {events.map((event, i) => (
                        <motion.div
                            key={event.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.5 }}
                            whileHover={{ y: -4 }}
                            className={`group relative rounded-3xl border p-7 flex flex-col gap-5 cursor-default overflow-hidden transition-all duration-300 hover:shadow-xl ${event.light}`}
                        >
                            {/* Top gradient accent */}
                            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${event.color}`} />

                            <div className="flex items-start justify-between">
                                <span className={`text-xs font-black px-3 py-1.5 rounded-full ${event.tag}`}>
                                    {event.category}
                                </span>
                            </div>

                            <div>
                                <h3 className="text-xl font-black text-slate-900 mb-2 group-hover:text-primary transition-colors">
                                    {event.title}
                                </h3>
                                <p className="text-slate-500 text-sm leading-relaxed">{event.description}</p>
                            </div>

                            <div className="flex flex-wrap gap-5 text-sm text-slate-500 font-semibold mt-auto pt-2 border-t border-slate-100">
                                <div className="flex items-center gap-2">
                                    <CalendarDays className="w-4 h-4 text-primary" />
                                    {event.date}
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-primary" />
                                    {event.time}
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-primary" />
                                    {event.location}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
