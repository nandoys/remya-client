export interface Product {
    id: string;
    title: string;
    slug: string;
    description: string;
    price: number;
    salePrice?: number;
    rating: number;
    reviewCount: number;
    images: string[];
    vendor: string;
    specifications: Record<string, string>;
    stock: number;
    isNew?: boolean;
    isBestSeller?: boolean;
    isFeatured?: boolean;
}
