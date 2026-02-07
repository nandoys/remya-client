"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ProductGallery from "@/components/product/ProductGallery";
import ProductInfo from "@/components/product/ProductInfo";
import SimilarProducts from "@/components/product/SimilarProducts";
import { ChevronRight, Loader2 } from "lucide-react";
import { getProductBySlug } from "@/lib/api";
import { notFound, useParams } from "next/navigation";
import { Product } from "@/types/product";

export default function ProductPage() {
    const params = useParams();
    const slug = params.slug as string;

    const [product, setProduct] = useState<Product | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isNotFound, setIsNotFound] = useState(false);
    const [selectedVariation, setSelectedVariation] = useState<any>(null);

    useEffect(() => {
        async function fetchProduct() {
            setIsLoading(true);
            try {
                const response = await getProductBySlug(slug);
                if (!response.success || 'not_found' in response.data) {
                    setIsNotFound(true);
                } else {
                    setProduct(response.data as Product);
                }
            } catch (err) {
                console.error("Error fetching product detail:", err);
                setIsNotFound(true);
            } finally {
                setIsLoading(false);
            }
        }
        if (slug) fetchProduct();
    }, [slug]);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-white">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-12 h-12 text-grandmax-blue animate-spin" />
                    <p className="text-gray-500 font-medium">Chargement du produit...</p>
                </div>
            </div>
        );
    }

    if (isNotFound || !product) {
        return notFound();
    }

    return (
        <>
            <div className="bg-white min-h-screen pb-20">
                {/* Breadcrumb */}
                <div className="bg-gray-50 border-b">
                    <div className="max-w-[1400px] mx-auto px-4 py-3 text-sm text-gray-500 flex items-center gap-2">
                        <Link href="/" className="hover:text-grandmax-blue">Accueil</Link>
                        <ChevronRight size={14} />
                        <Link href={`/category/${product.category.slug}`} className="hover:text-grandmax-blue">{product.category.label}</Link>
                        <ChevronRight size={14} />
                        <span className="text-gray-900 font-medium truncate">{product.name}</span>
                    </div>
                </div>

                <main className="max-w-[1400px] mx-auto px-4 py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                        <ProductGallery
                            key={selectedVariation?.image || 'base'}
                            images={[selectedVariation?.image || product.image, ...(product.images || [])].filter(Boolean)}
                            title={product.name}
                        />
                        <ProductInfo product={product} onVariationChange={setSelectedVariation} />
                    </div>

                    <div className="mt-12">
                        <SimilarProducts products={product.similar || []} />
                    </div>
                </main>
            </div>
        </>
    );
}
