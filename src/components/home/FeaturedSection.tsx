"use client";

import { useState, useEffect } from "react";

import ProductCard from "../product/ProductCard";
import { useCart } from "@/lib/context/CartContext";
import { useRegion } from "@/lib/context/RegionContext";
import { getFeaturedProducts } from "@/lib/api";
import Link from "next/link";
import { Product } from "@/types/product";

export default function FeaturedSection() {
    const { addToCart } = useCart();
    const { region } = useRegion();
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await getFeaturedProducts(1, 6);
                setProducts(response.data.products);
            } catch (err) {
                console.error("Error in FeaturedSection:", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchProducts();
    }, []);

    return (
        <section className="py-12 bg-white">
            <div className="max-w-[1400px] mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold border-l-4 border-grandmax-blue pl-4 text-grandmax-dark">
                        Produits en Vedette
                    </h2>
                    <Link href="/products/featured" className="text-grandmax-blue hover:underline font-medium text-sm">Voir tout</Link>
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="bg-gray-100 rounded-lg animate-pulse aspect-[3/4]"></div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                        {products.map((product) => (
                            <ProductCard
                                key={product.id}
                                id={product.id}
                                name={product.name}
                                slug={product.slug}
                                image={product.image || "/placeholder-product.png"}
                                vendor={product.vendor?.name || "Boutique Officielle"}
                                price={Number.parseFloat(String(product.price)) || 0}
                                salePrice={Number.parseFloat(String(product.salePrice)) || undefined}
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
                            <p className="col-span-full text-center text-gray-500 py-8">Aucun produit en vedette disponible.</p>
                        )}
                    </div>
                )}
            </div>
        </section>
    );
}

