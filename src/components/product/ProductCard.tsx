import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/types/product";
import { useCart } from "@/lib/context/CartContext";
import { useState } from "react";
import ProductVariantSelector from "./ProductVariantSelector";

interface ProductCardProps {
    product: Product;
    className?: string;
}

export default function ProductCard({ product, className = "" }: ProductCardProps) {
    const { addToCart } = useCart();
    const [isSelectorOpen, setIsSelectorOpen] = useState(false);

    const handleAction = (e: React.MouseEvent) => {
        e.preventDefault();

        if (product.type === 'variable') {
            setIsSelectorOpen(true);
        } else {
            // Simple product add to cart
            console.log('[DEBUG] ProductCard addToCart product:', product);
            addToCart({
                id: product.id,
                title: product.name,
                image: product.image || "/placeholder-product.png",
                price: product.price,
                salePrice: product.salePrice || 0,
                vendor: product.vendor?.name || "Boutique Officielle",
                vendorSlug: product.vendor?.slug,
                lat: product.lat,
                lng: product.lng,
                quantity: 1,
                tax: product.tax ? {
                    vatRate: product.tax.vatRate,
                    vatAmount: product.tax.vatAmount
                } : undefined
            });
        }
    };

    return (
        <>
            <div className={`bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition group ${className}`}>
                <Link href={`/product/${product.slug}`} className="relative aspect-square mb-3 bg-gray-50 rounded-md overflow-hidden block">
                    <Image
                        src={product.image || "/placeholder-product.png"}
                        alt={product.name || "Produit GrandMax"}
                        fill
                        className="object-cover group-hover:scale-105 transition duration-300"
                    />
                    {product.salePrice && (
                        <span className="absolute top-2 left-2 bg-grandmax-red text-white text-xs font-bold px-2 py-1 rounded z-10">
                            PROMO
                        </span>
                    )}
                </Link>

                <div className="flex-1 flex flex-col">
                    <p className="text-xs text-gray-500 mb-1">{product.vendor?.name}</p>
                    <Link href={`/product/${product.slug}`}>
                        <h3 className="text-sm font-semibold text-grandmax-dark mb-2 line-clamp-2 hover:text-grandmax-blue transition">{product.name}</h3>
                    </Link>

                    <div className="mt-auto">
                        <div className="flex items-baseline gap-2 mb-3">
                            {(() => {
                                let displayPrice = Number(product.price) || 0;
                                let displaySalePrice = Number(product.salePrice) || 0;

                                if (product.type === 'variable' && displayPrice === 0 && product.variations && product.variations.length > 0) {
                                    displayPrice = Number(product.variations[0].price) || 0;
                                    displaySalePrice = Number(product.variations[0].salePrice) || 0;
                                }

                                if (displaySalePrice > 0) {
                                    return (
                                        <>
                                            <span className="text-grandmax-red font-bold text-lg">${displaySalePrice.toLocaleString()}</span>
                                            <span className="text-gray-400 text-sm line-through">${displayPrice.toLocaleString()}</span>
                                        </>
                                    );
                                }
                                return (
                                    <span className="text-grandmax-dark font-bold text-lg">${displayPrice.toLocaleString()}</span>
                                );
                            })()}
                        </div>

                        <button
                            onClick={handleAction}
                            className="w-full bg-grandmax-blue text-white py-2 rounded-md font-medium text-sm flex items-center justify-center gap-2 hover:bg-blue-600 transition"
                        >
                            <ShoppingCart size={16} />
                            {product.type === 'variable' ? 'Choisir options' : 'Ajouter au panier'}
                        </button>
                    </div>
                </div>
            </div>

            <ProductVariantSelector
                isOpen={isSelectorOpen}
                onClose={() => setIsSelectorOpen(false)}
                product={product}
            />
        </>
    );
}
