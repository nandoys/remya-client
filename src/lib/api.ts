import { Category } from "./constants/categories";

const API_BASE_URL = "https://grandmaxinfinity.com/wp-json/gmi/v1";

export async function getCategories(): Promise<Category[]> {
    try {
        const response = await fetch(`${API_BASE_URL}/suppliers/products/categories?with_subcategories=true`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch categories: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error fetching categories:", error);
        return [];
    }
}

export async function getFeaturedProducts(page: number = 1, perPage: number = 20): Promise<{ data: any[], meta: any }> {
    try {
        const response = await fetch(`${API_BASE_URL}/suppliers/products/featured?page=${page}&per_page=${perPage}`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch featured products: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error fetching featured products:", error);
        return { data: [], meta: { page: 1, perPage: perPage, total: 0, totalPage: 0 } };
    }
}

export async function getOnSaleProducts(page: number = 1, perPage: number = 20): Promise<{ data: any[], meta: any }> {
    try {
        const response = await fetch(`${API_BASE_URL}/suppliers/products/on-sale?page=${page}&per_page=${perPage}`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch on-sale products: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error fetching on-sale products:", error);
        return { data: [], meta: { page: 1, perPage: perPage, total: 0, totalPage: 0 } };
    }
}

export async function getNewProducts(page: number = 1, perPage: number = 20): Promise<{ data: any[], meta: any }> {
    try {
        const response = await fetch(`${API_BASE_URL}/suppliers/products/new?page=${page}&per_page=${perPage}`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch new products: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error fetching new products:", error);
        return { data: [], meta: { page: 1, perPage: perPage, total: 0, totalPage: 0 } };
    }
}

export async function getBestSellerProducts(page: number = 1, perPage: number = 20): Promise<{ data: any[], meta: any }> {
    try {
        const response = await fetch(`${API_BASE_URL}/suppliers/products/best-sellers?page=${page}&per_page=${perPage}`, {
            next: { revalidate: 3600 } // Cache for 1 hour
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch best-seller products: ${response.statusText}`);
        }

        return await response.json();
    } catch (error) {
        console.error("Error fetching best-seller products:", error);
        return { data: [], meta: { page: 1, perPage: perPage, total: 0, totalPage: 0 } };
    }
}
