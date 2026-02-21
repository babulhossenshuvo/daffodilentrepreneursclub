import { PageLayout } from "@/components/layout/PageLayout";
import { committeeData } from "../../../about/executive-committee/data";
import { User, Users, Mail, Phone, Droplet, Briefcase, Globe, Facebook, Linkedin, Twitter, Share2 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

// Required for static site generation (output: export)
export async function generateStaticParams() {
    return committeeData.map((member) => ({
        id: member.id || member["Student ID"],
    }));
}

export default function MemberProfile({ params }) {
    const { id } = params;

    // Find member by ID or Student ID
    const member = committeeData.find(m => (m.id || m["Student ID"]) === decodeURIComponent(id));

    if (!member) {
        return (
            <PageLayout>
                <div className="min-h-screen flex items-center justify-center">
                    <div className="text-center">
                        <Users className="w-16 h-16 mx-auto text-slate-300 mb-4" />
                        <h1 className="text-2xl font-bold text-slate-800">Member Not Found</h1>
                        <Link href="/about/executive-committee" className="text-primary hover:underline mt-2 inline-block">
                            Back to Committee
                        </Link>
                    </div>
                </div>
            </PageLayout>
        );
    }

    const business = member.Business;

    return (
        <PageLayout>
            <div className="bg-slate-50 min-h-screen pb-20">
                {/* Profile Header / Banner */}
                <div className="h-64 bg-slate-900 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-500/20" />
                    <div className="container mx-auto px-4 h-full flex items-end pb-8 relative z-10">
                        {/* Optional decorative elements */}
                        <div className="absolute right-0 top-0 p-12 opacity-5">
                            <User className="w-64 h-64 text-white" />
                        </div>
                    </div>
                </div>

                <div className="container mx-auto px-4 -mt-20 relative z-20">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left Column: Basic Info Card */}
                        <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 h-fit lg:sticky lg:top-24">
                            <div className="flex flex-col items-center text-center">
                                <div className="w-40 h-40 rounded-full bg-slate-100 border-4 border-white shadow-lg overflow-hidden mb-6 relative">
                                    {/* Placeholder for Profile Photo */}
                                    <div className="w-full h-full flex items-center justify-center bg-slate-200">
                                        <User className="w-16 h-16 text-slate-400" />
                                    </div>
                                </div>

                                <h1 className="text-3xl font-bold text-slate-900 mb-2">{member.Name}</h1>
                                <span className="inline-block bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wide mb-6">
                                    {member.Position}
                                </span>

                                <div className="w-full space-y-4 text-left">
                                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-slate-100 transition-colors">
                                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-slate-400">
                                            <Mail className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Email</p>
                                            <p className="text-sm font-medium text-slate-900 truncate" title={member.Email}>{member.Email || "N/A"}</p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-slate-100 transition-colors">
                                        <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-slate-400">
                                            <Phone className="w-5 h-5" />
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Phone</p>
                                            <p className="text-sm font-medium text-slate-900">{member["Phone Number"] || "N/A"}</p>
                                        </div>
                                    </div>

                                    {member["Blood Group"] && (
                                        <div className="flex items-center gap-4 p-4 rounded-2xl bg-red-50 border border-red-100 hover:bg-red-100 transition-colors group">
                                            <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm text-red-500">
                                                <Droplet className="w-5 h-5 fill-current" />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-bold text-red-400 uppercase tracking-wide">Blood Group</p>
                                                <p className="text-lg font-bold text-red-600">{member["Blood Group"]}</p>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Social Links */}
                                {member.Social && (
                                    <div className="flex gap-3 mt-8">
                                        {member.Social.Facebook && (
                                            <a href={member.Social.Facebook} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-[#1877F2]/10 text-[#1877F2] hover:bg-[#1877F2] hover:text-white transition-all">
                                                <Facebook className="w-5 h-5" />
                                            </a>
                                        )}
                                        {member.Social.LinkedIn && (
                                            <a href={member.Social.LinkedIn} target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-[#0A66C2]/10 text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white transition-all">
                                                <Linkedin className="w-5 h-5" />
                                            </a>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Right Column: Details & Business */}
                        <div className="lg:col-span-2 space-y-8 pt-6">

                            {/* Bio / Description Placeholder - We can add a 'Bio' field to data later */}
                            {/*  
                            <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
                                <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                                    <User className="w-5 h-5 text-primary" />
                                    About Member
                                </h2>
                                <p className="text-slate-600 leading-relaxed">
                                    Passionate member of the Daffodil Entrepreneurs' Club committed to fostering innovation and leadership.
                                    Always ready to collaborate on exciting projects.
                                </p>
                            </div>
                            */}

                            {/* Business Info Card */}
                            {business ? (
                                <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 group">
                                    <div className="bg-slate-900 p-8 text-white relative overflow-hidden">
                                        <div className="absolute top-0 right-0 p-8 opacity-10">
                                            <Briefcase className="w-32 h-32" />
                                        </div>
                                        <div className="relative z-10">
                                            <div className="inline-block bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold mb-4 border border-white/10">
                                                {business.Category || "Startup"}
                                            </div>
                                            <h2 className="text-3xl font-bold mb-2">{business.Name}</h2>
                                            <p className="text-slate-300 font-medium text-lg">{business.Role}</p>
                                        </div>
                                    </div>

                                    <div className="p-8">
                                        <h3 className="text-lg font-bold text-slate-900 mb-4">About the Venture</h3>
                                        <p className="text-slate-600 mb-8 leading-relaxed">
                                            {business.Description}
                                        </p>

                                        <div className="flex flex-wrap gap-4">
                                            {business.Website && (
                                                <a
                                                    href={business.Website}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary-dark transition-all shadow-lg shadow-primary/20"
                                                >
                                                    <Globe className="w-4 h-4" />
                                                    Visit Website
                                                </a>
                                            )}
                                            {business.Contact && (
                                                <a
                                                    href={`mailto:${business.Contact}`}
                                                    className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-slate-200 transition-all"
                                                >
                                                    <Mail className="w-4 h-4" />
                                                    Contact Business
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="bg-white rounded-3xl p-12 shadow-sm border border-slate-100 text-center">
                                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                                        <Briefcase className="w-8 h-8 text-slate-300" />
                                    </div>
                                    <h3 className="text-lg font-medium text-slate-900 mb-1">No Business Listed</h3>
                                    <p className="text-slate-500 text-sm">This member hasn&apos;t listed a startup venture yet.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </PageLayout>
    );
}
