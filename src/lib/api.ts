import { CreateOrderPayload, CreateOrderResponse, GetActiveOrdersResponse } from "@/types/order";
import { GetCategoryResponse, GetProductsResponse, Product } from "@/types/product";

const API_BASE_URL = "https://api.grandmaxinfinity.com/wp-json/gmi/v1/marketplace";

async function fetchWithRetry(url: string, options: RequestInit = {}, retries: number = 2, timeout: number = 10000): Promise<Response> {
    const controller = new AbortController();
    const id = setTimeout(() => controller.abort(), timeout);

    const headers = new Headers(options.headers || {});

    // Add X-Frontend-Domain header
    if (typeof window !== 'undefined') {
        headers.set('X-Frontend-Domain', window.location.origin);
    }

    try {
        const response = await fetch(url, {
            ...options,
            headers,
            signal: controller.signal
        });
        clearTimeout(id);
        return response;
    } catch (error: any) {
        clearTimeout(id);
        if (retries > 0 && (error.name === 'AbortError' || error.message?.includes('fetch failed') || error.name === 'ConnectTimeoutError')) {
            console.warn(`Retrying fetch to ${url}. Retries left: ${retries - 1}`);
            // Exponential backoff
            await new Promise(resolve => setTimeout(resolve, 1000 * (3 - retries)));
            return fetchWithRetry(url, options, retries - 1, timeout);
        }
        throw error;
    }
}

function extractJson(text: string): any {
    try {
        const jsonStart = text.indexOf('{');
        const jsonEnd = text.lastIndexOf('}');
        const arrayStart = text.indexOf('[');
        const arrayEnd = text.lastIndexOf(']');

        let start = -1;
        let end = -1;

        if (jsonStart !== -1 && (arrayStart === -1 || jsonStart < arrayStart)) {
            start = jsonStart;
            end = jsonEnd;
        } else if (arrayStart !== -1) {
            start = arrayStart;
            end = arrayEnd;
        }

        if (start !== -1 && end !== -1 && end > start) {
            const jsonString = text.substring(start, end + 1);
            return JSON.parse(jsonString);
        }
    } catch (e) {
        console.error("Failed to parse extracted JSON:", e);
    }
    return JSON.parse(text); // Fallback to normal parsing
}


export async function getProducts(page: number = 1, perPage: number = 20): Promise<GetProductsResponse> {
    try {
        const response = await fetchWithRetry(`${API_BASE_URL}/products/all?page=${page}&per_page=${perPage}`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch products: ${response.statusText}`);
        }

        const text = await response.text();
        return extractJson(text);
    } catch (error) {
        console.error("Error fetching products:", error);
        return { success: false, data: { products: [], meta: { page: 1, perPage: perPage, total: 0, totalPage: 0 } } };
    }
}

export async function getCategories(): Promise<GetCategoryResponse> {
    try {
        const response = await fetchWithRetry(`${API_BASE_URL}/products/categories?with_subcategories=true`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch categories: ${response.statusText}`);
        }

        const text = await response.text();
        return extractJson(text);
    } catch (error) {
        console.error("Error fetching categories:", error);
        return { success: false, data: [] };
    }
}

export async function getProductsByCategory(slug: string, page: number = 1, perPage: number = 20): Promise<GetProductsResponse> {
    try {
        const response = await fetchWithRetry(`${API_BASE_URL}/products/by-category?category=${slug}&page=${page}&per_page=${perPage}`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch category products: ${response.statusText}`);
        }

        const text = await response.text();
        return extractJson(text);
    } catch (error) {
        console.error(`Error fetching products for category ${slug}:`, error);
        return { success: false, data: { products: [], meta: { page: 1, perPage: perPage, total: 0, totalPage: 0 } } };
    }
}

export async function getProductsBySubCategory(slug: string, page: number = 1, perPage: number = 20): Promise<GetProductsResponse> {
    try {
        const response = await fetchWithRetry(`${API_BASE_URL}/products/by-category?subcategory=${slug}&page=${page}&per_page=${perPage}`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch subcategory products: ${response.statusText}`);
        }

        const text = await response.text();
        return extractJson(text);
    } catch (error) {
        console.error(`Error fetching products for subcategory ${slug}:`, error);
        return { success: false, data: { products: [], meta: { page: 1, perPage: perPage, total: 0, totalPage: 0 } } };
    }
}

