"use client";

import ProductCard from "@/components/product/ProductCard";
import { useCart } from "@/lib/context/CartContext";
import { ALL_PRODUCTS } from "@/lib/constants/products";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import { useCategories } from "@/lib/context/CategoryContext";


export default function SubCategoryPage() {
    const params = useParams();
    const slug = params.slug as string;
    const subslug = params.subslug as string;
    const { addToCart } = useCart();
    const { categories, isLoading, error } = useCategories();

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-grandmax-blue border-t-transparent rounded-full animate-spin"></div>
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

    // Improved product filtering
    const products = ALL_PRODUCTS.filter(p => {
        const pCat = p.category.toLowerCase();
        const pSub = p.subcategory.toLowerCase();
        const cSlug = category.slug.toLowerCase();
        const sSlug = subcategory.slug.toLowerCase();
        const cLabel = category.label.toLowerCase();
        const sLabel = subcategory.label.toLowerCase();

        const matchCat = pCat === slug || pCat === cSlug || cLabel.includes(pCat) || pCat.includes(cSlug);
        const matchSub = pSub === subslug || pSub === sSlug || sLabel.includes(pSub) || pSub.includes(sSlug);

        return matchCat && matchSub;
    });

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

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <ProductCard
                            key={product.id}
                            id={product.id}
                            name={product.name}
                            slug={product.slug}
                            image={product.image}
                            vendor={product.vendor}
                            price={product.price}
                            salePrice={(product as any).salePrice}
                            onAddToCart={() => addToCart(product)}
                        />
                    ))}
                    {products.length === 0 && (
                        <div className="col-span-full py-20 text-center">
                            <p className="text-gray-500 text-lg">Aucun produit trouvé dans cette sous-catégorie pour le moment.</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}

