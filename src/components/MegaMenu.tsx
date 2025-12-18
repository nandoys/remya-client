"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Category } from '@/lib/constants/categories'; // Assume this file exists
import { X, ChevronRight, Menu } from 'lucide-react';
import { useCategories } from '@/lib/context/CategoryContext';

interface MegaMenuProps {
    isOpen: boolean;
    onClose: () => void;
    isMobile: boolean;
}

export default function MegaMenu({ isOpen, onClose, isMobile }: MegaMenuProps) {
    const { categories, isLoading } = useCategories();
    const [hoveredCategory, setHoveredCategory] = useState<Category | null>(null);

    // Initial value for hoveredCategory
    useEffect(() => {
        if (categories.length > 0 && !hoveredCategory) {
            setHoveredCategory(categories[0]);
        }
    }, [categories, hoveredCategory]);

    if (!isOpen) return null;

    if (isLoading) {
        return (
            <div className={`fixed lg:absolute ${isMobile ? 'inset-0' : 'top-10 left-0 w-full min-w-[800px] h-[500px]'} z-50 bg-white flex items-center justify-center`}>
                <div className="flex flex-col items-center gap-4">
                    <div className="w-10 h-10 border-4 border-grandmax-blue border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-gray-500 font-medium">Chargement des catégories...</p>
                </div>
            </div>
        );
    }

    if (isMobile) {
        return (
            <div className="fixed inset-0 z-50 bg-white overflow-y-auto animate-in slide-in-from-left duration-300">
                <div className="flex justify-between items-center p-4 border-b">
                    <span className="font-bold text-lg">Catégories</span>
                    <button onClick={onClose} className="p-2 bg-gray-100 rounded-full">
                        <X size={24} />
                    </button>
                </div>
                <div className="p-4 space-y-6">
                    {/* Main Links for Mobile */}
                    <div className="grid grid-cols-2 gap-3 pb-4 border-b">
                        <Link
                            href="/"
                            onClick={onClose}
                            className="flex items-center justify-center p-3 bg-gray-50 rounded-lg font-medium text-sm hover:text-grandmax-blue active:bg-gray-100 transition"
                        >
                            Accueil
                        </Link>
                        <Link
                            href="/order/track"
                            onClick={onClose}
                            className="flex items-center justify-center p-3 bg-gray-50 rounded-lg font-medium text-sm hover:text-grandmax-blue active:bg-gray-100 transition"
                        >
                            Mes Commandes
                        </Link>
                    </div>

                    {/* Categories */}
                    <div className="space-y-4">
                        <h3 className="font-bold text-gray-900 px-1">Rayons</h3>
                        {categories.map((category) => (
                            <div key={category.id} className="border border-gray-100 rounded-xl overflow-hidden shadow-sm">
                                <div className="bg-gray-50/50 p-3 font-bold text-gray-800 flex items-center justify-between border-b border-gray-100">
                                    {category.label}
                                </div>
                                <div className="p-4 grid grid-cols-2 gap-4">
                                    {category.subcategories.map((sub) => (
                                        <Link
                                            key={sub.id}
                                            href={`/category/${category.slug}/${sub.slug}`}
                                            className="flex flex-col items-center gap-2 group"
                                            onClick={onClose}
                                        >
                                            <div className="w-20 h-20 flex-shrink-0 bg-white rounded-2xl overflow-hidden border border-gray-100 group-hover:border-grandmax-blue transition-all shadow-sm group-active:scale-95">
                                                {sub.image ? (
                                                    <Image
                                                        src={sub.image}
                                                        alt={sub.label}
                                                        width={80}
                                                        height={80}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                                                        <span className="text-[10px] text-gray-400">GMI</span>
                                                    </div>
                                                )}
                                            </div>
                                            <span className="text-xs text-center font-semibold text-gray-600 group-hover:text-grandmax-blue">{sub.label}</span>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    // Desktop
    return (
        <>
            {/* Backdrop for Desktop to close on click outside */}
            <div
                className="fixed inset-0 z-40 bg-black/5"
                onClick={onClose}
            ></div>

            <div
                className="absolute top-10 left-0 w-full min-w-[800px] bg-white shadow-2xl rounded-xl border border-gray-100 p-0 flex z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Left Sidebar: Categories */}
                <div className="w-1/4 bg-gray-50 border-r border-gray-100 overflow-y-auto max-h-[500px]">
                    {categories.map((category) => (
                        <div
                            key={category.id}
                            className={`px-4 py-4 cursor-pointer flex items-center justify-between transition-colors duration-200 ${hoveredCategory?.id === category.id ? 'bg-white text-grandmax-blue font-bold border-l-4 border-grandmax-blue' : 'bg-gray-50 text-gray-700 hover:bg-white hover:text-grandmax-blue'}`}
                            onMouseEnter={() => setHoveredCategory(category)}
                        >
                            <span>{category.label}</span>
                            <ChevronRight size={16} className={`opacity-0 transition-opacity ${hoveredCategory?.id === category.id ? 'opacity-100' : ''}`} />
                        </div>
                    ))}
                </div>

                {/* Right Content: Subcategories */}
                <div className="w-3/4 p-6 overflow-y-auto max-h-[500px]">
                    {hoveredCategory && (
                        <div className="animate-in fade-in duration-200">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-2xl font-bold text-gray-900">{hoveredCategory.label}</h3>
                                <Link href={`/category/${hoveredCategory.slug}`} className="text-sm text-grandmax-blue hover:underline">
                                    Voir tout
                                </Link>
                            </div>

                            <div className="grid grid-cols-3 gap-6">
                                {hoveredCategory.subcategories.map((sub) => (
                                    <Link
                                        key={sub.id}
                                        href={`/category/${hoveredCategory.slug}/${sub.slug}`}
                                        className="flex items-center gap-4 group p-2 rounded-lg hover:bg-gray-50 transition"
                                        onClick={onClose}
                                    >
                                        <div className="w-16 h-16 flex-shrink-0 bg-white rounded-lg overflow-hidden border shadow-sm group-hover:border-grandmax-blue group-hover:shadow-md transition">
                                            {sub.image ? (
                                                <Image
                                                    src={sub.image}
                                                    alt={sub.label}
                                                    width={64}
                                                    height={64}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                                                    <span className="text-[10px] text-gray-400">GMI</span>
                                                </div>
                                            )}
                                        </div>
                                        <div>
                                            <p className="font-bold text-gray-800 group-hover:text-grandmax-blue transition">{sub.label}</p>
                                            <p className="text-xs text-gray-500">Explorer</p>
                                        </div>
                                    </Link>
                                ))}
                            </div>


                            {/* Featured Image for Category */}
                            {hoveredCategory.image && (
                                <div className="mt-8 rounded-xl overflow-hidden h-40 relative">
                                    <img src={hoveredCategory.image} alt={hoveredCategory.label} className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center p-8">
                                        <div>
                                            <p className="text-white font-bold text-xl mb-2">Collection {hoveredCategory.label}</p>
                                            <Link
                                                href={`/category/${hoveredCategory.slug}`}
                                                className="bg-white text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-grandmax-blue hover:text-white transition inline-block"
                                                onClick={onClose}
                                            >
                                                Découvrir
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

