"use client";

import ProductCard from "./ProductCard";
import { useCart } from "@/lib/context/CartContext";

const SIMILAR_PRODUCTS = [
    {
        id: 101,
        name: "Dell XPS 15",
        image: "https://images.unsplash.com/photo-1593642632823-8f78536788c6?auto=format&fit=crop&q=80&w=300",
        vendor: "Dell Official",
        price: 2800,
        slug: "dell-xps-15",
    },
    {
        id: 102,
        name: "HP Spectre x360",
        image: "https://images.unsplash.com/photo-1544731612-de7f96afe55f?auto=format&fit=crop&q=80&w=300",
        vendor: "HP Store",
        price: 1950,
        slug: "hp-spectre-x360",
    },
    {
        id: 103,
        name: "Asus ROG Zephyrus",
        image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&q=80&w=300",
        vendor: "Asus Gaming",
        price: 2200,
        salePrice: 1999,
        slug: "asus-rog-zephyrus",
    },
    {
        id: 104,
        name: "Lenovo ThinkPad X1",
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&q=80&w=300",
        vendor: "Lenovo",
        price: 1800,
        slug: "lenovo-thinkpad-x1",
    }
];

export default function SimilarProducts() {
    const { addToCart } = useCart();

    return (
        <section className="mt-16">
            <h2 className="text-2xl font-bold mb-6 border-l-4 border-grandmax-blue pl-4">Produits Similaires</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {SIMILAR_PRODUCTS.map((product) => (
                    <ProductCard
                        key={product.id}
                        id={product.id}
                        name={product.name}
                        slug={product.slug}
                        image={product.image}
                        vendor={product.vendor}
                        price={product.price}
                        salePrice={product.salePrice}
                        onAddToCart={() => addToCart({
                            id: product.id,
                            title: product.name,
                            vendor: product.vendor,
                            price: product.price,
                            salePrice: product.salePrice || 0,
                            image: product.image,
                            quantity: 1
                        })}
                    />
                ))}
            </div>
        </section>
    );
}
