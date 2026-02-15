"use client";

import { useState, useEffect } from "react";
import ProductCard from "@/components/product/ProductCard";
import Link from "next/link";
import { useCategories } from "@/lib/context/CategoryContext";
import { notFound, useParams } from "next/navigation";
import Image from "next/image";
import { getProductsBySubCategory } from "@/lib/api";
import { Product } from "@/types/product";
import { Meta } from "@/types/common";
import Pagination from "@/components/ui/Pagination";

export default function SubCategoryPage() {
    const params = useParams();
    const slug = params.slug as string;
    const subslug = params.subslug as string;
    const { categories, isLoading: categoriesLoading, error } = useCategories();

    const [products, setProducts] = useState<Product[]>([]);
    const [meta, setMeta] = useState<Meta>({ page: 1, perPage: 16, total: 0, totalPage: 0 });
    const [isLoading, setIsLoading] = useState(true);
    const [page, setPage] = useState(1);

    useEffect(() => {
        const fetchProducts = async () => {
            setIsLoading(true);
            try {
                const response = await getProductsBySubCategory(subslug, page, 16);
                if (response.success) {
                    setProducts(response.data.products);
                    setMeta(response.data.meta);
                }
            } catch (err) {
                console.error("Error fetching subcategory products:", err);
            } finally {
                setIsLoading(false);
            }
        };
        fetchProducts();
    }, [subslug, page]);

    if (categoriesLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-grandmax-blue"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="text-center px-4">
                    <h2 className="text-xl font-bold text-grandmax-red mb-2">Erreur de chargement</h2>
                    <p className="text-gray-500 mb-6">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="bg-grandmax-blue text-white px-6 py-2 rounded-full font-bold hover:bg-blue-600 transition"
                    >
                        Réessayer
                    </button>
                </div>
            </div>
        );
    }

    const category = categories.find(c => c.slug === slug || c.id.toString() === slug);
    const subcategory = category?.subcategories?.find(s => s.slug === subslug || s.id.toString() === subslug);

    if (!category || !subcategory) {
        return notFound();
    }

    const handlePageChange = (newPage: number) => {
        setPage(newPage);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="bg-white min-h-screen">
            {/* Hero Category */}
            <div className="relative h-64 md:h-80 w-full overflow-hidden bg-gray-200">
                {subcategory.image ? (
                    <Image
                        src={subcategory.image}
                        alt={subcategory.label}
                        fill
                        className="object-cover"
                        priority
                    />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400">
                        Image non disponible
                    </div>
                )}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="text-center text-white">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">{subcategory.label}</h1>
                        <p className="text-lg opacity-90">Découvrez nos produits {subcategory.label.toLowerCase()}</p>
                    </div>
                </div>
            </div>

            <main className="max-w-[1400px] mx-auto px-4 py-8">
                {isLoading ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="bg-gray-100 rounded-lg animate-pulse aspect-[3/4]"></div>
                        ))}
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {products.map((product) => (
                                <ProductCard
                                    key={product.id}
                                    product={product}
                                />
                            ))}
                            {products.length === 0 && (
                                <div className="col-span-full py-6 text-center">
                                    <div className="py-6 text-center">
                                        <div className="mb-8 inline-flex items-center justify-center w-32 h-32 bg-gray-50 rounded-[3rem] border border-gray-100 shadow-inner relative">
                                            <span className="text-6xl filter grayscale opacity-50">🛍️</span>
                                            <div className="absolute -top-2 -right-2 w-10 h-10 bg-grandmax-blue rounded-full flex items-center justify-center border-4 border-white">
                                                <span className="text-white text-xl font-bold">!</span>
                                            </div>
                                        </div>
                                        <h2 className="text-3xl font-black text-grandmax-dark mb-4 uppercase tracking-tight">Oups ! C'est vide.</h2>
                                        <p className="text-gray-500 max-w-md mx-auto mb-10 text-lg">
                                            Nous n'avons trouvé aucun produit disponible dans la catégorie <strong>{subcategory.label}</strong> pour le moment. Nous en rajoutons prochainement !
                                        </p>
                                        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                                            <Link href="/store" className="px-10 py-4 bg-grandmax-blue text-white font-black rounded-2xl shadow-xl shadow-grandmax-blue/20 hover:-translate-y-1 transition-transform uppercase tracking-wider text-sm text-center">
                                                Voir la boutique
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        <Pagination
                            currentPage={meta.page}
                            totalPages={meta.totalPage}
                            onPageChange={handlePageChange}
                            className="mt-12"
                        />

                        {/* Explore More Categories */}
                        <section className="bg-gray-50 py-24 mt-12 border-t border-gray-100">
                            <div className="max-w-7xl mx-auto px-4 text-center">
                                <h3 className="text-3xl font-black text-grandmax-dark mb-12 uppercase tracking-tighter">Continuer <span className="text-grandmax-blue">l'exploration</span></h3>
                                <Link href={`/category/${category.slug}`} className="px-12 py-5 bg-white border-2 border-grandmax-dark text-grandmax-dark font-black rounded-[2rem] hover:bg-grandmax-dark hover:text-white transition-all duration-300 shadow-xl shadow-gray-200 uppercase tracking-widest text-sm">
                                    VOIR LA CATÉGORIE {category.label}
                                </Link>
                            </div>
                        </section>
                    </>
                )}
            </main>
        </div>
    );
}
