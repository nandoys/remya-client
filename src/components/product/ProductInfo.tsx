"use client";

import { Star, ShoppingCart, Heart, Share2, ShieldCheck, Truck } from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/lib/context/CartContext";
import { useState } from "react";

interface ProductInfoProps {
    product: Product;
}

export default function ProductInfo({ product }: ProductInfoProps) {
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);

    const handleAddToCart = () => {
        addToCart({
            id: product.id,
            title: product.name,
            price: product.salePrice || product.price,
            image: product.images[0],
            vendor: product.vendor.name,
            quantity: quantity // Assuming CartContext supports quantity in addToCart
        });
    };

    const discountPercentage = product.salePrice
        ? Math.round(((product.price - product.salePrice) / product.price) * 100)
        : 0;

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div>
                <p className="text-sm text-grandmax-blue font-medium mb-1">{product.vendor.name}</p>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                        <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    size={16}
                                    fill={i < Math.floor(product.rating) ? "currentColor" : "none"}
                                    className={i >= Math.floor(product.rating) ? "text-gray-300" : ""}
                                />
                            ))}
                        </div>
                        <span className="text-sm font-medium text-gray-700 ml-1">{product.rating}</span>
                    </div>
                    <span className="text-gray-300">|</span>
                    <span className="text-sm text-gray-500">{product.reviewCount} avis</span>
                    <span className="text-gray-300">|</span>
                    <span className="text-sm text-green-600 font-medium">En stock</span>
                </div>
            </div>

            {/* Price */}
            <div className="border-t border-b py-4">
                <div className="flex items-baseline gap-3">
                    {product.salePrice ? (
                        <>
                            <span className="text-3xl font-bold text-grandmax-red">${product.salePrice.toLocaleString()}</span>
                            <span className="text-lg text-gray-500 line-through">${product.price.toLocaleString()}</span>
                            <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded">-{discountPercentage}%</span>
                        </>
                    ) : (
                        <span className="text-3xl font-bold text-gray-900">${product.price.toLocaleString()}</span>
                    )}
                </div>
                <p className="text-sm text-gray-500 mt-1">Taxes incluses. Livraison calculée à la caisse.</p>
            </div>

            {/* Description Short */}
            <p className="text-gray-600 leading-relaxed">
                {product.description}
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center border rounded-lg w-fit">
                    <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-4 py-2 hover:bg-gray-50 text-gray-600 font-bold"
                    >
                        -
                    </button>
                    <span className="px-4 py-2 font-medium min-w-[3rem] text-center">{quantity}</span>
                    <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-4 py-2 hover:bg-gray-50 text-gray-600 font-bold"
                    >
                        +
                    </button>
                </div>

                <button
                    onClick={handleAddToCart}
                    className="flex-1 bg-grandmax-blue text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-600 transition flex items-center justify-center gap-2"
                >
                    <ShoppingCart size={20} />
                    Ajouter au panier
                </button>

                <button className="p-3 border rounded-lg hover:bg-gray-50 text-gray-600 transition">
                    <Heart size={20} />
                </button>
                <button className="p-3 border rounded-lg hover:bg-gray-50 text-gray-600 transition">
                    <Share2 size={20} />
                </button>
            </div>

            {/* Trust Signals */}
            <div className="grid grid-cols-1 gap-4 mt-2">
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                    <Truck className="text-grandmax-blue flex-shrink-0" size={24} />
                    <div>
                        <p className="font-bold text-sm">Livraison Rapide</p>
                        <p className="text-xs text-gray-500">Livraison gratuite pour les commandes de plus de $500</p>
                    </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                    <ShieldCheck className="text-grandmax-blue flex-shrink-0" size={24} />
                    <div>
                        <p className="font-bold text-sm">Garantie GrandMax</p>
                        <p className="text-xs text-gray-500">2 ans de garantie et 30 jours pour changer d'avis</p>
                    </div>
                </div>
            </div>

            {/* Specs Preview */}
            {Object.keys(product.specifications).length > 0 && (
                <div className="mt-4">
                    <h3 className="font-bold text-sm mb-3 uppercase tracking-wide text-gray-500">Caractéristiques</h3>
                    <div className="grid grid-cols-2 gap-y-2 text-sm">
                        {Object.entries(product.specifications).slice(0, 4).map(([key, value]) => (
                            <div key={key} className="flex flex-col">
                                <span className="text-gray-500">{key}</span>
                                <span className="font-medium text-gray-900">{value}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
