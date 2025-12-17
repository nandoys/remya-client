"use client";

import ProductCard from "@/components/product/ProductCard";
import { useCart } from "@/lib/context/CartContext";
import { ALL_PRODUCTS } from "@/lib/constants/products";
import { CATEGORIES } from "@/lib/constants/categories";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Image from "next/image";

export default function SubCategoryPage() {
    const params = useParams();
    const slug = params.slug as string;
    const subslug = params.subslug as string;
    const { addToCart } = useCart();

    const category = CATEGORIES.find(c => c.id === slug);
    const subcategory = category?.subcategories.find(s => s.id === subslug);

    if (!category || !subcategory) {
        return notFound();
    }

    const products = ALL_PRODUCTS.filter(p => p.category === slug && p.subcategory === subslug);

    return (
        <div className="bg-white min-h-screen">
            {/* Breadcrumb */}
            <div className="bg-gray-50 border-b">
                <div className="max-w-[1400px] mx-auto px-4 py-3 text-sm text-gray-500 flex items-center gap-2">
                    <Link href="/" className="hover:text-grandmax-blue">Accueil</Link>
                    <ChevronRight size={14} />
                    <Link href={`/category/${category.id}`} className="hover:text-grandmax-blue">{category.label}</Link>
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
                            title={product.title}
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
