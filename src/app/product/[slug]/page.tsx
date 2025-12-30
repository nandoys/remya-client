import Link from "next/link";
import { Product } from "@/types/product";
import ProductGallery from "@/components/product/ProductGallery";
import ProductInfo from "@/components/product/ProductInfo";
import SimilarProducts from "@/components/product/SimilarProducts";
import { ChevronRight } from "lucide-react";

// Mock Data Function (replace with API later)
const getProduct = (slug: string): Product => {
    return {
        id: "1",
        name: "MacBook Pro M3 Max 16-inch - Space Black",
        slug: slug,
        description: "Le nouveau MacBook Pro avec M3 Max. Une puissance monstrueuse pour les workflows les plus exigeants. Écran Liquid Retina XDR époustouflant. Jusqu'à 22 heures d'autonomie. C'est l'ordinateur portable pro ultime.",
        price: 3499,
        salePrice: 3299,
        rating: 4.8,
        reviewCount: 124,
        vendor: {
            name: "Apple",
            slug: "apple"
        },
        stock: 15,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1000",
        images: [
            "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&q=80&w=1000",
            "https://images.unsplash.com/photo-1531297461136-82lw85n791b?auto=format&fit=crop&q=80&w=1000"
        ],
        specifications: {
            "Processeur": "Apple M3 Max",
            "Mémoire RAM": "36 Go unifiée",
            "Stockage": "1 To SSD",
            "Écran": "16.2 pouces Liquid Retina XDR",
            "Couleur": "Noir Sidéral"
        },
        type: 'simple'
    };
};

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const product = getProduct(slug);

    return (
        <>
            <div className="bg-white min-h-screen pb-20">
                {/* Breadcrumb */}
                <div className="bg-gray-50 border-b">
                    <div className="max-w-[1400px] mx-auto px-4 py-3 text-sm text-gray-500 flex items-center gap-2">
                        <Link href="/" className="hover:text-grandmax-blue">Accueil</Link>
                        <ChevronRight size={14} />
                        <Link href="/category/electronics" className="hover:text-grandmax-blue">Électronique</Link>
                        <ChevronRight size={14} />
                        <span className="text-gray-900 font-medium truncate">{product.name}</span>
                    </div>
                </div>

                <main className="max-w-[1400px] mx-auto px-4 py-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
                        <ProductGallery images={product.images} title={product.name} />
                        <ProductInfo product={product} />
                    </div>

                    {/* Tabs / Detailed Info */}
                    <div className="border-t pt-12">
                        <h2 className="text-2xl font-bold mb-6">Spécifications Techniques</h2>
                        <div className="bg-gray-50 rounded-xl p-8 border">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                                {Object.entries(product.specifications).map(([key, value]) => (
                                    <div key={key} className="flex justify-between py-3 border-b border-gray-200 last:border-0">
                                        <span className="text-gray-600 font-medium">{key}</span>
                                        <span className="text-gray-900">{value}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="mt-12">
                        <SimilarProducts />
                    </div>
                </main>
            </div>
        </>
    );
}
