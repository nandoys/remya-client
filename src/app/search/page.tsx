"use client";

import { useSearchParams, useRouter, usePathname } from "next/navigation";
import ProductCard from "@/components/product/ProductCard";
import { useCart } from "@/lib/context/CartContext";
import Link from "next/link";
import { ChevronRight, Search, ChevronLeft } from "lucide-react";
import { Suspense, useEffect, useState } from "react";
import { searchProducts } from "@/lib/api";
import { Product } from "@/types/product";

function SearchResults() {
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);

    const searchParams = useSearchParams();
    const router = useRouter();
    const pathname = usePathname();
    const query = searchParams.get("q") || "";
    const currentPage = Number(searchParams.get("page")) || 1;
    const { addToCart } = useCart();

    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [totalResults, setTotalResults] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    useEffect(() => {
        if (!mounted) return;
        async function fetchResults() {
            if (!query.trim()) {
                setProducts([]);
                setTotalResults(0);
                setTotalPages(0);
                return;
            }

            setIsLoading(true);
            try {
                const response = await searchProducts(query, currentPage);
                if (response.success) {
                    setProducts(response.data.products);
                    setTotalResults(response.data.meta.total);
                    setTotalPages(response.data.meta.totalPage);
                } else {
                    setProducts([]);
                    setTotalResults(0);
                    setTotalPages(0);
                }
            } catch (error) {
                console.error("Failed to fetch search results:", error);
                setProducts([]);
                setTotalResults(0);
                setTotalPages(0);
            } finally {
                setIsLoading(false);
            }
        }

        fetchResults();
    }, [query, currentPage, mounted]);

    const handlePageChange = (newPage: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", newPage.toString());
        router.push(`${pathname}?${params.toString()}`);
    };

    if (!mounted) {
        return (
            <div className="max-w-[1400px] mx-auto px-4 py-8">
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="bg-gray-100 rounded-lg animate-pulse aspect-[3/4]"></div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-[1400px] mx-auto px-4 py-8">
            <div className="flex items-center gap-2 text-sm text-gray-500 mb-6">
                <Link href="/" className="hover:text-grandmax-blue">Accueil</Link>
                <ChevronRight size={14} />
                <span className="text-gray-900">Résultats de recherche</span>
            </div>

            <div className="mb-8">
                <h1 className="text-2xl font-bold flex items-center gap-3">
                    Résultats pour <span className="text-grandmax-blue">"{query}"</span>
                </h1>
                {!isLoading && (
                    <p className="text-gray-500 mt-2">
                        {totalResults} produit{totalResults !== 1 ? "s" : ""} trouvé{totalResults !== 1 ? "s" : ""}
                    </p>
                )}
            </div>

            {isLoading ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="bg-gray-100 rounded-lg animate-pulse aspect-[3/4]"></div>
                    ))}
                </div>
            ) : products.length > 0 ? (
                <>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {products.map((product, index) => (
                            <ProductCard
                                key={`${product.id}-${index}`}
                                id={product.id}
                                name={product.name}
                                slug={product.slug}
                                image={product.image || "/placeholder-product.png"}
                                vendor={product.vendor?.name || "Boutique"}
                                price={Number.parseFloat(String(product.price)) || 0}
                                salePrice={Number.parseFloat(String(product.salePrice)) || undefined}
                                onAddToCart={() => addToCart({
                                    id: product.id,
                                    title: product.name,
                                    image: product.image || "/placeholder-product.png",
                                    vendor: product.vendor?.name || "Boutique",
                                    vendorSlug: product.vendor?.slug || "",
                                    price: Number.parseFloat(String(product.price)) || 0,
                                    salePrice: Number.parseFloat(String(product.salePrice)) || Number.parseFloat(String(product.price)) || 0,
                                    lat: product.lat,
                                    lng: product.lng,
                                    quantity: 1
                                })}
                            />
                        ))}
                    </div>

                    {totalPages > 1 && (
                        <div className="mt-12 flex items-center justify-center gap-2">
                            <button
                                onClick={() => handlePageChange(currentPage - 1)}
                                disabled={currentPage === 1}
                                className="flex items-center justify-center w-10 h-10 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition text-gray-600"
                                aria-label="Page précédente"
                            >
                                <ChevronLeft size={20} />
                            </button>

                            <div className="flex items-center gap-2 px-4 h-10 bg-gray-50 rounded-lg border text-sm font-semibold text-grandmax-dark">
                                <span>{currentPage}</span>
                                <span className="text-gray-400">/</span>
                                <span className="text-gray-400 font-normal">{totalPages}</span>
                            </div>

                            <button
                                onClick={() => handlePageChange(currentPage + 1)}
                                disabled={currentPage === totalPages}
                                className="flex items-center justify-center w-10 h-10 border rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition text-gray-600"
                                aria-label="Page suivante"
                            >
                                <ChevronRight size={20} />
                            </button>
                        </div>
                    )}
                </>
            ) : (
                <div className="text-center py-20 bg-gray-50 rounded-lg">
                    <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                            <Search size={32} />
                        </div>
                    </div>
                    <h2 className="text-xl font-bold text-gray-900 mb-2">Aucun résultat trouvé</h2>
                    <p className="text-gray-500 max-w-md mx-auto">
                        Nous n'avons trouvé aucun produit correspondant à "{query}". Essayez avec d'autres mots-clés ou vérifiez l'orthographe.
                    </p>
                    <Link href="/" className="inline-block mt-6 px-6 py-2 bg-grandmax-blue text-white rounded-full font-medium hover:bg-blue-600 transition">
                        Retour à l'accueil
                    </Link>
                </div>
            )}
        </div>
    );
}

export default function SearchPage() {
    return (
        <div className="bg-white min-h-screen">
            <Suspense fallback={<div className="p-10 text-center">Chargement...</div>}>
                <SearchResults />
            </Suspense>
        </div>
    );
}
