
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

