"use client";

import ProductCard from "@/components/product/ProductCard";
import Pagination from "@/components/ui/Pagination";
import { useCart } from "@/lib/context/CartContext";
import { getBestSellerProducts } from "@/lib/api";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Product } from "@/types/product";
import { Meta } from "@/types/common";


export default function BestSellersPage() {
    const { addToCart } = useCart();
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [meta, setMeta] = useState<Meta>({ page: 1, perPage: 20, total: 0, totalPage: 0 });

    useEffect(() => {
        async function fetchProducts() {
            setLoading(true);
            try {
                const { data } = await getBestSellerProducts(currentPage);
                setProducts(data.products);
                setMeta(data.meta);
            } catch (error) {
                console.error("Error fetching products:", error);
            } finally {
                setLoading(false);
            }
        }
        fetchProducts();
    }, [currentPage]);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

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
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-grandmax-dark mb-2">Meilleures Ventes</h1>
                        <p className="text-gray-500">Les produits les plus populaires auprès de nos clients.</p>
                    </div>
                    {!loading && meta.total > 0 && (
                        <p className="text-sm text-gray-500">
                            {meta.total} produit{meta.total > 1 ? "s" : ""} populaire{meta.total > 1 ? "s" : ""}
                        </p>
                    )}
                </div>

                {loading ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="bg-gray-100 rounded-lg animate-pulse aspect-[3/4]"></div>
                        ))}
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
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
                                        price: Number.parseFloat(String(product.price)),
                                        vendor: product.vendor?.name || "Vendeur",
                                        vendorSlug: product.vendor?.slug,
                                        salePrice: product.salePrice ? Number.parseFloat(String(product.salePrice)) : Number.parseFloat(String(product.price))
                                    })}
                                />
                            ))}
                            {products.length === 0 && (
                                <div className="col-span-full py-20 text-center">
                                    <p className="text-gray-500 text-lg">Aucune meilleure vente pour le moment.</p>
                                </div>
                            )}
                        </div>

                        {/* Pagination */}
                        <Pagination
                            currentPage={currentPage}
                            totalPages={meta.totalPage}
                            onPageChange={handlePageChange}
                            className="mt-12"
                        />
                    </>
                )}
            </main>
        </div>
    );
}
