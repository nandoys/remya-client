"use client";

import ProductCard from "../product/ProductCard";
import { useCart } from "@/lib/context/CartContext";
import { useRegion } from "@/lib/context/RegionContext";
import { VENDOR_LOCATIONS } from "@/lib/shipping";
import Link from "next/link";

const PROMO_PRODUCTS = [
    {
        id: 11, // Unique IDs vs Featured
        title: "iPhone 13 Pro Max",
        image: "/placeholder.jpg",
        vendor: "Apple Store",
        price: 850000,
        salePrice: 750000,
    },
    {
        id: 12,
        title: "Samsung Galaxy S23",
        image: "/placeholder.jpg",
        vendor: "Samsung Official",
        price: 650000,
        salePrice: 580000,
    },
    {
        id: 13,
        title: "Smart TV LG 55\"",
        image: "/placeholder.jpg",
        vendor: "Samsung Official", // Changed to match existing mock vendor
        price: 450000,
        salePrice: 399000,
    },
    {
        id: 14,
        title: "Casque Sony WH-1000XM5",
        image: "/placeholder.jpg",
        vendor: "GrandMax Tech", // Changed to match existing mock vendor
        price: 250000,
        salePrice: 210000,
    },
    {
        id: 15,
        title: "Console PS5 Digital",
        image: "/placeholder.jpg",
        vendor: "GrandMax Tech",
        price: 400000,
        salePrice: 350000,
    },
    {
        id: 16,
        title: "Apple Watch Series 8",
        image: "/placeholder.jpg",
        vendor: "Apple Store",
        price: 300000,
        salePrice: 275000,
    }
];

export default function PromoSection() {
    const { addToCart } = useCart();
    const { region } = useRegion();

    const filteredProducts = PROMO_PRODUCTS.filter(product => {
        const vendorInfo = VENDOR_LOCATIONS[product.vendor];
        const vendorCountry = vendorInfo?.country || "CG";

        if (region === "CA") {
            return vendorCountry === "CA";
        } else {
            return vendorCountry !== "CA";
        }
    });

    return (
        <section className="py-12 bg-gray-50">
            <div className="max-w-[1400px] mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold border-l-4 border-grandmax-red pl-4 text-grandmax-dark">
                        Produits en Promotion {region === "CA" && "(Canada)"}
                    </h2>
                    <Link href="/products/promotions" className="text-grandmax-blue hover:underline font-medium text-sm">Voir tout</Link>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {filteredProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            id={product.id}
                            title={product.title}
                            image={product.image}
                            vendor={product.vendor}
                            price={product.price}
                            salePrice={product.salePrice}
                            onAddToCart={() => addToCart(product)}
                        />
                    ))}
                    {filteredProducts.length === 0 && (
                        <p className="col-span-full text-center text-gray-500 py-8">Aucun produit en promotion pour votre région.</p>
                    )}
                </div>
            </div>
        </section>
    );
}
