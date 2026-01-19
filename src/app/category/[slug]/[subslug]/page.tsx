"use client";

import { useState, useEffect } from "react";
import ProductCard from "@/components/product/ProductCard";
import Link from "next/link";
import { useCart } from "@/lib/context/CartContext";
import { useCategories } from "@/lib/context/CategoryContext";
import { notFound, useParams } from "next/navigation";
import { ChevronRight, Loader2 } from "lucide-react";
import Image from "next/image";
import { getProductsBySubCategory } from "@/lib/api";
import { Product } from "@/types/product";
import { Meta } from "@/types/common";
import Pagination from "@/components/ui/Pagination";

export default function SubCategoryPage() {
    const params = useParams();
    const slug = params.slug as string;
    const subslug = params.subslug as string;
    const { addToCart } = useCart();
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
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-12 h-12 text-grandmax-blue animate-spin" />
                    <p className="text-gray-500 font-medium">Chargement...</p>
                </div>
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
            {/* Breadcrumb */}
            <div className="bg-gray-50 border-b">
                <div className="max-w-[1400px] mx-auto px-4 py-3 text-sm text-gray-500 flex items-center gap-2">
                    <Link href="/" className="hover:text-grandmax-blue">Accueil</Link>
                    <ChevronRight size={14} />
                    <Link href={`/category/${category.slug}`} className="hover:text-grandmax-blue">{category.label}</Link>
                    <ChevronRight size={14} />
                    <span className="text-gray-900 font-medium">{subcategory.label}</span>
                </div>
            </div>

            <main className="max-w-[1400px] mx-auto px-4 py-8">
                <div className="flex items-end justify-between mb-8">
                    <div>
                        <h1 className="text-3xl font-bold text-grandmax-dark mb-2">{subcategory.label}</h1>
                        <p className="text-gray-500">
                            Découvrez notre sélection de {subcategory.label.toLowerCase()} dans la catégorie {category.label.toLowerCase()}.
                        </p>
                    </div>
                </div>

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
                                <div className="col-span-full py-20 text-center">
                                    <p className="text-gray-500 text-lg">Aucun produit trouvé dans cette sous-catégorie pour le moment.</p>
                                </div>
                            )}
                        </div>

                        <Pagination
                            currentPage={meta.page}
                            totalPages={meta.totalPage}
                            onPageChange={handlePageChange}
                            className="mt-12"
                        />
                    </>
                )}
            </main>
        </div>
    );
}
