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
    image?: string | null; // Main category image
    subcategories?: SubCategory[];
}


export interface Attribute {
    name: string;
    slug?: string;
    options: string[];
}

export interface Variation {
    id: string;
    attributes: VariationAttribute[];
    price: number;
    salePrice?: number;
    tax: {
        vatRate: number;
        vatAmount: number;
        priceHT: number;
        priceTTC: number;
        regularPriceHT: number;
        regularPriceTTC: number;
    };
    stock: number;
    image?: string;
}

export interface VariationAttribute {
    name: string;
    slug?: string;
    value: string;
}

export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    salePrice?: number;
    tax: {
        vatRate: number;
        vatAmount: number;
        priceHT: number;
        priceTTC: number;
        regularPriceHT: number;
        regularPriceTTC: number;
    };
    rating: number;
    reviewCount: number;
    image: string;
    images: string[];
    vendor: {
        name: string;
        slug: string;
    };
    stock: number;
    isNew?: boolean;
    isBestSeller?: boolean;
    isFeatured?: boolean;
    lat?: number | string;
    lng?: number | string;
    type: 'simple' | 'variable';
    category: Category;
    attributes?: Attribute[];
    variations?: Variation[];
    similar?: Product[];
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
