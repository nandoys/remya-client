"use client";

import ProductCard from "../product/ProductCard";
import { useCart } from "@/lib/context/CartContext";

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
        vendor: "LG Electronics",
        price: 450000,
        salePrice: 399000,
    },
    {
        id: 14,
        title: "Casque Sony WH-1000XM5",
        image: "/placeholder.jpg",
        vendor: "Sony Bass",
        price: 250000,
        salePrice: 210000,
    },
    {
        id: 15,
        title: "Console PS5 Digital",
        image: "/placeholder.jpg",
        vendor: "Sony Interactive",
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
    return (
        <section className="py-12 bg-gray-50">
            <div className="max-w-[1400px] mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold border-l-4 border-grandmax-red pl-4 text-grandmax-dark">
                        Produits en Promotion
                    </h2>
                    <a href="#" className="text-grandmax-blue hover:underline font-medium text-sm">Voir tout</a>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {PROMO_PRODUCTS.map((product) => (
                        <ProductCard
                            key={product.id}
                            title={product.title}
                            image={product.image}
                            vendor={product.vendor}
                            price={product.price}
                            salePrice={product.salePrice}
                            onAddToCart={() => addToCart(product)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
