"use client";

import ProductCard from "./ProductCard";
import { Product } from "@/types/product";

interface SimilarProductsProps {
    products: Product[];
}

export default function SimilarProducts({ products }: SimilarProductsProps) {
    return (
        <section className="mt-16">
            <h2 className="text-2xl font-bold mb-6 border-l-4 border-grandmax-blue pl-4">Produits Similaires</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product as Product}
                    />
                ))}
            </div>
        </section>
    );
}
