import { CreateOrderPayload, CreateOrderResponse } from "@/types/order";
import { GetCategoryResponse, GetProductsResponse } from "@/types/product";

const API_BASE_URL = "https://api.grandmaxinfinity.com/wp-json/gmi/v1/marketplace";

export async function getCategories(): Promise<GetCategoryResponse> {
    try {
        const response = await fetch(`${API_BASE_URL}/products/categories?with_subcategories=true`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch categories: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error fetching categories:", error);
        return { success: false, data: [] };
    }
}

export async function getFeaturedProducts(page: number = 1, perPage: number = 20): Promise<GetProductsResponse> {
    try {
        const response = await fetch(`${API_BASE_URL}/products/featured?page=${page}&per_page=${perPage}`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch featured products: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error fetching featured products:", error);
        return { success: false, data: { products: [], meta: { page: 1, perPage: perPage, total: 0, totalPage: 0 } } };
    }
}

export async function getOnSaleProducts(page: number = 1, perPage: number = 20): Promise<GetProductsResponse> {
    try {
        const response = await fetch(`${API_BASE_URL}/products/on-sale?page=${page}&per_page=${perPage}`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch on-sale products: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error fetching on-sale products:", error);
        return { success: false, data: { products: [], meta: { page: 1, perPage: perPage, total: 0, totalPage: 0 } } };
    }
}

export async function getNewProducts(page: number = 1, perPage: number = 20): Promise<GetProductsResponse> {
    try {
        const response = await fetch(`${API_BASE_URL}/products/new?page=${page}&per_page=${perPage}`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch new products: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error fetching new products:", error);
        return { success: false, data: { products: [], meta: { page: 1, perPage: perPage, total: 0, totalPage: 0 } } };
    }
}

export async function getBestSellerProducts(page: number = 1, perPage: number = 20): Promise<GetProductsResponse> {
    try {
        const response = await fetch(`${API_BASE_URL}/products/best-sellers?page=${page}&per_page=${perPage}`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch best-seller products: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error fetching best-seller products:", error);
        return { success: false, data: { products: [], meta: { page: 1, perPage: perPage, total: 0, totalPage: 0 } } };
    }
}

// Customer Registration
export interface RegisterCustomerData {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone: string;
    profileType?: string;
}

export interface RegisterCustomerResponse {
    success: boolean;
    data: {
        id?: number;
        email?: string;
        firstName?: string;
        lastName?: string;
    } | string; // string when error message
}

export interface ProfileTypeData {
    key: string;
    label: string;
    price: number;
    durationDays: number | null;
    available: boolean;
}

export interface ProfileTypesResponse {
    success: boolean;
    data: ProfileTypeData[];
}

// Auth & Profile
export interface TokenResponse {
    token: string;
    user_email: string;
    user_nicename: string;
    user_display_name: string;
}

export interface Profile {
    key: string;
    label: string;
    price: number;
}

export interface Subscription {
    expiresAt: string;
    active: boolean;
}

export interface Permission {
    canPurchase: boolean;
    canTrackOrders: boolean;
    receiveNotifications: boolean;
}

export interface MeResponse {
    success: boolean;
    data: {
        id: number;
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        role: string;
        profile: Profile;
        subscription: Subscription;
        permission: Permission;
    };
}

export interface DeliveryQuotePayload {
    customerLat: string | number;
    customerLng: string | number;
    items: {
        productId: string | number;
        quantity: number;
    }[];
}

export interface DeliveryQuoteResponse {
    success: boolean;
    data: {
        price: number;
        vehicle: string;
        distanceKm: number;
        currency: string;
    };
}

export async function loginCustomer(username: string, password: string): Promise<TokenResponse | { error: string }> {
    try {
        const response = await fetch("https://api.grandmaxinfinity.com/wp-json/jwt-auth/v1/token", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
        });

        const result = await response.json();
        if (!response.ok) {
            return { error: result.message || "Identifiants invalides." };
        }
        return result;
    } catch (error) {
        console.error("Login error:", error);
        return { error: "Erreur de connexion au serveur." };
    }
}

export async function getMe(token: string): Promise<MeResponse> {
    try {
        const response = await fetch(`${API_BASE_URL}/customers/me`, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        const result = await response.json();
        return result;
    } catch (error) {
        console.error("Error fetching user data:", error);
        return {
            success: false,
            data: {} as any
        };
    }
}

export async function registerCustomer(data: RegisterCustomerData): Promise<RegisterCustomerResponse> {
    try {
        const response = await fetch(`${API_BASE_URL}/customers/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();
        return result;
    } catch (error) {
        console.error("Error registering customer:", error);
        return {
            success: false,
            data: "Une erreur s'est produite lors de l'inscription. Veuillez réessayer."
        };
    }
}

export async function getProfileTypes(): Promise<ProfileTypesResponse> {
    try {
        const response = await fetch(`${API_BASE_URL}/customers/profiles`);
        const result = await response.json();
        return result;
    } catch (error) {
        console.error("Error fetching profile types:", error);
        return {
            success: false,
            data: []
        };
    }
}

export async function createOrderApi(data: CreateOrderPayload, token?: string): Promise<CreateOrderResponse> {
    try {
        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
        };
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(`${API_BASE_URL}/customers/orders/create`, {
            method: 'POST',
            headers,
            body: JSON.stringify(data),
        });

        const result = await response.json();
        return result;
    } catch (error) {
        console.error("Error creating order:", error);
        return {
            success: false,
            data: "Une erreur s'est produite lors de la création de la commande."
        };
    }
}

export async function getOrder(orderId: string, token: string): Promise<{ success: boolean; data: any | string }> {
    try {
        const response = await fetch(`${API_BASE_URL}/customers/orders/${orderId}`, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        const result = await response.json();
        return result;
    } catch (error) {
        console.error("Error fetching order:", error);
        return {
            success: false,
            data: "Une erreur s'est produite lors de la récupération de la commande."
        };
    }
}

export async function getDeliveryQuote(data: DeliveryQuotePayload): Promise<DeliveryQuoteResponse> {
    try {
        const response = await fetch("https://api.grandmaxinfinity.com/wp-json/gmi/v1/deliverers/delivery/quote", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();
        return result;
    } catch (error) {
        console.error("Error fetching delivery quote:", error);
        return {
            success: false,
            data: {
                price: 0, // Fallback price
                vehicle: "unknown",
                distanceKm: 0,
                currency: "USD"
            }
        };
    }
}
