"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ChevronRight, Filter, LayoutGrid, List, Search, SlidersHorizontal, X } from "lucide-react";
import { useCategories } from "@/lib/context/CategoryContext";
import { getProducts, getProductsByCategory } from "@/lib/api";
import { Product } from "@/types/product";
import ProductCard from "@/components/product/ProductCard";
import Pagination from "@/components/ui/Pagination";
import Image from "next/image";

export default function StorePage() {
    const { categories, isLoading: categoriesLoading } = useCategories();
    const [products, setProducts] = useState<Product[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const perPage = 16;

    useEffect(() => {
        const fetchStoreData = async () => {
            setIsLoading(true);
            try {
                let response;
                if (selectedCategory) {
                    response = await getProductsByCategory(selectedCategory, currentPage, perPage);
                } else {
                    response = await getProducts(currentPage, perPage);
                }

                if (response.success) {
                    setProducts(response.data.products);
                    setTotalPages(response.data.meta.totalPage);
                }
            } catch (err) {
                console.error("Error fetching store data:", err);
            } finally {
                setIsLoading(false);
            }
        };

        fetchStoreData();
        // Scroll to top when page changes
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, [currentPage, selectedCategory]);

    const handleCategorySelect = (categorySlug: string | null) => {
        setSelectedCategory(categorySlug);
        setCurrentPage(1); // Reset to first page when changing category
        setIsFilterOpen(false); // Close mobile filter drawer
    };

    return (
        <div className="bg-white min-h-screen">
            {/* Store Hero */}
            <div className="relative h-64 md:h-80 w-full overflow-hidden bg-grandmax-dark">
                {/* Background Decor */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-grandmax-blue/10 rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px]"></div>
                </div>

                <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
                    <div className="text-center relative z-10">
                        <h1 className="text-4xl md:text-6xl font-black text-white mb-4 uppercase tracking-tighter italic">
                            Boutique<span className="text-grandmax-blue">.</span>
                        </h1>
                        <p className="text-blue-100/70 max-w-xl mx-auto text-lg font-medium tracking-wide">
                            Découvrez l'ensemble de notre univers technologique.
                        </p>
                    </div>
                </div>
            </div>

            {/* Main Store Content */}
            <main className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="flex flex-col lg:flex-row gap-12">

                    {/* PC Sidebar - Categories */}
                    <aside className="hidden lg:block w-72 flex-shrink-0">
                        <div className="sticky top-24">
                            <h3 className="text-sm font-black text-grandmax-dark uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
                                <Filter size={16} className="text-grandmax-blue" />
                                Catégories
                            </h3>

                            <div className="space-y-2">
                                <button
                                    onClick={() => handleCategorySelect(null)}
                                    className={`w-full text-left px-4 py-3 rounded-xl font-bold transition-all ${selectedCategory === null
                                            ? "bg-grandmax-dark text-white shadow-lg"
                                            : "text-gray-500 hover:bg-gray-50 hover:text-grandmax-dark"
                                        }`}
                                >
                                    Tous les produits
                                </button>

                                {categoriesLoading ? (
                                    <div className="space-y-2 mt-4">
                                        {[...Array(6)].map((_, i) => (
                                            <div key={i} className="h-10 bg-gray-100 rounded-xl animate-pulse"></div>
                                        ))}
                                    </div>
                                ) : (
                                    categories.map((cat) => (
                                        <button
                                            key={cat.id}
                                            onClick={() => handleCategorySelect(cat.slug)}
                                            className={`w-full text-left px-4 py-3 rounded-xl font-bold transition-all flex items-center justify-between group ${selectedCategory === cat.slug
                                                    ? "bg-grandmax-dark text-white shadow-lg shadow-gray-200"
                                                    : "text-gray-500 hover:bg-gray-50 hover:text-grandmax-dark"
                                                }`}
                                        >
                                            {cat.label}
                                            <ChevronRight size={14} className={`transition-transform ${selectedCategory === cat.slug ? "translate-x-1" : "opacity-0 group-hover:opacity-100"}`} />
                                        </button>
                                    ))
                                )}
                            </div>
                        </div>
                    </aside>

                    {/* Mobile Filter Toggle */}
                    <div className="lg:hidden flex items-center justify-between bg-gray-50 p-4 rounded-2xl mb-4">
                        <span className="text-sm font-black text-grandmax-dark uppercase tracking-wider">
                            {selectedCategory ? categories.find(c => c.slug === selectedCategory)?.label : "Tous les produits"}
                        </span>
                        <button
                            onClick={() => setIsFilterOpen(true)}
                            className="flex items-center gap-2 px-4 py-2 bg-grandmax-dark text-white rounded-xl text-xs font-bold uppercase tracking-widest transition-transform active:scale-95"
                        >
                            <SlidersHorizontal size={14} /> Filtres
                        </button>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1">
                        {/* Toolbar */}
                        <div className="flex items-center justify-between mb-8 pb-6 border-b border-gray-100">
                            <p className="text-sm font-medium text-gray-500 italic">
                                {isLoading ? "Chargement..." : `${products.length} produits affichés`}
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="hidden sm:flex items-center bg-gray-50 p-1 rounded-lg">
                                    <button className="p-1.5 bg-white text-grandmax-dark rounded-md shadow-sm"><LayoutGrid size={18} /></button>
                                    <button className="p-1.5 text-gray-400 hover:text-gray-600"><List size={18} /></button>
                                </div>
                            </div>
                        </div>

                        {/* Grid */}
                        {isLoading ? (
                            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                                {[...Array(8)].map((_, i) => (
                                    <div key={i} className="aspect-[3/4] bg-gray-50 rounded-2xl animate-pulse"></div>
                                ))}
                            </div>
                        ) : products.length > 0 ? (
                            <>
                                <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {products.map((product) => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>

                                {/* Pagination */}
                                <div className="mt-16">
                                    <Pagination
                                        currentPage={currentPage}
                                        totalPages={totalPages}
                                        onPageChange={setCurrentPage}
                                    />
                                </div>
                            </>
                        ) : (
                            <div className="py-24 text-center">
                                <div className="mb-4 inline-flex items-center justify-center w-20 h-20 bg-gray-50 rounded-3xl">
                                    <Search size={32} className="text-gray-300" />
                                </div>
                                <h2 className="text-xl font-black text-grandmax-dark uppercase tracking-tight">Aucun résultat</h2>
                                <p className="text-gray-500 mt-2">Désolé, nous n'avons trouvé aucun produit pour cette sélection.</p>
                                <button
                                    onClick={() => handleCategorySelect(null)}
                                    className="mt-6 text-grandmax-blue font-bold uppercase text-sm hover:underline"
                                >
                                    Voir tout les produits
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Mobile Filter Drawer Overlay */}
            {isFilterOpen && (
                <div className="fixed inset-0 z-[100] lg:hidden">
                    <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsFilterOpen(false)}></div>
                    <div className="absolute right-0 top-0 bottom-0 w-[85%] max-w-sm bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-300">
                        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
                            <h3 className="text-lg font-black text-grandmax-dark uppercase tracking-tighter">Catégories</h3>
                            <button onClick={() => setIsFilterOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-3">
                            <button
                                onClick={() => handleCategorySelect(null)}
                                className={`w-full text-left px-5 py-4 rounded-2xl font-black transition-all ${selectedCategory === null
                                        ? "bg-grandmax-dark text-white"
                                        : "bg-gray-50 text-gray-500"
                                    }`}
                            >
                                TOUS LES PRODUITS
                            </button>

                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    onClick={() => handleCategorySelect(cat.slug)}
                                    className={`w-full text-left px-5 py-4 rounded-2xl font-black transition-all ${selectedCategory === cat.slug
                                            ? "bg-grandmax-dark text-white shadow-lg shadow-grandmax-dark/20"
                                            : "bg-gray-50 text-gray-500"
                                        }`}
                                >
                                    {cat.label.toUpperCase()}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
