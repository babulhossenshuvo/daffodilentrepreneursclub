"use client";

import { useState, useEffect } from "react";
import { Search, Filter, MoreHorizontal, CheckCircle, XCircle, Mail, Shield, Loader2 } from "lucide-react";
export default function MemberManagement() {
    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [filterDept, setFilterDept] = useState("All Departments");

    useEffect(() => {
        // Mock data since Firebase is removed
        const timer = setTimeout(() => {
            const mockMembers = [
                { id: "1", fullName: "John Doe", email: "john@diu.edu.bd", department: "CSE", studentId: "123-45-678", role: "admin", status: "active", createdAt: new Date().toISOString() },
                { id: "2", fullName: "Jane Smith", email: "jane@diu.edu.bd", department: "BBA", studentId: "987-65-432", role: "member", status: "active", createdAt: new Date().toISOString() },
            ];
            setMembers(mockMembers);
            setLoading(false);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    // Filter Logic
    const filteredMembers = members.filter(member => {
        const matchesSearch =
            member.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            member.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            member.studentId?.includes(searchTerm);

        const matchesDept = filterDept === "All Departments" || member.department === filterDept;

        return matchesSearch && matchesDept;
    });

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
                    <h1 className="text-2xl font-bold">Member Management</h1>
                    <p className="text-muted-foreground">View, approve, and manage club members.</p>
                </div>
                <div className="flex gap-2">
                    <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-medium hover:bg-primary-dark transition-colors">
                        Export CSV
                    </button>
                </div>
            </div>

            {/* Filters & Search */}
            <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-border/50 flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search by name, email, or ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 rounded-lg border border-input bg-secondary/5 focus:ring-2 focus:ring-primary/20 outline-none text-sm"
                    />
                </div>
                <div className="flex gap-2">
                    <select
                        value={filterDept}
                        onChange={(e) => setFilterDept(e.target.value)}
                        className="px-3 py-2 rounded-lg border border-input bg-background text-sm outline-none focus:ring-2 focus:ring-primary/20"
                    >
                        <option>All Departments</option>
                        <option>CSE</option>
                        <option>BBA</option>
                        <option>EEE</option>
                        <option>SWE</option>
                    </select>
                </div>
            </div>

            {/* Members Table */}
            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-border/50 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="bg-secondary/5 text-muted-foreground font-medium border-b border-border/50">
                            <tr>
                                <th className="px-6 py-4">Member</th>
                                <th className="px-6 py-4">Department</th>
                                <th className="px-6 py-4">Role</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/50">
                            {filteredMembers.length > 0 ? filteredMembers.map((member) => (
                                <tr key={member.id} className="hover:bg-secondary/5 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs uppercase">
                                                {member.fullName?.charAt(0) || "U"}
                                            </div>
                                            <div>
                                                <div className="font-medium text-foreground">{member.fullName || "Unknown"}</div>
                                                <div className="text-xs text-muted-foreground">{member.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="text-foreground">{member.department || "N/A"}</div>
                                        <div className="text-xs text-muted-foreground">ID: {member.studentId}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium border capitalize ${member.role === 'board' || member.role === 'admin'
                                            ? 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:border-purple-800'
                                            : 'bg-zinc-50 text-zinc-700 border-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700'
                                            }`}>
                                            {(member.role === 'board' || member.role === 'admin') && <Shield className="w-3 h-3" />}
                                            {member.role || 'Member'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium capitalize ${member.status === 'active'
                                            ? 'bg-green-50 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                            : 'bg-yellow-50 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                                            }`}>
                                            <span className={`w-1.5 h-1.5 rounded-full ${member.status === 'active' ? 'bg-green-500' : 'bg-yellow-500'
                                                }`}></span>
                                            {member.status || 'Pending'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            <button className="p-2 text-muted-foreground hover:text-primary hover:bg-primary/10 rounded-lg transition-colors" title="Email Member">
                                                <Mail className="w-4 h-4" />
                                            </button>
                                            <button className="p-2 text-muted-foreground hover:text-foreground hover:bg-secondary/10 rounded-lg transition-colors">
                                                <MoreHorizontal className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={5} className="px-6 py-8 text-center text-muted-foreground">
                                        No members found matching your search.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
