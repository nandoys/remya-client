"use client";

import ProductCard from "./ProductCard";
import { Product } from "@/types/product";

// Mock data adapted to Product interface
const SIMILAR_PRODUCTS: Partial<Product>[] = [
    {
        id: "101",
        name: "Dell XPS 15",
        slug: "dell-xps-15",
        description: "High performance laptop",
        price: 2800,
        image: "https://images.unsplash.com/photo-1593642632823-8f78536788c6?auto=format&fit=crop&q=80&w=300",
        vendor: { name: "Dell Official", slug: "dell-official" },
        type: 'simple',
        rating: 4.5,
        reviewCount: 12,
        stock: 10,
        images: [],
        category: { id: 1, label: "Laptop", slug: "laptop" }
    },
    {
        id: "102",
        name: "HP Spectre x360",
        slug: "hp-spectre-x360",
        description: "Convertible laptop",
        price: 1950,
        image: "https://images.unsplash.com/photo-1544731612-de7f96afe55f?auto=format&fit=crop&q=80&w=300",
        vendor: { name: "HP Store", slug: "hp-store" },
        type: 'simple',
        rating: 4.8,
        reviewCount: 30,
        stock: 5,
        images: [],
        category: { id: 1, label: "Laptop", slug: "laptop" }
    },
    {
        id: "103",
        name: "Asus ROG Zephyrus",
        slug: "asus-rog-zephyrus",
        description: "Gaming laptop",
        price: 2200,
        salePrice: 1999,
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=300",
        vendor: { name: "Asus Gaming", slug: "asus-gaming" },
        type: 'simple',
        rating: 4.9,
        reviewCount: 45,
        stock: 20,
        images: [],
        category: { id: 1, label: "Laptop", slug: "laptop" }
    },
    {
        id: "104",
        name: "Lenovo ThinkPad X1",
        slug: "lenovo-thinkpad-x1",
        description: "Business laptop",
        price: 1800,
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=300",
        vendor: { name: "Lenovo", slug: "lenovo" },
        type: 'simple',
        rating: 4.7,
        reviewCount: 22,
        stock: 15,
        images: [],
        category: { id: 1, label: "Laptop", slug: "laptop" }
    }
];

export default function SimilarProducts() {
    return (
        <section className="mt-16">
            <h2 className="text-2xl font-bold mb-6 border-l-4 border-grandmax-blue pl-4">Produits Similaires</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {SIMILAR_PRODUCTS.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product as Product}
                    />
                ))}
            </div>
        </section>
    );
}
