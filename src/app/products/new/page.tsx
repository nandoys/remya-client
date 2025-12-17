"use client";

import ProductCard from "@/components/product/ProductCard";
import { useCart } from "@/lib/context/CartContext";
import { NEW_PRODUCTS } from "@/lib/constants/products";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function NewProductsPage() {
    const { addToCart } = useCart();

    return (
        <div className="bg-white min-h-screen">
            {/* Breadcrumb */}
            <div className="bg-gray-50 border-b">
                <div className="max-w-[1400px] mx-auto px-4 py-3 text-sm text-gray-500 flex items-center gap-2">
                    <Link href="/" className="hover:text-grandmax-blue">Accueil</Link>
                    <ChevronRight size={14} />
                    <span className="text-gray-900 font-medium">Nouveautés</span>
                </div>
            </div>

            <main className="max-w-[1400px] mx-auto px-4 py-8">
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-grandmax-dark mb-2">Nouveautés</h1>
                        <p className="text-gray-500">Découvrez les derniers produits ajoutés à notre catalogue.</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {NEW_PRODUCTS.map((product) => (
                        <ProductCard
                            key={product.id}
                            id={product.id}
                            title={product.title}
                            image={product.image}
                            vendor={product.vendor}
                            price={product.price}
                            onAddToCart={() => addToCart(product)}
                        />
                    ))}
                    {NEW_PRODUCTS.length === 0 && (
                        <div className="col-span-full py-20 text-center">
                            <p className="text-gray-500 text-lg">Aucune nouveauté pour le moment.</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
