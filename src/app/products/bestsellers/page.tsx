"use client";

import ProductCard from "@/components/product/ProductCard";
import { useCart } from "@/lib/context/CartContext";
import { BEST_SELLER_PRODUCTS } from "@/lib/constants/products";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function BestSellersPage() {
    const { addToCart } = useCart();

    return (
        <div className="bg-white min-h-screen">
            {/* Breadcrumb */}
            <div className="bg-gray-50 border-b">
                <div className="max-w-[1400px] mx-auto px-4 py-3 text-sm text-gray-500 flex items-center gap-2">
                    <Link href="/" className="hover:text-grandmax-blue">Accueil</Link>
                    <ChevronRight size={14} />
                    <span className="text-gray-900 font-medium">Meilleures Ventes</span>
                </div>
            </div>

            <main className="max-w-[1400px] mx-auto px-4 py-8">
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-grandmax-dark mb-2">Meilleures Ventes</h1>
                        <p className="text-gray-500">Les produits les plus populaires auprès de nos clients.</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {BEST_SELLER_PRODUCTS.map((product) => (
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
                    {BEST_SELLER_PRODUCTS.length === 0 && (
                        <div className="col-span-full py-20 text-center">
                            <p className="text-gray-500 text-lg">Aucune meilleure vente pour le moment.</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
