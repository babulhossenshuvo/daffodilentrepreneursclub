"use client";

import { useState, useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { entrepreneursData } from "./data";
import { Loader2, Briefcase, Users, Globe, Search, Facebook, Linkedin, Mail, Phone, ExternalLink, X, ChevronRight, User, MapPin, GraduationCap, Building2, ChevronLeft } from "lucide-react";
import Link from "next/link";

export default function EntrepreneursPage() {
    const [businesses, setBusinesses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [selectedBrand, setSelectedBrand] = useState("All");
    const [selectedMember, setSelectedMember] = useState(null);

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    useEffect(() => {
        // Simulate data loading
        const timer = setTimeout(() => {
            setBusinesses(entrepreneursData);
            setLoading(false);
        }, 500);

        return () => clearTimeout(timer);
    }, []);

    // Filter Logic
    const filteredBusinesses = businesses.filter(member => {
        const matchesCategory = selectedCategory === "All" || member.Business?.Category === selectedCategory;
        const matchesBrand = selectedBrand === "All" || member.Business?.Name === selectedBrand;

        let matchesSearch = true;
        if (searchTerm) {
            const lowerTerm = searchTerm.toLowerCase();
            matchesSearch =
                member.Name?.toLowerCase().includes(lowerTerm) ||
                (member.id && member.id.toString().includes(lowerTerm)) ||
                (member["Student ID"] && member["Student ID"].toLowerCase().includes(lowerTerm)) ||
                (member.Mobile && member.Mobile.toLowerCase().includes(lowerTerm)) ||
                member.Position?.toLowerCase().includes(lowerTerm) ||
                member.Business?.Name?.toLowerCase().includes(lowerTerm) ||
                member.Business?.Description?.toLowerCase().includes(lowerTerm) ||
                member.Business?.Category?.toLowerCase().includes(lowerTerm);
        }

        return matchesCategory && matchesBrand && matchesSearch;
    });

    // Pagination Calculations
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredBusinesses.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredBusinesses.length / itemsPerPage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    const categories = ["All", ...new Set(businesses.map(member => member.Business?.Category).filter(Boolean))];
    const brands = ["All", ...new Set(businesses.map(member => member.Business?.Name).filter(Boolean))].sort();

    // Prevent scrolling when modal is open
    useEffect(() => {
        if (selectedMember) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => { document.body.style.overflow = "unset"; };
    }, [selectedMember]);

    // Custom Gold Color Utility
    const goldColor = "#ffc107";

    return (
        <PageLayout>
            <div className="bg-slate-50 min-h-screen pb-20 font-sans">
                {/* Hero Section */}
                <div className="relative pt-32 pb-48 overflow-hidden z-0">
                    {/* Background Image with Overlay */}
                    <div className="absolute inset-0 z-0">
                        <div className="absolute inset-0 bg-[url('/assets/Entrepreneurs-bg.jpg')] bg-cover bg-center"></div>
                        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/85 to-slate-50"></div>

                        {/* Gold Glow Effects */}
                        <div className="absolute top-0 right-0 p-32 bg-[#ffc107]/20 blur-[120px] rounded-full transform translate-x-1/2 -translate-y-1/2"></div>
                        <div className="absolute bottom-0 left-0 p-32 bg-[#ffc107]/10 blur-[120px] rounded-full transform -translate-x-1/2 translate-y-1/2"></div>
                    </div>

                    <div className="container mx-auto px-4 relative z-10 text-center">
                        <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-white drop-shadow-2xl">
                            Elite <span style={{ color: goldColor }}>Entrepreneurs</span>
                        </h1>
                        <p className="text-xl text-slate-200 max-w-2xl mx-auto leading-relaxed font-light drop-shadow-lg">
                            Showcasing the visionary leaders and ventures from the Daffodil Entrepreneurs Club.
                        </p>
                    </div>
                </div>

                {/* Main Content Area */}
                <div className="container mx-auto px-4 -mt-24 relative z-20">

                    {/* Search & Filter Card */}
                    <div className="bg-white rounded-2xl shadow-xl shadow-slate-900/5 p-6 md:p-8 mb-12 border border-slate-100 backdrop-blur-xl bg-white/90">
                        <div className="flex flex-col xl:flex-row gap-5">
                            {/* Search Input */}
                            <div className="flex-1 relative group">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-[#ffc107] transition-colors w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Search by ID, Name, or Company..."
                                    value={searchTerm}
                                    onChange={(e) => {
                                        setSearchTerm(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ffc107]/20 focus:border-[#ffc107] transition-all font-medium text-slate-700"
                                />
                            </div>

                            {/* Filters */}
                            <div className="flex flex-col sm:flex-row gap-4">
                                <select
                                    value={selectedCategory}
                                    onChange={(e) => {
                                        setSelectedCategory(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                    className="px-6 py-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ffc107]/20 focus:border-[#ffc107] transition-all font-medium text-slate-700 cursor-pointer min-w-[200px]"
                                >
                                    <option value="All">All Categories</option>
                                    {categories.filter(c => c !== "All").map(c => (
                                        <option key={c} value={c}>{c}</option>
                                    ))}
                                </select>
                                <select
                                    value={selectedBrand}
                                    onChange={(e) => {
                                        setSelectedBrand(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                    className="px-6 py-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ffc107]/20 focus:border-[#ffc107] transition-all font-medium text-slate-700 cursor-pointer min-w-[200px]"
                                >
                                    <option value="All">All Companies</option>
                                    {brands.filter(b => b !== "All").map(b => (
                                        <option key={b} value={b}>{b}</option>
                                    ))}
                                </select>
                                {/* Items Per Page Selection */}
                                <select
                                    value={itemsPerPage}
                                    onChange={(e) => setItemsPerPage(Number(e.target.value))}
                                    className="px-6 py-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#ffc107]/20 focus:border-[#ffc107] transition-all font-medium text-slate-700 cursor-pointer"
                                >
                                    <option value={10}>10 per page</option>
                                    <option value={20}>20 per page</option>
                                    <option value={50}>50 per page</option>
                                    <option value={100}>100 per page</option>
                                    <option value={500}>500 per page</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Directory Grid */}
                    {loading ? (
                        <div className="flex justify-center py-24">
                            <Loader2 className="w-12 h-12 animate-spin text-[#ffc107]" />
                        </div>
                    ) : (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
                                {currentItems.map((member, index) => {
                                    // Determine the display ID: University ID > Default ID
                                    const displayId = member["Student ID"] || member.id;

                                    return (
                                        <div
                                            key={index}
                                            onClick={() => setSelectedMember(member)}
                                            className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#ffc107]/60 hover:shadow-xl hover:shadow-[#ffc107]/10 transition-all cursor-pointer group flex items-center gap-5 relative overflow-hidden"
                                        >
                                            <div className="absolute top-0 left-0 w-1 h-full bg-[#ffc107] transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>

                                            <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center shrink-0 border border-slate-100 group-hover:border-[#ffc107] transition-colors relative shadow-sm overflow-hidden">
                                                {member.Img ? (
                                                    <img src={member.Img} alt={member.Name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <User className="w-7 h-7 text-slate-400 group-hover:text-[#ffc107] transition-colors" />
                                                )}
                                            </div>

                                            <div className="min-w-0 flex-1">
                                                <h3 className="font-bold text-slate-900 truncate text-lg group-hover:text-[#ffc107] transition-colors mb-0.5">
                                                    {member.Name}
                                                </h3>
                                                <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider truncate mb-1">
                                                    {member.Position}
                                                </p>
                                                <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-slate-100 text-slate-500 font-mono">
                                                    ID: {displayId}
                                                </span>
                                            </div>

                                            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-[#ffc107] group-hover:translate-x-1 transition-all shrink-0" />
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Pagination Controls */}
                            {filteredBusinesses.length > 0 && (
                                <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-4 px-2">
                                    <p className="text-slate-500 text-sm font-medium">
                                        Showing <span className="text-slate-900 font-bold">{indexOfFirstItem + 1}</span> to <span className="text-slate-900 font-bold">{Math.min(indexOfLastItem, filteredBusinesses.length)}</span> of <span className="text-slate-900 font-bold">{filteredBusinesses.length}</span> entries
                                    </p>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => paginate(currentPage - 1)}
                                            disabled={currentPage === 1}
                                            className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                        >
                                            <ChevronLeft className="w-5 h-5" />
                                        </button>

                                        {/* Simplified Page Numbers */}
                                        <div className="flex items-center gap-1">
                                            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                                // Simplified pagination logic: shows first 5 or relevant window.
                                                // For robustness with large pages, we'd need more complex logic.
                                                // Given the prompt, this suffices for functionality.

                                                let pageNum = i + 1;
                                                if (totalPages > 5) {
                                                    if (currentPage > 3) {
                                                        pageNum = currentPage - 2 + i;
                                                    }
                                                }
                                                if (pageNum > totalPages) return null;

                                                return (
                                                    <button
                                                        key={pageNum}
                                                        onClick={() => paginate(pageNum)}
                                                        className={`w-10 h-10 rounded-lg text-sm font-bold transition-all ${currentPage === pageNum
                                                            ? "bg-slate-900 text-[#ffc107] shadow-lg shadow-slate-900/20"
                                                            : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:border-[#ffc107]/50"
                                                            }`}
                                                    >
                                                        {pageNum}
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        <button
                                            onClick={() => paginate(currentPage + 1)}
                                            disabled={currentPage === totalPages}
                                            className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                        >
                                            <ChevronRight className="w-5 h-5" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </>
                    )}

                    {filteredBusinesses.length === 0 && !loading && (
                        <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-slate-200 shadow-sm">
                            <h3 className="text-xl font-bold text-slate-900 mb-2">No Matches Found</h3>
                            <button
                                onClick={() => { setSearchTerm(""); setSelectedCategory("All"); setSelectedBrand("All"); }}
                                className="mt-4 px-8 py-3 bg-slate-900 text-[#ffc107] rounded-xl font-bold hover:bg-slate-800 transition-colors"
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}

                    {/* Enhanced Details Modal */}
                    {selectedMember && (
                        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
                            <div
                                className="absolute inset-0 bg-slate-900/80 backdrop-blur-md transition-opacity"
                                onClick={() => setSelectedMember(null)}
                            />

                            <div className="bg-white rounded-[2rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto relative z-10 shadow-2xl animate-in fade-in zoom-in-95 duration-200 flex flex-col md:flex-row overflow-hidden border border-slate-100">

                                {/* Left Side: Profile & Contact */}
                                <div className="md:w-[40%] bg-slate-50 border-r border-slate-100 p-8 flex flex-col items-center text-center relative">
                                    <button
                                        onClick={() => setSelectedMember(null)}
                                        className="absolute top-4 left-4 md:hidden p-2 bg-white rounded-full shadow-sm"
                                    >
                                        <X className="w-5 h-5 text-slate-500" />
                                    </button>

                                    <div className="w-36 h-36 rounded-full bg-white p-1.5 border-2 border-[#ffc107] shadow-xl shadow-[#ffc107]/20 mb-6 relative">
                                        <div className="w-full h-full rounded-full bg-slate-100 flex items-center justify-center overflow-hidden">
                                            {selectedMember.Img ? (
                                                <img src={selectedMember.Img} alt={selectedMember.Name} className="w-full h-full object-cover" />
                                            ) : (
                                                <User className="w-14 h-14 text-slate-400" />
                                            )}
                                        </div>
                                        <div className="absolute bottom-2 right-2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md border border-slate-100">
                                            <Briefcase className="w-4 h-4 text-[#d4a006]" />
                                        </div>
                                    </div>

                                    <h2 className="text-2xl font-black text-slate-900 mb-1 leading-tight">
                                        {selectedMember.Name}
                                    </h2>
                                    <p className="text-[#d4a006] font-bold text-sm uppercase tracking-wider mb-6">
                                        {selectedMember.Position}
                                    </p>

                                    {/* University Info Block */}
                                    <div className="w-full bg-white rounded-xl border border-slate-200 p-4 mb-6 shadow-sm text-left space-y-3">
                                        <div className="flex items-start gap-3">
                                            <div className="p-1.5 bg-slate-100 rounded-md">
                                                <GraduationCap className="w-4 h-4 text-slate-500" />
                                            </div>
                                            <div>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">ID</p>
                                                <p className="text-sm font-bold text-slate-900 font-mono">
                                                    {selectedMember["Student ID"] || selectedMember.id}
                                                </p>
                                            </div>
                                        </div>

                                        {(selectedMember.Department || selectedMember.University) && <div className="h-px bg-slate-100 w-full" />}

                                        {selectedMember.Department && (
                                            <div className="flex items-start gap-3">
                                                <div className="p-1.5 bg-slate-100 rounded-md">
                                                    <Building2 className="w-4 h-4 text-slate-500" />
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Department</p>
                                                    <p className="text-sm font-semibold text-slate-800 leading-tight">
                                                        {selectedMember.Department}
                                                    </p>
                                                </div>
                                            </div>
                                        )}

                                        {selectedMember.University && (
                                            <div className="flex items-start gap-3">
                                                <div className="p-1.5 bg-slate-100 rounded-md">
                                                    <MapPin className="w-4 h-4 text-slate-500" />
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">University</p>
                                                    <p className="text-sm font-semibold text-slate-800 leading-tight">
                                                        {selectedMember.University}
                                                    </p>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    {/* Contact Actions */}
                                    <div className="w-full space-y-3 mt-auto">
                                        {selectedMember.Mobile && selectedMember.Mobile !== "01XXXXXXXXX" && (
                                            <a href={`tel:${selectedMember.Mobile}`} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-200 hover:border-[#ffc107] hover:shadow-md transition-all group w-full text-left">
                                                <div className="p-2 bg-[#ffc107]/10 rounded-lg text-[#d4a006] group-hover:bg-[#ffc107] group-hover:text-white transition-colors">
                                                    <Phone className="w-4 h-4" />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-[10px] text-slate-400 font-bold uppercase">Phone</p>
                                                    <p className="text-sm font-semibold text-slate-900 truncate">{selectedMember.Mobile}</p>
                                                </div>
                                            </a>
                                        )}
                                        {selectedMember.Business?.Contact && (
                                            <a href={`mailto:${selectedMember.Business.Contact}`} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-slate-200 hover:border-[#ffc107] hover:shadow-md transition-all group w-full text-left">
                                                <div className="p-2 bg-[#ffc107]/10 rounded-lg text-[#d4a006] group-hover:bg-[#ffc107] group-hover:text-white transition-colors">
                                                    <Mail className="w-4 h-4" />
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-[10px] text-slate-400 font-bold uppercase">Email</p>
                                                    <p className="text-sm font-semibold text-slate-900 truncate">{selectedMember.Business.Contact}</p>
                                                </div>
                                            </a>
                                        )}
                                    </div>

                                    <div className="flex gap-3 mt-6 w-full">
                                        {selectedMember.Social?.Facebook && selectedMember.Social.Facebook !== "#" && (
                                            <a href={selectedMember.Social.Facebook} target="_blank" rel="noopener noreferrer" className="flex-1 py-2.5 rounded-lg bg-[#1877F2] text-white flex justify-center items-center shadow-lg shadow-blue-500/30 hover:bg-blue-700 transition-colors">
                                                <Facebook className="w-5 h-5" />
                                            </a>
                                        )}
                                        {selectedMember.Social?.LinkedIn && selectedMember.Social.LinkedIn !== "#" && (
                                            <a href={selectedMember.Social.LinkedIn} target="_blank" rel="noopener noreferrer" className="flex-1 py-2.5 rounded-lg bg-[#0077b5] text-white flex justify-center items-center shadow-lg shadow-blue-700/30 hover:bg-blue-800 transition-colors">
                                                <Linkedin className="w-5 h-5" />
                                            </a>
                                        )}
                                    </div>
                                </div>

                                {/* Right Side: Company Details */}
                                <div className="md:w-[60%] p-8 md:p-10 flex flex-col h-full bg-white relative">
                                    <button
                                        onClick={() => setSelectedMember(null)}
                                        className="absolute top-6 right-6 p-2 bg-slate-50 hover:bg-slate-100 rounded-full transition-colors hidden md:block"
                                    >
                                        <X className="w-6 h-6 text-slate-400 hover:text-red-500" />
                                    </button>

                                    <div className="mb-2">
                                        <span className="inline-block px-3 py-1 rounded-md bg-[#ffc107]/10 text-[#d4a006] text-xs font-bold uppercase tracking-wider mb-4">
                                            {selectedMember.Business?.Category}
                                        </span>
                                        <h3 className="text-3xl md:text-4xl font-black text-slate-900 mb-2 leading-tight">
                                            {selectedMember.Business?.Name}
                                        </h3>
                                        <p className="text-lg font-medium text-slate-500 flex items-center gap-2">
                                            <Briefcase className="w-4 h-4 text-[#ffc107]" />
                                            {selectedMember.Business?.Role}
                                        </p>
                                    </div>

                                    <div className="w-20 h-1.5 bg-[#ffc107] my-8 rounded-full"></div>

                                    <div className="prose prose-slate flex-1 overflow-y-auto pr-2 custom-scrollbar">
                                        <h4 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3">About The Venture</h4>
                                        <p className="text-slate-600 leading-relaxed text-lg">
                                            {selectedMember.Business?.Description || "No description provided."}
                                        </p>

                                        {/* Additional context could go here */}
                                    </div>

                                    <div className="mt-8 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                                        <div className="text-center sm:text-left">
                                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Business Verification</p>
                                            <p className="text-sm font-semibold text-slate-700 flex items-center gap-1.5 justify-center sm:justify-start mt-1">
                                                <span className="w-2 h-2 rounded-full bg-green-500"></span>
                                                Verified Member
                                            </p>
                                        </div>

                                        {selectedMember.Business?.Website ? (
                                            <a
                                                href={selectedMember.Business.Website}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 px-8 py-3.5 bg-slate-900 text-[#ffc107] font-bold rounded-xl hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/20 w-full sm:w-auto justify-center"
                                            >
                                                <Globe className="w-4 h-4" />
                                                Visit Website
                                            </a>
                                        ) : (
                                            <span className="px-6 py-3 bg-slate-50 text-slate-400 font-bold rounded-xl border border-slate-100 text-sm">Website Offline</span>
                                        )}
                                    </div>
                                </div>

                            </div>
                        </div>
                    )}
                </div>
            </div>
        </PageLayout>
    );
}