export async function getFeaturedProducts(page: number = 1, perPage: number = 20): Promise<GetProductsResponse> {
    try {
        const response = await fetchWithRetry(`${API_BASE_URL}/products/featured?page=${page}&per_page=${perPage}`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch featured products: ${response.statusText}`);
        }

        const text = await response.text();
        return extractJson(text);
    } catch (error) {
        console.error("Error fetching featured products:", error);
        return { success: false, data: { products: [], meta: { page: 1, perPage: perPage, total: 0, totalPage: 0 } } };
    }
}

export async function getOnSaleProducts(page: number = 1, perPage: number = 20): Promise<GetProductsResponse> {
    try {
        const response = await fetchWithRetry(`${API_BASE_URL}/products/on-sale?page=${page}&per_page=${perPage}`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch on-sale products: ${response.statusText}`);
        }

        const text = await response.text();
        return extractJson(text);
    } catch (error) {
        console.error("Error fetching on-sale products:", error);
        return { success: false, data: { products: [], meta: { page: 1, perPage: perPage, total: 0, totalPage: 0 } } };
    }
}

export async function getNewProducts(page: number = 1, perPage: number = 20): Promise<GetProductsResponse> {
    try {
        const response = await fetchWithRetry(`${API_BASE_URL}/products/new?page=${page}&per_page=${perPage}`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch new products: ${response.statusText}`);
        }

        const text = await response.text();
        return extractJson(text);
    } catch (error) {
        console.error("Error fetching new products:", error);
        return { success: false, data: { products: [], meta: { page: 1, perPage: perPage, total: 0, totalPage: 0 } } };
    }
}

export async function getBestSellerProducts(page: number = 1, perPage: number = 20): Promise<GetProductsResponse> {
    try {
        const response = await fetchWithRetry(`${API_BASE_URL}/products/best-sellers?page=${page}&per_page=${perPage}`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch best-seller products: ${response.statusText}`);
        }

        const text = await response.text();
        return extractJson(text);
    } catch (error) {
        console.error("Error fetching best-seller products:", error);
        return { success: false, data: { products: [], meta: { page: 1, perPage: perPage, total: 0, totalPage: 1 } } };
    }
}

export async function getProductBySlug(slug: string): Promise<{ success: boolean; data: Product | { not_found: string } }> {
    try {
        const encodedSlug = encodeURIComponent(slug);
        console.log(`[DEBUG] getProductBySlug called with slug: ${slug}, encoded: ${encodedSlug}`);
        const response = await fetchWithRetry(`${API_BASE_URL}/product/${encodedSlug}`, {
            cache: 'no-store'
        });

        if (response.status === 404) {
            console.warn(`[DEBUG] Product not found for slug: ${slug} (404)`);
            return { success: false, data: { not_found: "Produit introuvable" } };
        }

        if (!response.ok) {
            console.error(`[DEBUG] API Error for slug: ${slug}, status: ${response.status}`);
            throw new Error(`Failed to fetch product: ${response.status.toString()}`);
        }

        const text = await response.text();
        const result = extractJson(text);
        console.log(`[DEBUG] getProductBySlug result for ${slug}: success=${result.success}`, result.data);
        return result;
    } catch (error) {
        console.error("Error fetching product by slug:", error);
        return { success: false, data: { not_found: "Produit introuvable" } };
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
    status?: number;
}

export interface DeliveryQuotePayload {
    customerLat: string | number;
    customerLng: string | number;
    items: {
        productId: string | number;
        quantity: number;
    }[];
    // VAT Parameters
    vat: {
        cart: {
            product_id: string | number;
            variation_id?: string | number;
            quantity: number;
        }[];
        shipping: {
            country: string;
            state: string;
            city: string;
            postcode: string;
            address_1: string;
            address_2: string;
        };
        billing: {
            country: string;
            state: string;
            city: string;
            postcode: string;
            address_1: string;
            address_2: string;
        };
        shipping_method: string;
        coupons: string[];
    };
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
        const response = await fetchWithRetry("https://api.grandmaxinfinity.com/wp-json/jwt-auth/v1/token", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
        });

        const text = await response.text();
        const result = extractJson(text);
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
        const response = await fetchWithRetry(`${API_BASE_URL}/customers/me`, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        const status = response.status;
        const text = await response.text();
        const result = extractJson(text);

        return {
            ...result,
            status
        };
    } catch (error) {
        console.error("Error fetching user data:", error);
        return {
            success: false,
            data: {} as any,
            status: 0 // Indicates a network error or exception
        };
    }
}

