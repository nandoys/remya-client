"use client";

import ProductCard from "@/components/product/ProductCard";
import { useCart } from "@/lib/context/CartContext";
import { useRegion } from "@/lib/context/RegionContext";
import { FEATURED_PRODUCTS } from "@/lib/constants/products";
import { VENDOR_LOCATIONS } from "@/lib/shipping";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export default function FeaturedProductsPage() {
    const { addToCart } = useCart();
    const { region } = useRegion();

    const filteredProducts = FEATURED_PRODUCTS.filter(product => {
        const vendorInfo = VENDOR_LOCATIONS[product.vendor];
        const vendorCountry = vendorInfo?.country || "CG";

        if (region === "CA") {
            return vendorCountry === "CA";
        } else {
            return vendorCountry !== "CA";
        }
    });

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

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {filteredProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            id={product.id}
                            title={product.title}
                            image={"/placeholder.jpg"} // Using placeholder as the mock URLs might be broken or external
                            vendor={product.vendor}
                            price={product.price}
                            onAddToCart={() => addToCart({ ...product, image: "/placeholder.jpg" })}
                        />
                    ))}
                    {filteredProducts.length === 0 && (
                        <div className="col-span-full py-20 text-center">
                            <p className="text-gray-500 text-lg">Aucun produit en vedette disponible pour votre région ({region === 'CA' ? 'Canada' : 'Global'}).</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
