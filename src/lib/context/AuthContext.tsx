"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { registerCustomer } from "@/lib/api";

export type ProfileType = "SSID" | "BIP" | "BINOM";

export interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    profileType: ProfileType;
}

export interface RegisterResult {
    success: boolean;
    error?: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<boolean>;
    register: (data: any) => Promise<RegisterResult>;
    logout: () => void;
    updateProfileType: (newType: ProfileType) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);

    // Persist user mock
    useEffect(() => {
        const stored = localStorage.getItem("grandmax_user");
        if (stored) {
            setUser(JSON.parse(stored));
        }
    }, []);

    const login = async (email: string, password: string): Promise<boolean> => {
        // Mock Login
        if (email && password) {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            const mockUser: User = {
                id: "user_123",
                firstName: "John",
                lastName: "Doe",
                email,
                phone: "+242 06 123 4567",
                profileType: "SSID"
            };
            setUser(mockUser);
            localStorage.setItem("grandmax_user", JSON.stringify(mockUser));
            return true;
        }
        return false;
    };

    const register = async (data: any): Promise<RegisterResult> => {
        try {
            const response = await registerCustomer({
                email: data.email,
                password: data.password,
                first_name: data.firstName,
                last_name: data.lastName,
                phone: data.phone,
                profile_type: data.profileType
            });

            if (response.success && typeof response.data === 'object') {
                const newUser: User = {
                    id: response.data.id?.toString() || Math.random().toString(36).substr(2, 9),
                    firstName: data.firstName,
                    lastName: data.lastName,
                    email: data.email,
                    phone: data.phone,
                    profileType: data.profileType
                };

                setUser(newUser);
                localStorage.setItem("grandmax_user", JSON.stringify(newUser));
                return { success: true };
            } else {
                // L'API a retourné une erreur
                const errorMessage = typeof response.data === 'string'
                    ? response.data
                    : "Une erreur s'est produite lors de l'inscription.";
                return { success: false, error: errorMessage };
            }
        } catch (error) {
            console.error("Registration error:", error);
            return {
                success: false,
                error: "Une erreur s'est produite lors de l'inscription. Veuillez réessayer."
            };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("grandmax_user");
    };

    const updateProfileType = async (newType: ProfileType): Promise<boolean> => {
        if (!user) return false;

        // Mock API update
        await new Promise(resolve => setTimeout(resolve, 800));

        const updatedUser = { ...user, profileType: newType };
        setUser(updatedUser);
        localStorage.setItem("grandmax_user", JSON.stringify(updatedUser));
        return true;
    };

    return (
        <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, updateProfileType }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
