"use client";

import { useCart } from "@/lib/context/CartContext";
import Link from "next/link";
import Image from "next/image";
import { Trash2 } from "lucide-react";

export default function CartPage() {
    const { items, removeFromCart, updateQuantity, subTotal, totalPrice, totalItems } = useCart();

    if (items.length === 0) {
        return (
            <div className="max-w-[1000px] mx-auto px-4 py-16 text-center">
                <h1 className="text-3xl font-bold mb-4">Votre panier est vide</h1>
                <p className="text-gray-500 mb-8">Découvrez nos produits et trouvez ce dont vous avez besoin.</p>
                <Link href="/" className="bg-grandmax-blue text-white px-8 py-3 rounded-md font-bold hover:bg-blue-600 transition inline-block">
                    Continuer vos achats
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-[1400px] mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-8">Votre Panier ({totalItems} articles)</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items */}
                <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6">
                    {items.map((item) => (
                        <div key={item.id} className="flex gap-4 py-6 border-b last:border-0 border-gray-100">
                            <div className="w-24 h-24 relative bg-gray-50 rounded-md overflow-hidden shrink-0">
                                <Image src={item.image} alt={item.title} fill className="object-cover" />
                            </div>

                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h3 className="font-bold text-gray-800 line-clamp-2">{item.title}</h3>
                                        <p className="text-sm text-gray-500">Vendu par: <span className="text-grandmax-blue">{item.vendor}</span></p>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-lg">${(item.salePrice || item.price).toLocaleString()}</p>
                                        {item.tax && (
                                            <p className="text-xs text-gray-500">
                                                Dont TVA ({item.tax.vatRate}%): ${(item.tax.vatAmount * item.quantity).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between mt-4">
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center border rounded-md">
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                className="px-3 py-1 hover:bg-gray-100"
                                            >
                                                -
                                            </button>
                                            <span className="px-3 py-1 font-medium">{item.quantity}</span>
                                            <button
                                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                className="px-3 py-1 hover:bg-gray-100"
                                            >
                                                +
                                            </button>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.id)}
                                            className="text-red-500 text-sm flex items-center gap-1 hover:underline"
                                        >
                                            <Trash2 size={14} /> Retirer
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div className="bg-white rounded-lg shadow-sm p-6 h-fit sticky top-24">
                    <h2 className="text-xl font-bold mb-4">Récapitulatif</h2>
                    <div className="flex justify-between items-center mb-2 text-gray-600">
                        <span>Sous-total (HT) ({totalItems} articles):</span>
                        <span>${subTotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center mb-6 text-gray-600">
                        <span>Livraison:</span>
                        <span className="text-sm text-gray-400">Calculé à la caisse</span>
                    </div>

                    <div className="border-t pt-4 mb-6">
                        <div className="flex justify-between items-center text-xl font-bold">
                            <span>Total TTC:</span>
                            <span>${totalPrice.toLocaleString()}</span>
                        </div>
                    </div>

                    <Link href="/checkout" className="w-full bg-grandmax-blue text-white py-3 rounded-md font-bold text-center block hover:bg-blue-600 transition">
                        Passer à la caisse
                    </Link>
                </div>
            </div>
        </div>
    );
}
