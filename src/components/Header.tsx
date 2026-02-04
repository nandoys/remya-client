"use client";

import Link from "next/link";
import { Search, ShoppingCart, Menu, User, MapPin } from "lucide-react";
import { useCart } from "@/lib/context/CartContext";
import { useAuth } from "@/lib/context/AuthContext";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import MegaMenu from "./MegaMenu";
import { grandmaxInfos } from "@/lib/constants/commont";

export default function Header() {
    const { totalItems } = useCart();
    const { isAuthenticated } = useAuth();
    const pathname = usePathname();
    const router = useRouter();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [isCa, setIsCa] = useState(false);
    const [info, setInfo] = useState(grandmaxInfos.com);

    // Helper to get link class
    const getLinkClass = (path: string) => {
        const baseClass = "hover:text-grandmax-blue transition whitespace-nowrap px-1 py-2";
        return pathname === path ? `${baseClass} text-grandmax-blue border-b-2 border-grandmax-blue` : baseClass;
    };

    // Client-side initialization
    useEffect(() => {
        setMounted(true);
        const checkMobile = () => setIsMobile(window.innerWidth < 1024);
        checkMobile();
        window.addEventListener('resize', checkMobile);
        setIsCa(window.location.hostname.endsWith('.ca'));
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        setInfo(isCa ? grandmaxInfos.ca : grandmaxInfos.com);
    }, [isCa]);

    if (!mounted) {
        return (
            <header className="bg-white shadow-sm sticky top-0 z-50">
                <div className="py-4">
                    <div className="max-w-[1400px] mx-auto px-4 flex items-center justify-between">
                        <div className="text-2xl font-black text-grandmax-dark tracking-tighter">
                            GRAND<span className="text-grandmax-blue">MAX</span><span className="text-xs text-gray-500 ml-1">∞</span>
                        </div>
                        <div className="h-10 w-64 bg-gray-100 rounded-full animate-pulse hidden sm:block"></div>
                        <div className="flex gap-4">
                            <div className="h-10 w-10 bg-gray-100 rounded-full animate-pulse"></div>
                            <div className="h-10 w-10 bg-gray-100 rounded-full animate-pulse"></div>
                        </div>
                    </div>
                </div>
            </header>
        );
    }

    return (
        <header className="bg-white shadow-sm sticky top-0 z-50">
            {/* Mobile Mega Menu Overlay */}
            <MegaMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} isMobile={isMobile} />

            {/* Top Bar - Hidden on Mobile */}
            <div className="border-b border-gray-100 hidden md:block">
                <div className="max-w-[1400px] mx-auto px-4 py-2 flex items-center justify-between text-xs text-gray-500">
                    <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1"><MapPin size={14} /> Livraison à: {info.town}</span>
                        <span>{info.phone}</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href="https://pro.grandmaxinfinity.com" target="_blank">Vendre sur GrandMax</Link>
                        <Link href="https://tmax.grandmaxinfinity.com" target="_blank">Devenir livreur</Link>
                        {isAuthenticated && (
                            <>
                                <Link href="/orders">
                                    <span>Mes Commandes</span>
                                </Link>
                                <Link href="/order/track">
                                    <span>Suivre ma commande</span>
                                </Link>
                            </>
                        )}
                        <Link href="#">Aide</Link>
                    </div>
                </div>
            </div>

            {/* Mobile Search Bar - Visible when toggled */}


            {/* Main Header */}
            <div className="py-2 md:py-4">
                <div className="max-w-[1400px] mx-auto px-4 flex flex-col gap-4">
                    <div className="flex items-center justify-between gap-4 md:gap-8">
                        {/* Mobile Menu & Logo Container */}
                        <div className="flex items-center gap-3">
                            {isMobile && (
                                <button
                                    onClick={() => setIsMenuOpen(true)}
                                    className="p-1 hover:bg-gray-100 rounded-lg lg:hidden"
                                    aria-label="Menu"
                                >
                                    <Menu size={24} className="text-grandmax-dark" />
                                </button>
                            )}
                            <Link href="/" className="flex items-center gap-2">
                                <div className="text-xl md:text-2xl font-black text-grandmax-dark tracking-tighter">
                                    GRAND<span className="text-grandmax-blue">MAX</span><span className="text-grandmax-blue ml-1">∞</span>
                                </div>
                            </Link>
                        </div>

                        {/* Search Bar - Hidden on small mobile, visible on tablet/desktop */}
                        <div className="flex-1 max-w-2xl relative hidden sm:block">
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
                                    placeholder="Rechercher un produit..."
                                    suppressHydrationWarning
                                    className="w-full pl-4 pr-12 py-2 md:py-2.5 bg-gray-100 border-none rounded-full outline-none focus:ring-2 focus:ring-grandmax-blue/20 text-sm"
                                />
                                <button type="submit" className="absolute right-1 top-1 bottom-1 bg-grandmax-blue text-white rounded-full w-8 md:w-10 flex items-center justify-center hover:bg-blue-600 transition">
                                    <Search size={18} />
                                </button>
                            </form>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-3 md:gap-6">
                            {/* Mobile Search Icon */}
                            <button
                                className="sm:hidden p-1 hover:bg-gray-100 rounded-full"
                                aria-label="Search"
                                onClick={() => setIsSearchOpen(!isSearchOpen)}
                            >
                                <Search size={22} className="text-gray-700" />
                            </button>

                            {isAuthenticated ? (
                                <Link href="/account" className="flex items-center space-x-1 hover:text-grandmax-blue">
                                    <User size={20} />
                                    <span className="hidden md:inline text-sm">Compte</span>
                                </Link>
                            ) : (
                                <Link href="/register" className="flex items-center space-x-1 hover:text-grandmax-blue">
                                    <User size={20} />
                                    <span className="hidden md:inline text-sm">S'inscrire / Se connecter</span>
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
                                <span className="hidden md:inline text-xs font-medium mt-1">Panier</span>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Mobile Search Bar - Visible when toggled */}
                {isSearchOpen && (
                    <div className="px-4 pb-2 mt-2 sm:hidden animate-in slide-in-from-top-2 fade-in duration-200">
                        <form onSubmit={(e) => {
                            e.preventDefault();
                            const formData = new FormData(e.currentTarget);
                            const query = formData.get("q") as string;
                            if (query.trim()) {
                                router.push(`/search?q=${encodeURIComponent(query.trim())}`);
                                setIsSearchOpen(false);
                            }
                        }}>
                            <div className="relative">
                                <input
                                    type="text"
                                    name="q"
                                    autoFocus
                                    placeholder="Rechercher un produit..."
                                    className="w-full pl-4 pr-12 py-2 bg-gray-100 border-none rounded-full outline-none focus:ring-2 focus:ring-grandmax-blue/20 text-sm"
                                />
                                <button type="submit" className="absolute right-1 top-1 bottom-1 bg-grandmax-blue text-white rounded-full w-8 flex items-center justify-center hover:bg-blue-600 transition">
                                    <Search size={16} />
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>

            {/* Navigation - Scrollable on mobile/tablet, mega-menu on desktop */}
            <div className="bg-grandmax-dark text-white overflow-hidden">
                <div className="max-w-[1400px] mx-auto px-4">
                    <div className="flex items-center gap-4 md:gap-8 overflow-x-auto py-3 text-sm font-medium scrollbar-hide relative no-scrollbar">
                        <div
                            className="hidden lg:block group"
                        >
                            <div
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="flex items-center gap-2 hover:text-grandmax-blue transition py-2 cursor-pointer no-select"
                            >
                                <Menu size={20} />
                                <span>Toutes les catégories</span>
                            </div>
                        </div>

                        <Link href="/" className={getLinkClass("/")}>Accueil</Link>
                        <Link href="/products/featured" className={getLinkClass("/products/featured")}>Vedette</Link>
                        <Link href="/products/promotions" className={getLinkClass("/products/promotions")}>Promotions</Link>
                        <Link href="/products/new" className={getLinkClass("/products/new")}>Nouveautés</Link>
                        <Link href="/products/bestsellers" className={getLinkClass("/products/bestsellers")}>Meilleures Ventes</Link>
                    </div>
                </div>
            </div>
        </header>
    );
}
