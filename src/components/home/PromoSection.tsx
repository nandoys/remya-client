"use client";

import { useCart } from "@/lib/context/CartContext";
import ProductCard from "../product/ProductCard";
import { getOnSaleProducts } from "@/lib/api";
import { Product } from "@/types/product";
import Link from "next/link";
import { useEffect, useState } from "react";


export default function PromoSection() {
    const { addToCart } = useCart();
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        async function fetchProducts() {
            try {
                const { data } = await getOnSaleProducts(1, 6);
                setProducts(data.products);
            } catch (error) {
                console.error("Error fetching promo products:", error);
            } finally {
                setIsLoading(false);
            }
        }
        fetchProducts();
    }, []);

    return (
        <section className="py-12 bg-gray-50">
            <div className="max-w-[1400px] mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold border-l-4 border-grandmax-red pl-4 text-grandmax-dark">
                        Produits en Promotion
                    </h2>
                    <Link href="/products/promotions" className="text-grandmax-blue hover:underline font-medium text-sm">Voir tout</Link>
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="bg-gray-100 rounded-lg animate-pulse aspect-[3/4]"></div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                id={product.slug}
                                name={product.name}
                                slug={product.slug}
                                image={product.image || "/placeholder-product.png"}
                                vendor={product.vendor?.name || "Vendeur"}
                                price={Number.parseFloat(String(product.price))}
                                salePrice={product.salePrice ? Number.parseFloat(String(product.salePrice)) : undefined}
                                onAddToCart={() => addToCart({
                                    id: product.id,
                                    title: product.name,
                                    image: product.image || "/placeholder-product.png",
                                    price: Number.parseFloat(String(product.price)) || 0,
                                    vendor: product.vendor?.name || "Boutique Officielle",
                                    vendorSlug: product.vendor?.slug,
                                    salePrice: Number.parseFloat(String(product.salePrice)) || 0
                                })}
                            />
                        ))}
                        {products.length === 0 && (
                            <p className="col-span-full text-center text-gray-500 py-8">Aucun produit en promotion pour le moment.</p>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}
