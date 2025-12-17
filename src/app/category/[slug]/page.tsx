"use client";

import ProductCard from "@/components/product/ProductCard";
import { useCart } from "@/lib/context/CartContext";
import { ALL_PRODUCTS } from "@/lib/constants/products";
import { CATEGORIES } from "@/lib/constants/categories";
import { notFound, useParams } from "next/navigation";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Image from "next/image";

export default function CategoryPage() {
    const params = useParams();
    const slug = params.slug as string;
    const { addToCart } = useCart();

    // Check if it's a subcategory (format: category-subcategory) or main category
    // For this implementation we are assuming strict category ID match first.
    // If MegaMenu passes /category/electronics/laptops, the slug will be 'electronics'.
    // Wait, dynamic route is [slug]. So /category/electronics -> slug = electronics.
    // /category/electronics/laptops -> This needs a nested route or [...slug].
    // Let's check the MegaMenu links.
    // MegaMenu links: /category/${category.id}/${sub.id} -> This is 2 segments.
    // MegaMenu Main link: /category/${hoveredCategory.id} -> 1 segment.
    // So [slug] will only catch the 1 segment case.
    // We need [...slug] to catch both, OR create a folder structure.
    // For now, based on instructions, I will assume we are handling the main category page /category/[slug].
    // If the user wants subcategories, I would need to handle that.
    // Let's verify MegaMenu structure again.
    // It links to `/category/${category.id}/${sub.id}`.
    // So we definitely need to handle subcategories. 
    // The current task is "Implement Category Page". 
    // I should probably make it `[...slug]` to be safe or just `[slug]` and handle subcategories later?
    // Let's stick to `[slug]` for the main category first as per typical Next.js patterns, 
    // but clearly the MegaMenu expects deeper nesting.
    // Actually, I can use `slug` to match against CATEGORIES ids.
    // If I use `[...slug]`, I can handle both.

    // Let's refine the plan: I will create `[slug]/page.tsx` which handles the top level.
    // The user didn't explicitly ask for subcategory pages yet, but MegaMenu has links.
    // I will implement `[slug]` which handles the single segment.
    // If I receive a request for /category/electronics/laptops, Next.js will look for `[slug]/[subslug]`.
    // I'll stick to `[slug]` for now as the user asked for "la page de categorie" (singular).

    const category = CATEGORIES.find(c => c.id === slug);

    if (!category) {
        return notFound();
    }

    const products = ALL_PRODUCTS.filter(p => p.category === slug);

    return (
        <div className="bg-white min-h-screen">
            {/* Hero Category */}
            <div className="relative h-64 md:h-80 w-full overflow-hidden">
                <Image
                    src={category.image}
                    alt={category.label}
                    fill
                    className="object-cover"
                    priority
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <div className="text-center text-white">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">{category.label}</h1>
                        <p className="text-lg opacity-90">Découvrez nos produits {category.label.toLowerCase()}</p>
                    </div>
                </div>
            </div>

            {/* Breadcrumb */}
            <div className="bg-gray-50 border-b">
                <div className="max-w-[1400px] mx-auto px-4 py-3 text-sm text-gray-500 flex items-center gap-2">
                    <Link href="/" className="hover:text-grandmax-blue">Accueil</Link>
                    <ChevronRight size={14} />
                    <span className="text-gray-900 font-medium">{category.label}</span>
                </div>
            </div>

            <main className="max-w-[1400px] mx-auto px-4 py-12">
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
                            <p className="text-gray-500 text-lg">Aucun produit trouvé dans cette catégorie pour le moment.</p>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
