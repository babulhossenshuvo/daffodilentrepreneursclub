"use client";

import Link from "next/link";
import Image from "next/image";
import { Facebook, Linkedin, Youtube, MapPin, Phone, Mail, ExternalLink } from "lucide-react";

export function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-10 font-sans relative overflow-hidden">
            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 mb-12">

                    {/* Column 1: Brand (Span 4) */}
                    <div className="lg:col-span-4 space-y-6">
                        <Link href="/" className="inline-block group">
                            <div className="relative w-32 h-20 transition-transform duration-300 group-hover:scale-105">
                                <Image
                                    src="/assets/DSC.png"
                                    alt="DSC Logo"
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>
                        </Link>
                        <p className="text-gray-500 text-[15px] leading-relaxed font-normal max-w-sm">
                            Bridging the gap between academic learning and real-world business execution. We cultivate leadership, foster innovation, and turn student dreams into tangible reality.
                        </p>
                    </div>

                    {/* Column 2: Navigation (Span 2) */}
                    <div className="lg:col-span-2 space-y-6">
                        <h4 className="font-bold text-gray-900 text-[14px] uppercase tracking-widest">
                            Navigation
                        </h4>
                        <ul className="space-y-3">
                            <FooterLink href="/about/at-a-glance" label="About Us" />
                            <FooterLink href="/about/executive-committee" label="Executive Committee" />
                            <FooterLink href="/about/former-presidents" label="Hall of Leadership" />
                            <FooterLink href="/members" label="Our Members" />
                            <FooterLink href="/events" label="Events & Activities" />
                        </ul>
                    </div>

                    {/* Column 3: Resources (Span 2) */}
                    <div className="lg:col-span-2 space-y-6">
                        <h4 className="font-bold text-gray-900 text-[14px] uppercase tracking-widest">
                            Resources
                        </h4>
                        <ul className="space-y-3">
                            <FooterLink href="#" label="Constitution" />
                            <FooterLink href="#" label="Club Bylaws" />
                            <FooterLink href="#" label="FAQs" />
                            <FooterLink href="/gallery" label="Gallery" />
                            <FooterLink href="/blog" label="Blog" />
                        </ul>
                    </div>

                    {/* Column 4: Contact & Social (Span 4) */}
                    <div className="lg:col-span-4 space-y-6 lg:pl-6">
                        <h4 className="font-bold text-gray-900 text-[14px] uppercase tracking-widest">
                            Get in Touch
                        </h4>

                        <ul className="space-y-5">
                            <ContactItem icon={<MapPin size={18} />} title="Location" text="Daffodil Smart City, Ashulia, Dhaka" />
                            <ContactItem icon={<Phone size={18} />} title="Phone" text="+8801767-937890" />
                            <ContactItem
                                icon={<Mail size={18} />}
                                title="Email"
                                content={<a href="mailto:diudec@diu.edu.bd" className="hover:text-yellow-600 transition-colors">diudec@diu.edu.bd</a>}
                            />
                        </ul>

                        <div className="flex gap-4 pt-2">
                            <SocialLink href="https://www.facebook.com/daffodilentrepreneursclub/" icon={<Facebook size={18} />} label="Facebook" />
                            <SocialLink href="https://www.linkedin.com/company/daffodil-entrepreneurs-club/" icon={<Linkedin size={18} />} label="LinkedIn" />
                            <SocialLink href="https://www.youtube.com/@DaffodilEntrepreneursClub" icon={<Youtube size={18} />} label="YouTube" />
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="border-t border-gray-100 mt-10 pt-8 flex flex-col md:flex-row items-center justify-center gap-x-6 gap-y-4 text-center text-[13px] text-gray-500 font-medium tracking-wide">
                    <p className="flex items-center gap-1.5">
                        <span className="text-lg leading-none mt-1">©</span> {currentYear} <span className="font-bold text-gray-900">Daffodil Entrepreneurs Club</span>. All Rights Reserved.
                    </p>

                    <span className="hidden md:inline-block h-4 w-px bg-gray-200"></span>

                    <div className="flex items-center gap-2">
                        <span className="text-gray-400">Developed by</span>
                        <a
                            href="https://babulhossen.vercel.app/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative inline-flex items-center gap-1.5 font-bold text-gray-900 hover:text-primary transition-colors duration-200"
                        >
                            <span className="relative">
                                Babul Hossen
                                <span className="absolute -bottom-0.5 left-0 w-0 h-[2px] rounded-full bg-gradient-to-r from-primary to-orange-400 transition-all duration-300 group-hover:w-full" />
                            </span>
                            <ExternalLink className="w-3 h-3 opacity-40 group-hover:opacity-100 group-hover:text-primary transition-all duration-200" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

// Sub Components

function FooterLink({ href, label }) {
    return (
        <li>
            <Link href={href} className="group flex items-center gap-2 text-[14px] font-medium text-gray-500 hover:text-gray-900 transition-all">
                <span className="w-1 h-1 rounded-full bg-gray-300 group-hover:bg-yellow-500 group-hover:scale-125 transition-all"></span>
                <span className="group-hover:translate-x-1 transition-transform">{label}</span>
            </Link>
        </li>
    );
}

function ContactItem({ icon, text, title, content }) {
    return (
        <li className="flex items-start gap-3">
            <div className="flex-shrink-0 text-yellow-600 mt-0.5 p-1.5 bg-yellow-50 rounded-md">
                {icon}
            </div>
            <div>
                <span className="block text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">{title}</span>
                <span className="block text-[14px] font-medium text-gray-600 leading-normal">{content || text}</span>
            </div>
        </li>
    );
}

function SocialLink({ href, icon, label }) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="w-9 h-9 flex items-center justify-center rounded-lg bg-gray-50 text-gray-400 hover:bg-yellow-500 hover:text-white transition-all duration-300 shadow-sm border border-transparent hover:border-yellow-200"
        >
            {icon}
        </a>
    );
}
