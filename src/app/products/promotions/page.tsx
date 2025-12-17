"use client";

import ProductCard from "@/components/product/ProductCard";
import { useCart } from "@/lib/context/CartContext";
import { PROMOTION_PRODUCTS } from "@/lib/constants/products";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function PromotionsPage() {
    const { addToCart } = useCart();

    return (
        <div className="bg-white min-h-screen">
            {/* Breadcrumb */}
            <div className="bg-gray-50 border-b">
                <div className="max-w-[1400px] mx-auto px-4 py-3 text-sm text-gray-500 flex items-center gap-2">
                    <Link href="/" className="hover:text-grandmax-blue">Accueil</Link>
                    <ChevronRight size={14} />
                    <span className="text-gray-900 font-medium">Promotions</span>
                </div>
            </div>

            <main className="max-w-[1400px] mx-auto px-4 py-8">
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-grandmax-dark mb-2">Promotions Spéciales</h1>
                        <p className="text-gray-500">Profitez de nos offres limitées et remises exclusives.</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {PROMOTION_PRODUCTS.map((product) => (
                        <ProductCard
                            key={product.id}
                            id={product.id}
                            title={product.title}
                            image={product.image}
                            vendor={product.vendor}
                            price={product.price}
                            salePrice={(product as any).salePrice}
                            onAddToCart={() => addToCart(product)}
                        />
                    ))}
                    {PROMOTION_PRODUCTS.length === 0 && (
                        <div className="col-span-full py-20 text-center">
                            <p className="text-gray-500 text-lg">Aucune promotion en cours pour le moment.</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
