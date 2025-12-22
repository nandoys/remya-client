import { GetCategoryResponse, GetProductsResponse } from "@/types/product";

const API_BASE_URL = "https://grandmaxinfinity.com/wp-json/gmi/v1/marketplace";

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
    first_name: string;
    last_name: string;
    phone: string;
    profile_type?: string;
}

export interface RegisterCustomerResponse {
    success: boolean;
    data: {
        id?: number;
        email?: string;
        first_name?: string;
        last_name?: string;
    } | string; // string when error message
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
