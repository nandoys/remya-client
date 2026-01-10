"use client";

import { useState, useEffect } from "react";

import ProductCard from "@/components/product/ProductCard";
import { useCart } from "@/lib/context/CartContext";
import { useRegion } from "@/lib/context/RegionContext";
import { getFeaturedProducts } from "@/lib/api";
import Pagination from "@/components/ui/Pagination";
import Link from "next/link";
import { ChevronRight, Loader2 } from "lucide-react";
import { Meta } from "@/types/common";
import { Product } from "@/types/product";

export default function FeaturedProductsPage() {
    const { addToCart } = useCart();
    const { region } = useRegion();
    const [products, setProducts] = useState<Product[]>([]);
    const [meta, setMeta] = useState<Meta>({ page: 1, perPage: 8, total: 0, totalPage: 0 });
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchProducts = async (page: number) => {
        setIsLoading(true);
        setError(null);
        try {
            const response = await getFeaturedProducts(page, 8);
            setProducts(response.data.products);
            setMeta(response.data.meta);
        } catch (err) {
            setError("Impossible de charger les produits en vedette.");
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts(1);
    }, []);

    const handlePageChange = (page: number) => {
        fetchProducts(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="bg-white min-h-screen">
            {/* Breadcrumb */}
            <div className="bg-gray-50 border-b">
                <div className="max-w-[1400px] mx-auto px-4 py-3 text-sm text-gray-500 flex items-center gap-2">
                    <Link href="/" className="hover:text-grandmax-blue">Accueil</Link>
                    <ChevronRight size={14} />
                    <span className="text-gray-900 font-medium">Produits en Vedette</span>
                </div>
            </div>

            <main className="max-w-[1400px] mx-auto px-4 py-8">
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-grandmax-dark mb-2">Produits en Vedette</h1>
                        <p className="text-gray-500">Découvrez nos sélections exclusives du moment.</p>
                    </div>
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="bg-gray-100 rounded-lg animate-pulse aspect-[3/4]"></div>
                        ))}
                    </div>
                ) : error ? (
                    <div className="text-center py-20">
                        <p className="text-red-500 mb-4">{error}</p>
                        <button
                            onClick={() => fetchProducts(meta.page)}
                            className="bg-grandmax-blue text-white px-6 py-2 rounded-full font-bold hover:bg-blue-600 transition"
                        >
                            Réessayer
                        </button>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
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
                        </div>

                        {products.length === 0 && (
                            <div className="text-center py-20 text-gray-500">
                                Aucun produit en vedette disponible pour le moment.
                            </div>
                        )}

                        <Pagination
                            currentPage={meta.page}
                            totalPages={meta.totalPage}
                            onPageChange={handlePageChange}
                            className="mt-8"
                        />
                    </>
                )}
            </main>
        </div>
    );
}

