import { ShoppingCart } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ProductProps {
    id: string | number;
    name: string;
    slug: string;
    image: string;
    vendor: string;
    price: number;
    salePrice?: number;
    lat?: number;
    lng?: number;
    onAddToCart?: () => void;
}

export default function ProductCard({ id, name, image, vendor, price, salePrice, slug, lat, lng, onAddToCart }: ProductProps) {
    return (
        <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex flex-col hover:shadow-md transition group">
            <Link href={`/product/${slug}`} className="relative aspect-square mb-3 bg-gray-50 rounded-md overflow-hidden block">
                <Image
                    src={image}
                    alt={name || "Produit GrandMax"}
                    fill
                    className="object-cover group-hover:scale-105 transition duration-300"
                />
                {salePrice && (
                    <span className="absolute top-2 left-2 bg-grandmax-red text-white text-xs font-bold px-2 py-1 rounded z-10">
                        PROMO
                    </span>
                )}
            </Link>

            <div className="flex-1 flex flex-col">
                <p className="text-xs text-gray-500 mb-1">{vendor}</p>
                <Link href={`/product/${slug}`}>
                    <h3 className="text-sm font-semibold text-grandmax-dark mb-2 line-clamp-2 hover:text-grandmax-blue transition">{name}</h3>
                </Link>

                <div className="mt-auto">
                    <div className="flex items-baseline gap-2 mb-3">
                        {salePrice ? (
                            <>
                                <span className="text-grandmax-red font-bold text-lg">${(Number(salePrice) || 0).toLocaleString()}</span>
                                <span className="text-gray-400 text-sm line-through">${(Number(price) || 0).toLocaleString()}</span>
                            </>
                        ) : (
                            <span className="text-grandmax-dark font-bold text-lg">${(Number(price) || 0).toLocaleString()}</span>
                        )}
                    </div>

                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            onAddToCart?.();
                        }}
                        className="w-full bg-grandmax-blue text-white py-2 rounded-md font-medium text-sm flex items-center justify-center gap-2 hover:bg-blue-600 transition"
                    >
                        <ShoppingCart size={16} />
                        Ajouter au panier
                    </button>
                </div>
            </div>
        </div>
    );
}
