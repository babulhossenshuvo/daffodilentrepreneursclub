"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
    // Mock user for development
    // Set to null to test logged-out state, or an object to test logged-in state
    const [user, setUser] = useState({
        uid: "mock-user-123",
        email: "admin@diu.edu.bd",
        displayName: "Mock Admin",
        // Simulating ID token result for admin check
        getIdTokenResult: async () => ({
            claims: { admin: true }
        })
    });

    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        // Simulate loading delay
        const timer = setTimeout(() => {
            setLoading(false);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    const logout = async () => {
        setUser(null);
        router.push("/auth/login");
    };

    return (
        <AuthContext.Provider value={{ user, loading, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
