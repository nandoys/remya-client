"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight } from 'lucide-react';
import { getProductsBySubCategory } from '@/lib/api';
import { Product, SubCategory } from '@/types/product';
import ProductCard from '@/components/product/ProductCard';

interface SubCategorySectionProps {
    categorySlug: string;
    subcategory: SubCategory;
}

export default function SubCategorySection({ categorySlug, subcategory }: SubCategorySectionProps) {
    const [products, setProducts] = useState<Product[]>([]);
    const [totalProducts, setTotalProducts] = useState(0);
    const [isLoading, setIsLoading] = useState(false);
    const [hasLoaded, setHasLoaded] = useState(false);
    const sectionRef = React.useRef<HTMLElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !hasLoaded && !isLoading) {
                fetchProducts();
            }
        }, {
            rootMargin: '200px 0px', // Start loading 200px before reaching viewport
            threshold: 0.01
        });

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, [hasLoaded, isLoading]);

    const fetchProducts = async () => {
        setIsLoading(true);
        try {
            // Fetch first 4 products for the preview
            const response = await getProductsBySubCategory(subcategory.slug, 1, 4);
            if (response.success) {
                setProducts(response.data.products);
                setTotalProducts(response.data.meta.total);
                setHasLoaded(true);
            }
        } catch (err) {
            console.error(`Error fetching products for subcategory ${subcategory.slug}:`, err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section ref={sectionRef} className="mb-16 last:mb-0 min-h-[300px]">
            {/* Subcategory Header */}
            <div className="group relative h-48 md:h-64 rounded-3xl overflow-hidden mb-8 shadow-lg shadow-gray-200/50">
                {subcategory.image ? (
                    <Image
                        src={subcategory.image}
                        alt={subcategory.label}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200"></div>
                )}

                {/* Overlay with glassmorphism feel */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent flex items-center px-8 md:px-12">
                    <div className="max-w-lg">
                        <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter mb-4">
                            {subcategory.label}
                        </h3>
                        {(!hasLoaded || totalProducts > 0) && (
                            <Link
                                href={`/category/${categorySlug}/${subcategory.slug}`}
                                className="inline-flex items-center gap-2 px-6 py-2.5 bg-white text-grandmax-dark font-black rounded-xl hover:bg-grandmax-blue hover:text-white transition-all transform hover:-translate-y-1 text-sm uppercase tracking-widest"
                            >
                                DÉCOUVRIR <ChevronRight size={16} />
                            </Link>
                        )}
                    </div>
                </div>
            </div>

            {/* Products Grid or Empty State */}
            {isLoading ? (
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="bg-gray-100 rounded-2xl animate-pulse aspect-[3/4]"></div>
                    ))}
                </div>
            ) : hasLoaded && totalProducts === 0 ? (
                <div className="bg-gray-50/50 border border-dashed border-gray-200 rounded-3xl p-12 text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-sm mb-4">
                        <span className="text-3xl">🔜</span>
                    </div>
                    <h4 className="text-lg font-black text-grandmax-dark uppercase tracking-tight mb-2">Bientôt disponible</h4>
                    <p className="text-gray-500 max-w-sm mx-auto">
                        Les produits pour <strong>{subcategory.label}</strong> ne sont pas encore disponibles pour le moment et le seront très bientôt. Restez branchés !
                    </p>
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>

                    {/* View All / More Products Indicator */}
                    {totalProducts > 0 && (
                        <div className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-6 p-6 bg-gray-50/50 rounded-3xl border border-gray-100">
                            <p className="text-gray-500 font-medium">
                                {totalProducts > 4 ? (
                                    <>
                                        Affichage de <span className="text-grandmax-dark font-black">4</span> sur <span className="text-grandmax-dark font-black">{totalProducts}</span> produits disponibles.
                                    </>
                                ) : (
                                    <>
                                        Tous les produits (<span className="text-grandmax-dark font-black">{totalProducts}</span>) sont affichés.
                                    </>
                                )}
                            </p>
                            <Link
                                href={`/category/${categorySlug}/${subcategory.slug}`}
                                className="w-full sm:w-auto px-8 py-3 bg-white border-2 border-grandmax-dark text-grandmax-dark font-black rounded-2xl hover:bg-grandmax-dark hover:text-white transition-all text-center uppercase tracking-widest text-xs"
                            >
                                VOIR TOUT LES PRODUITS
                            </Link>
                        </div>
                    )}
                </>
            )}
        </section>
    );
}
