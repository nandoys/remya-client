"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCategories } from '@/lib/context/CategoryContext';
import { ChevronRight, LayoutGrid, Smartphone, Laptop, Watch, Shirt, Utensils, Home, Zap } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
    'electronique': <Smartphone size={32} />,
    'informatique': <Laptop size={32} />,
    'accessoires': <Watch size={32} />,
    'mode': <Shirt size={32} />,
    'alimentation': <Utensils size={32} />,
    'maison': <Home size={32} />,
    'default': <LayoutGrid size={32} />
};

export default function CategorySection() {
    const { categories, isLoading } = useCategories();

    // Limit to top 8 categories for the home page
    const displayCategories = categories.slice(0, 8);

    if (isLoading) {
        return (
            <section className="py-12 bg-white">
                <div className="max-w-[1400px] mx-auto px-4">
                    <div className="h-8 w-48 bg-gray-100 rounded mb-8 animate-pulse"></div>
                    <div className="grid grid-cols-4 md:grid-cols-4 lg:grid-cols-8 gap-4">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className={`flex flex-col items-center ${i >= 4 ? 'hidden sm:flex' : ''}`}>
                                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gray-100 rounded-full animate-pulse mb-3"></div>
                                <div className="h-4 w-16 bg-gray-100 rounded animate-pulse"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    if (categories.length === 0) return null;

    return (
        <section className="py-12 bg-white border-b border-gray-50">
            <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-8 bg-grandmax-blue rounded-full"></div>
                        <h2 className="text-2xl md:text-3xl font-black text-grandmax-dark tracking-tight uppercase">
                            Nos <span className="text-grandmax-blue">Catégories</span>
                        </h2>
                    </div>
                    <Link
                        href="/categories"
                        className="group flex items-center gap-2 text-grandmax-blue font-bold hover:text-grandmax-dark transition-colors"
                    >
                        <span>VOIR TOUT</span>
                        <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                <div className="grid grid-cols-4 md:grid-cols-4 lg:grid-cols-8 gap-6 md:gap-8">
                    {displayCategories.map((category, index) => {
                        const Icon = iconMap[category.slug] || iconMap['default'];

                        return (
                            <Link
                                key={category.id}
                                href={`/products/category/${category.slug}`}
                                className={`flex flex-col items-center group ${index >= 4 ? 'hidden sm:flex' : ''}`}
                            >
                                <div className="relative w-20 h-20 sm:w-24 sm:h-24 mb-4">
                                    {/* Circle background with hover effect */}
                                    <div className="absolute inset-0 bg-gray-50 rounded-full border border-gray-100 group-hover:bg-grandmax-blue/5 group-hover:border-grandmax-blue/20 transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-grandmax-blue/10"></div>

                                    <div className="absolute inset-0 flex items-center justify-center text-grandmax-dark/70 group-hover:text-grandmax-blue transition-colors duration-300">
                                        {category.image ? (
                                            <div className="relative w-3/4 h-3/4">
                                                <Image
                                                    src={category.image}
                                                    alt={category.label}
                                                    fill
                                                    className="object-contain"
                                                />
                                            </div>
                                        ) : (
                                            Icon
                                        )}
                                    </div>
                                </div>
                                <span className="text-xs sm:text-sm font-black text-gray-800 text-center uppercase tracking-wider group-hover:text-grandmax-blue transition-colors">
                                    {category.label}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
