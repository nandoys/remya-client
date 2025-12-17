"use client";

import ProductCard from "../product/ProductCard";
import { useCart } from "@/lib/context/CartContext";

const FEATURED_PRODUCTS = [
    {
        id: 1,
        title: "Lave-Linge Samsung Intelligent",
        image: "https://grandmaxinfinity.com/wp-content/uploads/2023/12/lave-linge-samsung.jpg", // Placeholder or real URL if public
        vendor: "Samsung Official",
        price: 450000,
    },
    {
        id: 2,
        title: "Guirlande lumineuse",
        image: "https://grandmaxinfinity.com/wp-content/uploads/2023/12/guirlande.jpg",
        vendor: "Deco Home",
        price: 15000,
    },
    {
        id: 3,
        title: "Mac Book Air M2",
        image: "https://grandmaxinfinity.com/wp-content/uploads/2023/12/macbook.jpg",
        vendor: "Apple Store",
        price: 950000,
    },
    {
        id: 4,
        title: "Pneu 195/15",
        image: "https://grandmaxinfinity.com/wp-content/uploads/2023/12/pneu.jpg",
        vendor: "Auto Parts",
        price: 45000,
    },
    {
        id: 5,
        title: "Grand Max Pro Smartphone",
        image: "https://grandmaxinfinity.com/wp-content/uploads/2023/12/phone.jpg",
        vendor: "GrandMax Tech",
        price: 120000,
    },
    {
        id: 6,
        title: "Lampadaire Résidentiel",
        image: "https://grandmaxinfinity.com/wp-content/uploads/2023/12/lamp.jpg",
        vendor: "Lumina",
        price: 35000,
    }
];

export default function FeaturedSection() {
    const { addToCart } = useCart();

    return (
        <section className="py-12 bg-white">
            <div className="max-w-[1400px] mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold border-l-4 border-grandmax-blue pl-4 text-grandmax-dark">
                        Produits en Vedette
                    </h2>
                    <a href="#" className="text-grandmax-blue hover:underline font-medium text-sm">Voir tout</a>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {FEATURED_PRODUCTS.map((product) => (
                        <ProductCard
                            key={product.id}
                            title={product.title}
                            image={"/placeholder.jpg"} // Fallback since actual URLs might not work without setup
                            vendor={product.vendor}
                            price={product.price}
                            onAddToCart={() => addToCart({ ...product, image: "/placeholder.jpg" })}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
