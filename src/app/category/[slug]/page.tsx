"use client";

import { useState, useEffect } from "react";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCategories } from "@/lib/context/CategoryContext";
import SubCategorySection from "@/components/product/SubCategorySection";
import { getProductsByCategory } from "@/lib/api";
import { Product } from "@/types/product";
import ProductCard from "@/components/product/ProductCard";

export default function CategoryPage() {
    const params = useParams();
    const slug = params.slug as string;
    const { categories, isLoading: categoriesLoading } = useCategories();

    const [products, setProducts] = useState<Product[]>([]);
    const [totalProducts, setTotalProducts] = useState<number | null>(null);
    const [isLoadingProducts, setIsLoadingProducts] = useState(true);

    useEffect(() => {
        const checkProducts = async () => {
            setIsLoadingProducts(true);
            try {
                // We just need to check if there are any products in this category
                const response = await getProductsByCategory(slug, 1, 16);
                if (response.success) {
                    setProducts(response.data.products);
                    setTotalProducts(response.data.meta.total);
                }
            } catch (err) {
                console.error("Error checking products:", err);
                setTotalProducts(0);
            } finally {
                setIsLoadingProducts(false);
            }
        };
        checkProducts();
    }, [slug]);

    if (categoriesLoading || isLoadingProducts) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-grandmax-blue"></div>
            </div>
        );
    }

    const category = categories.find(c => c.slug === slug || c.id.toString() === slug);

    if (!category) {
        return notFound();
    }

    const hasSubcategories = category.subcategories && category.subcategories.length > 0;
    const isEmpty = totalProducts === 0;

    return (
        <div className="bg-white min-h-screen">
            {/* Minimalist Hero Category */}
            <div className="relative h-72 md:h-96 w-full overflow-hidden bg-grandmax-dark">
                {category.image && (
                    <Image
                        src={category.image}
                        alt={category.label}
                        fill
                        className="object-cover opacity-60 mix-blend-overlay"
                        priority
                    />
                )}

                {/* Background Decor */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-grandmax-blue/20 rounded-full blur-[120px]"></div>
                    <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px]"></div>
                </div>

                <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
                    <div className="text-center relative z-10">
                        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 uppercase tracking-tighter italic">
                            {category.label}<span className="text-grandmax-blue">.</span>
                        </h1>
                        <p className="text-blue-100/70 max-w-xl mx-auto text-lg md:text-xl font-medium tracking-wide">
                            Explorez le meilleur de la technologie dans notre univers {category.label.toLowerCase()}.
                        </p>
                    </div>
                </div>
            </div>

            {/* Breadcrumb with Premium feel */}
            <div className="bg-gray-50/50 backdrop-blur-md sticky top-0 z-30 border-b border-gray-100">
                <div className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-3 text-xs md:text-sm font-bold uppercase tracking-widest">
                    <Link href="/" className="text-gray-400 hover:text-grandmax-blue transition-colors">Accueil</Link>
                    <ChevronRight size={14} className="text-gray-300" />
                    <span className="text-grandmax-dark underline decoration-grandmax-blue decoration-2 underline-offset-4">{category.label}</span>
                </div>
            </div>

            <main className="max-w-[1500px] mx-auto px-4 sm:px-6 lg:px-8 py-10">
                {isEmpty ? (
                    <div className="py-6 text-center">
                        <div className="mb-8 inline-flex items-center justify-center w-32 h-32 bg-gray-50 rounded-[3rem] border border-gray-100 shadow-inner relative">
                            <span className="text-6xl filter grayscale opacity-50">🛍️</span>
                            <div className="absolute -top-2 -right-2 w-10 h-10 bg-grandmax-blue rounded-full flex items-center justify-center border-4 border-white">
                                <span className="text-white text-xl font-bold">!</span>
                            </div>
                        </div>
                        <h2 className="text-3xl font-black text-grandmax-dark mb-4 uppercase tracking-tight">Oups ! C'est vide.</h2>
                        <p className="text-gray-500 max-w-md mx-auto mb-10 text-lg">
                            Nous n'avons trouvé aucun produit disponible dans la catégorie <strong>{category.label}</strong> pour le moment. Nous en rajoutons prochainement !
                        </p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                            <Link href="/store" className="px-10 py-4 bg-grandmax-blue text-white font-black rounded-2xl shadow-xl shadow-grandmax-blue/20 hover:-translate-y-1 transition-transform uppercase tracking-wider text-sm text-center">
                                Voir la boutique
                            </Link>
                        </div>
                    </div>
                ) : hasSubcategories ? (
                    <div className="space-y-24">
                        {category.subcategories!.map((sub) => (
                            <SubCategorySection
                                key={sub.id}
                                categorySlug={category.slug}
                                subcategory={sub}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {products.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </main>

            {/* Explore More Categories */}
            <section className="bg-gray-50 py-24 mt-12 border-t border-gray-100">
                <div className="max-w-7xl mx-auto px-4 text-center">
                    <h3 className="text-3xl font-black text-grandmax-dark mb-12 uppercase tracking-tighter">Continuer <span className="text-grandmax-blue">l'exploration</span></h3>
                    <Link href="/categories" className="px-12 py-5 bg-white border-2 border-grandmax-dark text-grandmax-dark font-black rounded-[2rem] hover:bg-grandmax-dark hover:text-white transition-all duration-300 shadow-xl shadow-gray-200 uppercase tracking-widest text-sm">
                        VOIR TOUTES LES CATÉGORIES
                    </Link>
                </div>
            </section>
        </div>
    );
}
