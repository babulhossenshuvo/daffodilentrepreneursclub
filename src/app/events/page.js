"use client";

import { useState, useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
// Firebase removed
import { Loader2, Calendar, MapPin, Clock, ArrowDown, History } from "lucide-react";
import { Button } from "@/components/common/Button";
import { motion, AnimatePresence } from "framer-motion";

export default function EventsPage() {
    const [upcomingEvents, setUpcomingEvents] = useState([]);
    const [pastEvents, setPastEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("upcoming");

    useEffect(() => {
        // Mock data
        const timer = setTimeout(() => {
            const upcoming = [
                { id: "1", title: "Startup Weekend 2025", date: "2025-05-15", description: "Launch your startup in 54 hours.", type: "Workshop", status: "Open", time: "10:00 AM", location: "DIU Auditorium" },
                { id: "2", title: "Tech Talk: AI Future", date: "2025-06-20", description: "Discussing the future of AI in business.", type: "Seminar", status: "Open", time: "3:00 PM", location: "Seminar Hall" }
            ];
            const past = [
                { id: "3", title: "Winter Hackathon 2024", date: "2024-12-10", description: "Annual coding competition.", type: "Competition", status: "Closed", time: "9:00 AM", location: "Lab Complex" }
            ];

            setUpcomingEvents(upcoming);
            setPastEvents(past);
            setLoading(false);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    const displayEvents = activeTab === "upcoming" ? upcomingEvents : pastEvents;

    return (
        <PageLayout>
            {/* Full Screen Video Hero Section */}
            <div className="relative w-full h-screen overflow-hidden">
                {/* Video Background */}
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    {/* Local Video Asset */}
                    <source src="/assets/viewa.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>

                {/* Dark Overlay with Blur */}
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

                {/* Animated Light/Glow Effect Overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/40 via-transparent to-blue-900/40 opacity-60 mix-blend-overlay" />

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                    >
                        <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-white drop-shadow-[0_0_15px_rgba(255,255,255,0.5)] mb-6 tracking-tight">
                            Club Events
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto font-light leading-relaxed">
                            Join our workshops, seminars, and networking sessions to shape your entrepreneurial journey.
                        </p>
                    </motion.div>

                    {/* Scroll Indicator */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 1 }}
                        className="absolute bottom-12 animate-bounce"
                    >
                        <ArrowDown className="text-white/70 w-8 h-8" />
                    </motion.div>
                </div>
            </div>

            {/* Event List Section */}
            <div className="container mx-auto px-4 py-20 bg-slate-50 min-h-[50vh]">

                {/* Tabs */}
                <div className="flex justify-center mb-16">
                    <div className="flex gap-4 p-2 bg-white rounded-full shadow-md border border-slate-100">
                        <button
                            onClick={() => setActiveTab("upcoming")}
                            className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === "upcoming"
                                ? "bg-primary text-white shadow-lg shadow-orange-500/20"
                                : "text-slate-500 hover:text-slate-800"
                                }`}
                        >
                            <Calendar className="w-4 h-4" />
                            Upcoming Events
                        </button>
                        <button
                            onClick={() => setActiveTab("past")}
                            className={`px-8 py-3 rounded-full text-sm font-bold transition-all duration-300 flex items-center gap-2 ${activeTab === "past"
                                ? "bg-slate-800 text-white shadow-lg shadow-slate-900/20"
                                : "text-slate-500 hover:text-slate-800"
                                }`}
                        >
                            <History className="w-4 h-4" />
                            Past Events
                        </button>
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="w-10 h-10 animate-spin text-primary" />
                    </div>
                ) : (
                    <div className="space-y-6 max-w-5xl mx-auto">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeTab}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.3 }}
                                className="space-y-6"
                            >
                                {displayEvents.length > 0 ? (
                                    displayEvents.map(event => (
                                        <motion.div
                                            key={event.id}
                                            className={`bg-white rounded-2xl border p-6 md:p-8 hover:shadow-xl transition-all shadow-sm flex flex-col md:flex-row gap-8 group
                                                ${activeTab === "upcoming"
                                                    ? "border-slate-200 hover:border-blue-200"
                                                    : "border-slate-200 opacity-90 hover:opacity-100 grayscale-[20%] hover:grayscale-0"
                                                }`}
                                        >
                                            <div className={`flex-shrink-0 flex flex-col items-center justify-center w-full md:w-32 rounded-xl py-6 md:py-0 border transition-colors
                                                ${activeTab === "upcoming"
                                                    ? "bg-slate-50 border-slate-100 group-hover:bg-blue-50/50"
                                                    : "bg-slate-100 border-slate-200 text-slate-400"
                                                }`}>
                                                <span className={`text-sm font-bold uppercase tracking-widest mb-1 ${activeTab === "upcoming" ? "text-primary" : "text-slate-500"}`}>
                                                    {new Date(event.date).toLocaleString('default', { month: 'short' })}
                                                </span>
                                                <span className={`text-4xl font-black ${activeTab === "upcoming" ? "text-slate-800" : "text-slate-600"}`}>
                                                    {new Date(event.date).getDate()}
                                                </span>
                                                <span className="text-sm text-slate-500 font-medium mt-1">{new Date(event.date).getFullYear()}</span>
                                            </div>

                                            <div className="flex-1">
                                                <div className="flex flex-wrap gap-2 mb-3">
                                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border uppercase tracking-wide
                                                        ${activeTab === "upcoming"
                                                            ? "bg-blue-50 text-blue-700 border-blue-100"
                                                            : "bg-slate-100 text-slate-600 border-slate-200"}`}>
                                                        {event.type}
                                                    </span>
                                                    {activeTab === "upcoming" && event.status === 'Open' && (
                                                        <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-semibold border border-emerald-100 uppercase tracking-wide">
                                                            Registration Open
                                                        </span>
                                                    )}
                                                    {activeTab === "past" && (
                                                        <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-xs font-semibold border border-slate-200 uppercase tracking-wide">
                                                            Completed
                                                        </span>
                                                    )}
                                                </div>
                                                <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-primary transition-colors">{event.title}</h3>
                                                <p className="text-slate-600 mb-5 leading-relaxed">{event.description}</p>

                                                <div className="flex flex-wrap items-center gap-6 text-sm text-slate-500 font-medium">
                                                    <span className="flex items-center gap-2">
                                                        <Clock className={`w-4 h-4 ${activeTab === "upcoming" ? "text-primary" : "text-slate-400"}`} />
                                                        {event.time}
                                                    </span>
                                                    <span className="flex items-center gap-2">
                                                        <MapPin className={`w-4 h-4 ${activeTab === "upcoming" ? "text-primary" : "text-slate-400"}`} />
                                                        {event.location}
                                                    </span>
                                                </div>
                                            </div>

                                            {activeTab === "upcoming" && (
                                                <div className="flex items-center">
                                                    <Button className="w-full md:w-auto bg-slate-900 text-white hover:bg-primary px-8 py-6 text-lg rounded-xl shadow-lg shadow-slate-200 transition-all transform group-hover:translate-x-1">
                                                        Register Now
                                                    </Button>
                                                </div>
                                            )}
                                        </motion.div>
                                    ))
                                ) : (
                                    <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-slate-300">
                                        <Calendar className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                                        <p className="text-slate-500 text-lg">
                                            {activeTab === "upcoming"
                                                ? "No upcoming events scheduled at the moment."
                                                : "No past events found in the archives."}
                                        </p>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>
                    </div>
                )}
            </div>
        </PageLayout>
    );
}