export async function registerCustomer(data: RegisterCustomerData): Promise<RegisterCustomerResponse> {
    try {
        const response = await fetchWithRetry(`${API_BASE_URL}/customers/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const text = await response.text();
        const result = extractJson(text);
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
        const response = await fetchWithRetry(`${API_BASE_URL}/customers/profiles`);
        const text = await response.text();
        const result = extractJson(text);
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

        const response = await fetchWithRetry(`${API_BASE_URL}/customers/orders/create`, {
            method: 'POST',
            headers,
            body: JSON.stringify(data),
        }, 2, 30000); // 30s timeout

        const text = await response.text();
        const result = extractJson(text);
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
        const response = await fetchWithRetry(`${API_BASE_URL}/customers/orders/${orderId}`, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        const text = await response.text();
        const result = extractJson(text);
        return result;
    } catch (error) {
        console.error("Error fetching order:", error);
        return {
            success: false,
            data: "Une erreur s'est produite lors de la récupération de la commande."
        };
    }
}

export async function getActiveOrders(token: string, page: number = 1, perPage: number = 5): Promise<GetActiveOrdersResponse> {
    try {
        const response = await fetchWithRetry(`${API_BASE_URL}/customers/orders/active?page=${page}&per_page=${perPage}`, {
            next: { revalidate: 3600 }, // Cache for 1 hour
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        const text = await response.text();
        const result = extractJson(text);
        return result;
    } catch (error) {
        console.error("Error fetching active orders:", error);
        return {
            success: false,
            data: {
                orders: [],
                meta: {
                    total: 0,
                    page: 0,
                    perPage: 0,
                    totalPage: 0
                }
            }
        };
    }
}

export async function getDeliveryQuote(data: DeliveryQuotePayload): Promise<DeliveryQuoteResponse> {
    try {
        const response = await fetchWithRetry("https://api.grandmaxinfinity.com/wp-json/gmi/v1/deliverers/delivery/quote", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const text = await response.text();
        const result = extractJson(text);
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

export async function searchProducts(term: string, page: number = 1, perPage: number = 16): Promise<GetProductsResponse> {
    try {
        const response = await fetchWithRetry(`${API_BASE_URL}/products/search?term=${term}&page=${page}&per_page=${perPage}`, {
            cache: 'no-store'
        });

        if (!response.ok) {
            throw new Error(`Failed to search products: ${response.statusText}`);
        }

        const text = await response.text();
        return extractJson(text);
    } catch (error) {
        console.error("Error searching products:", error);
        return { success: false, data: { products: [], meta: { page: 1, perPage: perPage, total: 0, totalPage: 0 } } };
    }
}

export async function initKelPayPayment(orderId: string | number, mobileNumber: string): Promise<{ success: boolean; data: { order_id: number; transaction_id: string; provider: string } | string }> {
    try {
        const response = await fetchWithRetry("https://api.grandmaxinfinity.com/wp-json/gmi/v1/payments/kelpay/init", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ order_id: orderId, mobilenumber: mobileNumber }),
        }, 1, 60000);

        const text = await response.text();
        const result = extractJson(text);
        return result;
    } catch (error) {
        console.error("Error initializing KelPay payment:", error);
        return {
            success: false,
            data: "Une erreur s'est produite lors de l'initialisation du paiement."
        };
    }
}

export async function checkKelPayTransaction(transactionId: string): Promise<{ success: boolean; data: { code?: string; transactionstatus?: string; transactionid?: string; description?: string; [key: string]: unknown } | string }> {
    try {
        const response = await fetchWithRetry("https://api.grandmaxinfinity.com/wp-json/gmi/v1/payments/kelpay/check", {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ transactionid: transactionId }),
        }, 1, 30000);
        const text = await response.text();
        return extractJson(text);
    } catch (error) {
        console.error("Error checking KelPay transaction:", error);
        return { success: false, data: "Erreur lors de la vérification." };
    }
}

export async function initStripePayment(orderId: string | number): Promise<{ success: boolean; data: { order_id: number; transaction_id: string; payment_url: string } | string }> {
    try {
        const response = await fetchWithRetry("https://api.grandmaxinfinity.com/wp-json/gmi/v1/payments/stripe/init", {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ order_id: orderId }),
        }, 1, 60000);

        const text = await response.text();
        const result = extractJson(text);
        return result;
    } catch (error) {
        console.error("Error initializing Stripe payment:", error);
        return {
            success: false,
            data: "Une erreur s'est produite lors de l'initialisation du paiement."
        };
    }
}
