"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { registerCustomer, getProfileTypes, ProfileTypeData, loginCustomer, getMe } from "@/lib/api";

export type ProfileType = string; // More flexible for dynamic keys from API

export interface User {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    profileType: ProfileType;
    subscription?: {
        expiresAt: string;
        active: boolean;
    };
    permission?: {
        canPurchase: boolean;
        canTrackOrders: boolean;
        receiveNotifications: boolean;
    };
    role?: string;
}

export interface RegisterResult {
    success: boolean;
    error?: string;
}

interface AuthContextType {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    profileTypes: ProfileTypeData[];
    login: (email: string, password: string) => Promise<boolean>;
    register: (data: any) => Promise<RegisterResult>;
    logout: () => void;
    updateProfileType: (newType: ProfileType) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [profileTypes, setProfileTypes] = useState<ProfileTypeData[]>([]);

    // Load user and profile types
    useEffect(() => {
        const token = localStorage.getItem("grandmax_token");
        const storedUser = localStorage.getItem("grandmax_user");

        if (token && storedUser) {
            setUser(JSON.parse(storedUser));
            // Verify token/Fetch latest user data
            getMe(token).then(response => {
                if (response.success) {
                    const freshUser: User = {
                        id: response.data.id.toString(),
                        firstName: response.data.firstName,
                        lastName: response.data.lastName,
                        email: response.data.email,
                        phone: response.data.phone,
                        profileType: response.data.profile.key,
                        subscription: response.data.subscription,
                        permission: response.data.permission,
                        role: response.data.role
                    };
                    setUser(freshUser);
                    localStorage.setItem("grandmax_user", JSON.stringify(freshUser));
                } else {
                    // Only logout if it's explicitly an auth error (401 Unauthorized or 403 Forbidden)
                    // status 0 usually means a network error/timeout during refresh
                    if (response.status === 401 || response.status === 403) {
                        logout();
                    }
                }
                setIsLoading(false);
            }).catch(() => {
                setIsLoading(false);
            });
        } else {
            setIsLoading(false);
        }

        const fetchProfiles = async () => {
            const response = await getProfileTypes();
            if (response.success) {
                setProfileTypes(response.data);
            }
        };
        fetchProfiles();
    }, []);

    const login = async (email: string, password: string): Promise<boolean> => {
        const response = await loginCustomer(email, password);

        if ("token" in response) {
            // Save token
            localStorage.setItem("grandmax_token", response.token);

            // Fetch user info
            const meResponse = await getMe(response.token);
            if (meResponse.success) {
                const userData: User = {
                    id: meResponse.data.id.toString(),
                    firstName: meResponse.data.firstName,
                    lastName: meResponse.data.lastName,
                    email: meResponse.data.email,
                    phone: meResponse.data.phone,
                    profileType: meResponse.data.profile.key,
                    subscription: meResponse.data.subscription,
                    permission: meResponse.data.permission,
                    role: meResponse.data.role
                };
                setUser(userData);
                localStorage.setItem("grandmax_user", JSON.stringify(userData));
                return true;
            }
        }
        return false;
    };

    const register = async (data: any): Promise<RegisterResult> => {
        try {
            const response = await registerCustomer({
                email: data.email,
                password: data.password,
                firstName: data.firstName,
                lastName: data.lastName,
                phone: data.phone,
                profileType: data.profileType
            });

            if (response.success && typeof response.data === 'object') {
                // Auto-login after successful registration to get token
                await login(data.email, data.password);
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
        localStorage.removeItem("grandmax_token");
        localStorage.removeItem("grandmax_cart");
        localStorage.removeItem("grandmax_orders");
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
        <AuthContext.Provider value={{
            user,
            isAuthenticated: !!user,
            isLoading,
            profileTypes,
            login,
            register,
            logout,
            updateProfileType
        }}>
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
