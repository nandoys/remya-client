"use client";

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCategories } from '@/lib/context/CategoryContext';
import { LayoutGrid, Smartphone, Laptop, Watch, Shirt, Utensils, Home, ChevronRight } from 'lucide-react';

const iconMap: Record<string, React.ReactNode> = {
    'electronique': <Smartphone size={40} />,
    'informatique': <Laptop size={40} />,
    'accessoires': <Watch size={40} />,
    'mode': <Shirt size={40} />,
    'alimentation': <Utensils size={40} />,
    'maison': <Home size={40} />,
    'default': <LayoutGrid size={40} />
};

export default function CategoriesPage() {
    const { categories, isLoading, error } = useCategories();

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-grandmax-blue"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md">
                    <p className="text-red-500 font-bold mb-4">Erreur lors du chargement des catégories</p>
                    <p className="text-gray-600 mb-6">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="px-6 py-2 bg-grandmax-blue text-white rounded-full font-bold"
                    >
                        Réessayer
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            {/* Header */}
            <section className="bg-grandmax-dark py-16 text-center text-white relative overflow-hidden">
                <div className="absolute top-0 left-0 -mt-24 -ml-24 w-96 h-96 bg-grandmax-blue/10 rounded-full blur-3xl"></div>
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <h1 className="text-4xl md:text-5xl font-black mb-4 uppercase tracking-tighter">
                        TOUTES LES <span className="text-grandmax-blue">CATÉGORIES</span><span className="text-grandmax-blue ml-1 italic">∞</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Explorez notre vaste sélection de produits répartis par thématiques.
                    </p>
                </div>
            </section>

            {/* Categories Grid */}
            <div className="max-w-7xl mx-auto px-4 mt-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {categories.map((category) => {
                        const Icon = iconMap[category.slug] || iconMap['default'];

                        return (
                            <div key={category.id} className="bg-white rounded-[2rem] shadow-sm border border-gray-100 overflow-hidden group hover:shadow-xl transition-all duration-300">
                                <Link href={`/category/${category.slug}`}>
                                    <div className="p-8 border-b border-gray-50 flex items-center justify-between group-hover:bg-gray-50 transition-colors">
                                        <div className="flex items-center gap-5">
                                            <div className="w-16 h-16 bg-grandmax-blue/5 rounded-2xl flex items-center justify-center text-grandmax-blue group-hover:scale-110 transition-transform">
                                                {category.image ? (
                                                    <div className="relative w-10 h-10">
                                                        <Image src={category.image} alt={category.label} fill className="object-contain" />
                                                    </div>
                                                ) : (
                                                    Icon
                                                )}
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-black text-gray-900 group-hover:text-grandmax-blue transition-colors uppercase tracking-tight">
                                                    {category.label}
                                                </h3>
                                                <p className="text-xs font-bold text-gray-400">
                                                    {category.subcategories?.length || 0} SOUS-CATÉGORIES
                                                </p>
                                            </div>
                                        </div>
                                        <ChevronRight className="text-gray-300 group-hover:text-grandmax-blue group-hover:translate-x-1 transition-all" />
                                    </div>
                                </Link>

                                {category.subcategories && category.subcategories.length > 0 && (
                                    <div className="p-6 bg-gray-50/30">
                                        <ul className="grid grid-cols-2 gap-3">
                                            {category.subcategories.slice(0, 4).map(sub => (
                                                <li key={sub.id}>
                                                    <Link
                                                        href={`/category/${category.slug}/${sub.slug}`}
                                                        className="text-sm font-bold text-gray-600 hover:text-grandmax-blue flex items-center gap-2"
                                                    >
                                                        <div className="w-1 h-1 rounded-full bg-grandmax-blue/40"></div>
                                                        {sub.label}
                                                    </Link>
                                                </li>
                                            ))}
                                            {category.subcategories.length > 4 && (
                                                <li className="text-xs font-black text-grandmax-blue uppercase tracking-widest mt-2">
                                                    <Link href={`/category/${category.slug}`}>
                                                        +{category.subcategories.length - 4} AUTRES
                                                    </Link>
                                                </li>
                                            )}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* CTA Section */}
            <section className="mt-20 max-w-4xl mx-auto px-4 text-center">
                <div className="p-12 rounded-[3rem] bg-grandmax-blue text-white shadow-2xl shadow-grandmax-blue/20">
                    <h2 className="text-3xl font-black mb-6 uppercase tracking-tight">Ne trouvez-vous pas ce que vous cherchez ?</h2>
                    <p className="text-blue-100 mb-10 text-lg">
                        Notre catalogue s'enrichit chaque jour de nouveaux produits innovants.
                    </p>
                    <Link href="/store" className="inline-block px-10 py-4 bg-white text-grandmax-blue font-black rounded-2xl hover:bg-gray-100 transition shadow-lg">
                        DÉCOUVRIR LA BOUTIQUE
                    </Link>
                </div>
            </section>
        </div>
    );
}
