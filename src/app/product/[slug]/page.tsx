import Link from "next/link";
import ProductGallery from "@/components/product/ProductGallery";
import ProductInfo from "@/components/product/ProductInfo";
import SimilarProducts from "@/components/product/SimilarProducts";
import { ChevronRight } from "lucide-react";
import { getProductBySlug } from "@/lib/api";
import { notFound } from "next/navigation";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const response = await getProductBySlug(slug);

    if (!response.success || 'not_found' in response.data) {
        notFound();
    }

    const product = response.data;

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
                            images={[product.image, ...(product.images || [])].filter(Boolean)}
                            title={product.name}
                        />
                        <ProductInfo product={product} />
                    </div>

                    <div className="mt-12">
                        <SimilarProducts />
                    </div>
                </main>
            </div>
        </>
    );
}
