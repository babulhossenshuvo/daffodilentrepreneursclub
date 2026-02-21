"use client";

import { useState, useEffect } from "react";
import { Search, CheckCircle, XCircle, FileText, ExternalLink, Loader2 } from "lucide-react";
export default function BusinessApprovals() {
    const [businesses, setBusinesses] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Mock data since Firebase is removed
        const timer = setTimeout(() => {
            const mockBusinesses = [
                { id: "1", name: "TechStart", founderName: "Alice", category: "Tech", description: "AI startup", status: "pending" },
                { id: "2", name: "GreenAgro", founderName: "Bob", category: "Agro", description: "Sustainable farming", status: "pending" },
            ];
            setBusinesses(mockBusinesses);
            setLoading(false);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    const handleStatusUpdate = async (bizId, newStatus) => {
        // Mock update
        setBusinesses(prev => prev.filter(b => b.id !== bizId));
        alert(`Business ${newStatus}! (Mock action)`);
    };

    if (loading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold">Business Approvals</h1>
                    <p className="text-muted-foreground">Review and verify student startup submissions.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6">
                {businesses.map((biz) => (
                    <div key={biz.id} className="bg-white dark:bg-zinc-900 rounded-xl border border-border/50 p-6 flex flex-col md:flex-row gap-6 items-start md:items-center shadow-sm">
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                                <h3 className="text-lg font-bold">{biz.name}</h3>
                                <span className="px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700 text-xs font-medium border border-yellow-200 capitalize">
                                    {biz.status}
                                </span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-1">Founder: <span className="font-medium text-foreground">{biz.founderName || "Unknown"}</span> • Category: {biz.category}</p>
                            <p className="text-xs text-muted-foreground line-clamp-2 mt-2">{biz.description}</p>
                        </div>

                        <div className="flex flex-wrap gap-3 w-full md:w-auto">
                            <button className="flex items-center gap-2 px-4 py-2 rounded-lg border border-input hover:bg-secondary/5 text-sm font-medium transition-colors">
                                <FileText className="w-4 h-4" />
                                View Application
                            </button>
                            <button
                                onClick={() => handleStatusUpdate(biz.id, "active")}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 text-sm font-medium transition-colors shadow-sm"
                            >
                                <CheckCircle className="w-4 h-4" />
                                Approve
                            </button>
                            <button
                                onClick={() => handleStatusUpdate(biz.id, "rejected")}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 text-sm font-medium transition-colors"
                            >
                                <XCircle className="w-4 h-4" />
                                Reject
                            </button>
                        </div>
                    </div>
                ))}

                {businesses.length === 0 && (
                    <div className="text-center py-12 text-muted-foreground bg-secondary/5 rounded-xl border border-dashed border-border/50">
                        <CheckCircle className="w-12 h-12 mx-auto mb-4 opacity-20" />
                        <p>No pending approvals. You&apos;re all caught up!</p>
                    </div>
                )}
            </div>
        </div>
    );
}
