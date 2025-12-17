"use client";

import { useState } from 'react';
import Link from 'next/link';
import { CATEGORIES, Category } from '@/lib/constants/categories'; // Assume this file exists
import { X, ChevronRight, Menu } from 'lucide-react';

interface MegaMenuProps {
    isOpen: boolean;
    onClose: () => void;
    isMobile: boolean;
}

export default function MegaMenu({ isOpen, onClose, isMobile }: MegaMenuProps) {
    const [hoveredCategory, setHoveredCategory] = useState<Category | null>(CATEGORIES[0]);

    if (!isOpen) return null;

    if (isMobile) {
        return (
            <div className="fixed inset-0 z-50 bg-white overflow-y-auto animate-in slide-in-from-left duration-300">
                <div className="flex justify-between items-center p-4 border-b">
                    <span className="font-bold text-lg">Catégories</span>
                    <button onClick={onClose} className="p-2 bg-gray-100 rounded-full">
                        <X size={24} />
                    </button>
                </div>
                <div className="p-4 space-y-4">
                    {CATEGORIES.map((category) => (
                        <div key={category.id} className="border rounded-lg overflow-hidden">
                            <div className="bg-gray-50 p-3 font-bold flex items-center justify-between">
                                {category.label}
                            </div>
                            <div className="p-3 grid grid-cols-2 gap-3">
                                {category.subcategories.map((sub) => (
                                    <Link
                                        key={sub.id}
                                        href={`/category/${category.id}/${sub.id}`}
                                        className="flex flex-col items-center gap-2 group"
                                        onClick={onClose}
                                    >
                                        <div className="w-16 h-16 bg-gray-100 rounded-full overflow-hidden border group-hover:border-grandmax-blue transition">
                                            <img src={sub.image} alt={sub.label} className="w-full h-full object-cover" />
                                        </div>
                                        <span className="text-xs text-center font-medium text-gray-700 group-hover:text-grandmax-blue">{sub.label}</span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // Desktop
    return (
        <div
            className="absolute top-10 left-0 w-full min-w-[800px] bg-white shadow-xl rounded-lg border border-gray-100 p-0 flex z-50 overflow-hidden"
            onMouseLeave={onClose}
        >
            {/* Left Sidebar: Categories */}
            <div className="w-1/4 bg-gray-50 border-r border-gray-100 overflow-y-auto max-h-[500px]">
                {CATEGORIES.map((category) => (
                    <div
                        key={category.id}
                        className={`p-4 cursor-pointer flex items-center justify-between hover:bg-white hover:text-grandmax-blue transition ${hoveredCategory?.id === category.id ? 'bg-white text-grandmax-blue font-bold border-l-4 border-grandmax-blue' : 'text-gray-700'}`}
                        onMouseEnter={() => setHoveredCategory(category)}
                    >
                        <span>{category.label}</span>
                        <ChevronRight size={16} className={`opacity-0 transition ${hoveredCategory?.id === category.id ? 'opacity-100' : ''}`} />
                    </div>
                ))}
            </div>

            {/* Right Content: Subcategories */}
            <div className="w-3/4 p-6">
                {hoveredCategory && (
                    <div className="animate-in fade-in duration-200">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-2xl font-bold text-gray-900">{hoveredCategory.label}</h3>
                            <Link href={`/category/${hoveredCategory.id}`} className="text-sm text-grandmax-blue hover:underline">
                                Voir tout
                            </Link>
                        </div>

                        <div className="grid grid-cols-3 gap-6">
                            {hoveredCategory.subcategories.map((sub) => (
                                <Link
                                    key={sub.id}
                                    href={`/category/${hoveredCategory.id}/${sub.id}`}
                                    className="flex items-center gap-4 group p-2 rounded-lg hover:bg-gray-50 transition"
                                    onClick={onClose}
                                >
                                    <div className="w-16 h-16 bg-white rounded-lg overflow-hidden border shadow-sm group-hover:border-grandmax-blue group-hover:shadow-md transition">
                                        <img src={sub.image} alt={sub.label} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-800 group-hover:text-grandmax-blue transition">{sub.label}</p>
                                        <p className="text-xs text-gray-500">Explorer</p>
                                    </div>
                                </Link>
                            ))}
                        </div>

                        {/* Featured Image for Category */}
                        <div className="mt-8 rounded-xl overflow-hidden h-40 relative">
                            <img src={hoveredCategory.image} alt={hoveredCategory.label} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center p-8">
                                <div>
                                    <p className="text-white font-bold text-xl mb-2">Collection {hoveredCategory.label}</p>
                                    <button className="bg-white text-black px-4 py-2 rounded-full text-sm font-bold hover:bg-grandmax-blue hover:text-white transition">
                                        Découvrir
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
