"use client";

import { useSearchParams } from "next/navigation";
import { ALL_PRODUCTS } from "@/lib/constants/products";
import ProductCard from "@/components/product/ProductCard";
import { useCart } from "@/lib/context/CartContext";
import Link from "next/link";
import { ChevronRight, Search } from "lucide-react";
import { Suspense } from "react";

function SearchResults() {
    const searchParams = useSearchParams();
    const query = searchParams.get("q") || "";
    const { addToCart } = useCart();

    const normalizedQuery = query.toLowerCase().trim();

    const filteredProducts = ALL_PRODUCTS.filter((product) => {
        if (!normalizedQuery) return false;

        const matchesTitle = product.name.toLowerCase().includes(normalizedQuery);
        const matchesVendor = product.vendor.toLowerCase().includes(normalizedQuery);
        // Add safeguard for sku/supplierCode in case data is missing during dev
        const matchesSku = product.sku ? product.sku.toLowerCase().includes(normalizedQuery) : false;
        const matchesSupplierCode = product.supplierCode ? product.supplierCode.toLowerCase().includes(normalizedQuery) : false;

        return matchesTitle || matchesVendor || matchesSku || matchesSupplierCode;
    });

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
                <p className="text-gray-500 mt-2">
                    {filteredProducts.length} produit{filteredProducts.length !== 1 ? "s" : ""} trouvé{filteredProducts.length !== 1 ? "s" : ""}
                </p>
            </div>

            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            id={product.id}
                            name={product.name}
                            slug={product.slug}
                            image={product.image}
                            vendor={product.vendor}
                            price={product.price}
                            salePrice={(product as any).salePrice}
                            onAddToCart={() => addToCart(product)}
                        />
                    ))}
                </div>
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
