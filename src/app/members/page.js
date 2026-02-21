"use client";

import { useState, useEffect } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
// Firebase removed
import { Search, Loader2, ChevronLeft, ChevronRight } from "lucide-react";

export default function MembersPage() {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    // Pagination State
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    useEffect(() => {
        // Mock data
        const timer = setTimeout(() => {
            const data = [
                { id: "1", fullName: "John Doe", department: "CSE", studentId: "123-45-678", role: "admin", status: "active" },
                { id: "2", fullName: "Jane Smith", department: "BBA", studentId: "987-65-432", role: "member", status: "active" },
                { id: "3", fullName: "David Lee", department: "EEE", studentId: "555-12-345", role: "board", status: "active" },
                { id: "4", fullName: "Sarah Connor", department: "SWE", studentId: "777-88-999", role: "member", status: "active" }
            ];
            setMembers(data);
            setLoading(false);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    // Reset page on search

    const filteredMembers = members.filter(member =>
        member.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.department?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        member.studentId?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Pagination Calculations
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = filteredMembers.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredMembers.length / itemsPerPage);

    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    return (
        <PageLayout>
            <div className="container mx-auto px-4 py-12 min-h-screen">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-slate-900 mb-4">Our Members</h1>
                    <p className="text-slate-500">The brilliant minds powering the club.</p>
                </div>

                {/* Controls Bar */}
                <div className="max-w-4xl mx-auto mb-12 flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
                    {/* Search */}
                    <div className="relative flex-1 w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 custom-search-icon" />
                        <input
                            type="text"
                            placeholder="Search by name, department, ID..."
                            className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium custom-search-input"
                            value={searchTerm}
                            onChange={(e) => {
                                setSearchTerm(e.target.value);
                                setCurrentPage(1);
                            }}
                        />
                    </div>

                    {/* Items Per Page */}
                    <select
                        value={itemsPerPage}
                        onChange={(e) => setItemsPerPage(Number(e.target.value))}
                        className="w-full md:w-auto px-6 py-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-medium text-slate-700 cursor-pointer"
                    >
                        <option value={10}>10 per page</option>
                        <option value={20}>20 per page</option>
                        <option value={50}>50 per page</option>
                        <option value={100}>100 per page</option>
                        <option value={500}>500 per page</option>
                    </select>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="w-10 h-10 animate-spin text-primary" />
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                            {currentItems.map(member => (
                                <div key={member.id} className="bg-white hover:bg-slate-50 p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex items-center gap-5 group">
                                    <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xl uppercase group-hover:bg-primary group-hover:text-white transition-colors shrink-0">
                                        {member.fullName?.charAt(0)}
                                    </div>
                                    <div className="min-w-0">
                                        <h3 className="font-bold text-lg text-slate-900 truncate">{member.fullName}</h3>
                                        <p className="text-sm text-primary font-medium mb-0.5">{member.role === 'member' ? 'General Member' : member.role}</p>
                                        <div className="flex flex-wrap gap-x-2 text-xs text-slate-400 font-medium">
                                            <span className="truncate">{member.department}</span>
                                            <span>•</span>
                                            <span className="font-mono">{member.studentId}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination Controls */}
                        {filteredMembers.length > 0 && (
                            <div className="flex flex-col md:flex-row items-center justify-between gap-4 py-4 border-t border-slate-100">
                                <p className="text-slate-500 text-sm font-medium">
                                    Showing <span className="text-slate-900 font-bold">{indexOfFirstItem + 1}</span> to <span className="text-slate-900 font-bold">{Math.min(indexOfLastItem, filteredMembers.length)}</span> of <span className="text-slate-900 font-bold">{filteredMembers.length}</span> entries
                                </p>

                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => paginate(currentPage - 1)}
                                        disabled={currentPage === 1}
                                        className="p-2 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                    </button>

                                    <div className="flex items-center gap-1">
                                        {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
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
                                                        ? "bg-slate-900 text-white shadow-lg shadow-slate-900/20"
                                                        : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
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

                        {filteredMembers.length === 0 && (
                            <div className="col-span-full text-center py-20 text-slate-400 bg-slate-50/50 rounded-3xl border border-dashed border-slate-200">
                                No members found matching your search.
                            </div>
                        )}
                    </>
                )}
            </div>
        </PageLayout>
    );
}
