"use client";

import ProductCard from "../product/ProductCard";
import { useCart } from "@/lib/context/CartContext";
import { useRegion } from "@/lib/context/RegionContext";
import { VENDOR_LOCATIONS } from "@/lib/shipping";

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
    const { region } = useRegion();

    const filteredProducts = FEATURED_PRODUCTS.filter(product => {
        const vendorInfo = VENDOR_LOCATIONS[product.vendor];
        // If vendor info missing, default to exclude if CA (safe bet) or include if GLOBAL
        const vendorCountry = vendorInfo?.country || "CG";

        if (region === "CA") {
            return vendorCountry === "CA";
        } else {
            // GLOBAL: Exclude CA products
            return vendorCountry !== "CA";
        }
    });

    return (
        <section className="py-12 bg-white">
            <div className="max-w-[1400px] mx-auto px-4">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold border-l-4 border-grandmax-blue pl-4 text-grandmax-dark">
                        Produits en Vedette {region === "CA" && "(Canada)"}
                    </h2>
                    <a href="#" className="text-grandmax-blue hover:underline font-medium text-sm">Voir tout</a>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {filteredProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            title={product.title}
                            image={"/placeholder.jpg"}
                            vendor={product.vendor}
                            price={product.price}
                            onAddToCart={() => addToCart({ ...product, image: "/placeholder.jpg" })}
                        />
                    ))}
                    {filteredProducts.length === 0 && (
                        <p className="col-span-full text-center text-gray-500 py-8">Aucun produit en vedette pour votre région.</p>
                    )}
                </div>
            </div>
        </section>
    );
}
