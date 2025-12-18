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
