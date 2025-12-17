"use client";

import Link from "next/link";
import { Search, ShoppingCart, Menu, User, MapPin } from "lucide-react";
import { useCart } from "@/lib/context/CartContext";

export default function Header() {
    const { totalItems } = useCart();

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            {/* Top Bar */}
            <div className="border-b border-gray-100">
                <div className="max-w-[1400px] mx-auto px-4 py-2 flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1"><MapPin size={14} /> Livraison à: Congo (Brazzaville)</span>
                        <span>+242 06 000 00 00</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href="#">Vendre sur GrandMax</Link>
                        <Link href="#">Suivre ma commande</Link>
                        <Link href="#">Aide</Link>
                    </div>
                </div>
            </div>

            {/* Main Header */}
            <div className="py-4">
                <div className="max-w-[1400px] mx-auto px-4 flex items-center gap-8">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <div className="text-2xl font-black text-grandmax-dark tracking-tighter">
                            GRAND<span className="text-grandmax-blue">MAX</span>
                        </div>
                    </Link>

                    {/* Search Bar */}
                    <div className="flex-1 max-w-2xl relative">
                        <input
                            type="text"
                            placeholder="Rechercher un produit, une marque..."
                            className="w-full pl-4 pr-12 py-2.5 bg-gray-100 border-none rounded-full outline-none focus:ring-2 focus:ring-grandmax-blue/20"
                        />
                        <button className="absolute right-1 top-1 bottom-1 bg-grandmax-blue text-white rounded-full w-10 flex items-center justify-center hover:bg-blue-600 transition">
                            <Search size={18} />
                        </button>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-6">
                        <Link href="#" className="flex flex-col items-center text-gray-600 hover:text-grandmax-blue transition">
                            <User size={24} />
                            <span className="text-xs font-medium mt-1">Compte</span>
                        </Link>

                        <Link href="/cart" className="flex flex-col items-center text-gray-600 hover:text-grandmax-blue transition relative">
                            <div className="relative">
                                <ShoppingCart size={24} />
                                {totalItems > 0 && (
                                    <span className="absolute -top-1 -right-1 bg-grandmax-red text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">
                                        {totalItems}
                                    </span>
                                )}
                            </div>
                            <span className="text-xs font-medium mt-1">Panier</span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <div className="bg-grandmax-dark text-white">
                <div className="max-w-[1400px] mx-auto px-4">
                    <div className="flex items-center gap-8 overflow-x-auto py-3 text-sm font-medium scrollbar-hide">
                        <button className="flex items-center gap-2 hover:text-grandmax-blue transition">
                            <Menu size={20} />
                            <span>Toutes les catégories</span>
                        </button>
                        <Link href="#" className="hover:text-grandmax-blue transition whitespace-nowrap">Accueil</Link>
                        <Link href="#" className="hover:text-grandmax-blue transition whitespace-nowrap">Produits en Vedette</Link>
                        <Link href="#" className="hover:text-grandmax-blue transition whitespace-nowrap text-grandmax-blue">Promotions</Link>
                        <Link href="#" className="hover:text-grandmax-blue transition whitespace-nowrap">Nouveautés</Link>
                        <Link href="#" className="hover:text-grandmax-blue transition whitespace-nowrap">Meilleures Ventes</Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
