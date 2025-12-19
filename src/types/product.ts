import { Meta } from "./common";


export interface SubCategory {
    id: number;
    slug: string;
    label: string;
    image: string | null;
}

export interface Category {
    id: number;
    label: string;
    slug: string;
    icon?: string; // Optional icon name
    image: string | null; // Main category image
    subcategories: SubCategory[];
}


export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    salePrice?: number;
    rating: number;
    reviewCount: number;
    image: string;
    images: string[];
    vendor: {
        name: string;
        slug: string;
    };
    specifications: Record<string, string>;
    stock: number;
    isNew?: boolean;
    isBestSeller?: boolean;
    isFeatured?: boolean;
}

export interface GetProductsResponse {
    success: boolean;
    data: {
        products: Product[];
        meta: Meta;
    }
}

export interface GetCategoryResponse {
    success: boolean;
    data: Category[]
}
