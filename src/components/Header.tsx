"use client";

import Link from "next/link";
import { Search, ShoppingCart, Menu, User, MapPin } from "lucide-react";
import { useCart } from "@/lib/context/CartContext";
import { useAuth } from "@/lib/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import MegaMenu from "./MegaMenu";

export default function Header() {
    const { totalItems } = useCart();
    const { isAuthenticated } = useAuth();
    const pathname = usePathname();
    const router = useRouter();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    // Helper to get link class
    const getLinkClass = (path: string) => {
        const baseClass = "hover:text-grandmax-blue transition whitespace-nowrap";
        return pathname === path ? `${baseClass} text-grandmax-blue` : baseClass;
    };

    // Simple mobile detection
    useEffect(() => {
        const checkMobile = () => setIsMobile(window.innerWidth < 768);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            {/* Mobile Mega Menu Overlay */}
            {isMobile && <MegaMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} isMobile={true} />}
            {/* Top Bar */}
            <div className="border-b border-gray-100">
                <div className="max-w-[1400px] mx-auto px-4 py-2 flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1"><MapPin size={14} /> Livraison à: Congo (Kinshasa)</span>
                        <span>+242 06 000 00 00</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href="#">Vendre sur GrandMax</Link>
                        <Link href="/order/track">
                            <span>Suivre ma commande</span>
                        </Link>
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
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            const formData = new FormData(e.currentTarget);
                            const query = formData.get("q") as string;
                            if (query.trim()) {
                                router.push(`/search?q=${encodeURIComponent(query.trim())}`);
                            }
                        }}>
                            <input
                                type="text"
                                name="q"
                                placeholder="Rechercher un produit, une marque..."
                                className="w-full pl-4 pr-12 py-2.5 bg-gray-100 border-none rounded-full outline-none focus:ring-2 focus:ring-grandmax-blue/20"
                            />
                            <button type="submit" className="absolute right-1 top-1 bottom-1 bg-grandmax-blue text-white rounded-full w-10 flex items-center justify-center hover:bg-blue-600 transition">
                                <Search size={18} />
                            </button>
                        </form>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-6">
                        {isAuthenticated ? (
                            <Link href="/account" className="flex items-center space-x-1 hover:text-grandmax-blue">
                                <User size={20} />
                                <span>Compte</span>
                            </Link>
                        ) : (
                            <Link href="/register" className="flex items-center space-x-1 hover:text-grandmax-blue">
                                <User size={20} />
                                <span>S'inscrire</span>
                            </Link>
                        )}

                        <Link href="/cart" className="relative flex items-center space-x-1 hover:text-grandmax-blue">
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
                    <div className="flex items-center gap-8 overflow-x-visible py-3 text-sm font-medium scrollbar-hide relative">
                        <div
                            className="group"
                            onMouseEnter={() => !isMobile && setIsMenuOpen(true)}
                            onMouseLeave={() => !isMobile && setIsMenuOpen(false)}
                        >
                            <div className="flex items-center gap-2 hover:text-grandmax-blue transition py-2">
                                <Menu size={20} />
                                <span>Toutes les catégories</span>
                            </div>
                            {/* Desktop Mega Menu Overlay */}
                            <MegaMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} isMobile={false} />
                        </div>
                        <Link href="/" className={getLinkClass("/")}>Accueil</Link>
                        <Link href="/products/featured" className={getLinkClass("/products/featured")}>Produits en Vedette</Link>
                        <Link href="/products/promotions" className={getLinkClass("/products/promotions")}>Promotions</Link>
                        <Link href="/products/new" className={getLinkClass("/products/new")}>Nouveautés</Link>
                        <Link href="/products/bestsellers" className={getLinkClass("/products/bestsellers")}>Meilleures Ventes</Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
