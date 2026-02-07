"use client";

import { Star, ShoppingCart, Heart, Share2, ShieldCheck, Truck } from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/lib/context/CartContext";
import { useState, useEffect, useMemo, useRef } from "react";
import Image from "next/image";

interface ProductInfoProps {
    product: Product;
    onVariationChange?: (variation: any) => void;
}

export default function ProductInfo({ product, onVariationChange }: ProductInfoProps) {
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [selectedAttributes, setSelectedAttributes] = useState<Record<string, string>>({});
    const [currentVariation, setCurrentVariation] = useState<any>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const sliderRef = useRef<HTMLDivElement>(null);

    // Initialize default variation
    useEffect(() => {
        if (product.type === 'variable' && product.variations && product.variations.length > 0 && !currentVariation) {
            const firstVar = product.variations[0];
            setCurrentVariation(firstVar);

            const defaults: Record<string, string> = {};
            firstVar.attributes.forEach((attr: any) => {
                defaults[attr.name] = attr.value;
            });
            setSelectedAttributes(defaults);
        }
    }, [product]); // Fixed length 1

    // Notify parent of variation changes
    useEffect(() => {
        if (onVariationChange) {
            onVariationChange(currentVariation);
        }
    }, [currentVariation, onVariationChange]); // Fixed length 2

    const handleAttributeSelect = (attributeName: string, value: string) => {
        setSelectedAttributes(prev => ({
            ...prev,
            [attributeName]: value
        }));
    };

    const handleAddToCart = () => {
        if (product.type === 'variable' && !currentVariation) {
            alert('Veuillez sélectionner les options du produit.');
            return;
        }

        const price = currentVariation ? (currentVariation.salePrice || currentVariation.price) : (product.salePrice || product.price);

        // Safety for images
        const validImages = Array.isArray(product.images) ? product.images.filter(img => typeof img === 'string' && img !== '') : [];
        const fallbackImage = typeof product.image === 'string' && product.image !== '' ? product.image : "https://placehold.co/600x600?text=GrandMax";

        const image = currentVariation?.image || validImages[0] || fallbackImage;
        const id = currentVariation ? currentVariation.id : product.id;

        const salePrice = currentVariation ? currentVariation.salePrice : product.salePrice;

        addToCart({
            id: id,
            title: product.name,
            price: price || 0,
            image: image,
            vendor: product.vendor.name,
            vendorSlug: product.vendor.slug || 'unknown',
            salePrice: salePrice || 0,
            quantity: quantity,
            lat: product.lat,
            lng: product.lng,
            tax: product.tax ? {
                vatRate: product.tax.vatRate,
                vatAmount: currentVariation
                    ? parseFloat(((price * product.tax.vatRate) / 100).toFixed(2))
                    : product.tax.vatAmount
            } : undefined,
            variant: currentVariation ? {
                id: currentVariation.id,
                name: Object.values(selectedAttributes).join(' / ')
            } : undefined
        });
    };

    const getInitialPrice = () => {
        if (product.type === 'variable' && product.variations && product.variations.length > 0) {
            const firstVar = product.variations[0];
            return {
                price: product.price || firstVar.price,
                salePrice: product.salePrice || firstVar.salePrice
            };
        }
        return {
            price: product.price,
            salePrice: product.salePrice
        };
    };

    const initialPrices = getInitialPrice();
    const activePrice = currentVariation ? currentVariation.price : initialPrices.price;
    const activeSalePrice = currentVariation ? currentVariation.salePrice : initialPrices.salePrice;

    // Fallback if variation doesn't have specific price (though it should), use product price?
    // Usually variations override price.

    const displayPrice = activeSalePrice || activePrice;
    const regularPrice = activeSalePrice ? activePrice : null;

    const discountPercentage = regularPrice && displayPrice
        ? Math.round(((regularPrice - displayPrice) / regularPrice) * 100)
        : 0;

    return (
        <div className="flex flex-col gap-6">
            {/* Header */}
            <div>
                <p className="text-sm text-grandmax-blue font-medium mb-1">{product.vendor.name}</p>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">{product.name}</h1>

                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                        <div className="flex text-yellow-400">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    size={16}
                                    fill={i < Math.floor(product.rating) ? "currentColor" : "none"}
                                    className={i >= Math.floor(product.rating) ? "text-gray-300" : ""}
                                />
                            ))}
                        </div>
                        <span className="text-sm font-medium text-gray-700 ml-1">{product.rating}</span>
                    </div>
                    <span className="text-gray-300">|</span>
                    <span className="text-sm text-gray-500">{product.reviewCount} avis</span>
                    <span className="text-gray-300">|</span>
                    <span className="text-sm text-green-600 font-medium">En stock</span>
                </div>
            </div>

            {/* Variation Images Slider */}
            {product.type === 'variable' && product.variations && product.variations.length > 0 && (
                <div className="flex flex-col gap-4">
                    <h3 className="font-semibold text-gray-900">
                        {selectedAttributes['Couleur'] || selectedAttributes['Color'] || 'Choisir une option'}
                    </h3>

                    <div className="relative group/slider">
                        <div
                            ref={sliderRef}
                            className="flex flex-nowrap gap-3 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory scroll-smooth"
                            onScroll={(e) => {
                                const target = e.currentTarget;
                                const maxScroll = target.scrollWidth - target.clientWidth;
                                if (maxScroll <= 0) return;

                                const totalDots = Math.ceil((product.variations?.length || 0) / 4);
                                if (totalDots <= 1) return;

                                const progress = target.scrollLeft / maxScroll;
                                const index = Math.round(progress * (totalDots - 1));

                                if (index !== activeIndex) {
                                    setActiveIndex(index);
                                }
                            }}
                        >
                            {product.variations?.map((v, idx) => {
                                const isSelected = currentVariation?.id === v.id;
                                const vImage = v.image || product.image || "/placeholder-product.png";
                                const vLabel = v.attributes.map((a: any) => a.value).join(' / ');

                                return (
                                    <div
                                        key={v.id}
                                        className="flex-shrink-0 flex flex-col items-center gap-1 snap-start"
                                    >
                                        <button
                                            onClick={() => {
                                                setCurrentVariation(v);
                                                const newAttrs: Record<string, string> = {};
                                                v.attributes.forEach((attr: any) => {
                                                    newAttrs[attr.name] = attr.value;
                                                });
                                                setSelectedAttributes(newAttrs);
                                            }}
                                            className={`relative w-16 h-20 rounded-lg border-2 overflow-hidden transition-all
                                                ${isSelected
                                                    ? 'border-grandmax-blue ring-2 ring-grandmax-blue/20'
                                                    : 'border-transparent hover:border-gray-200'
                                                }`}
                                            title={vLabel}
                                        >
                                            <Image
                                                src={vImage}
                                                alt={vLabel}
                                                fill
                                                className="object-cover"
                                            />
                                        </button>
                                        <span className="text-[10px] text-gray-500 font-medium max-w-[64px] truncate text-center">
                                            {vLabel}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Dot Indicators - 4 items per dot */}
                        {product.variations.length > 4 && (
                            <div className="flex justify-center gap-2 mt-2">
                                {Array.from({ length: Math.ceil(product.variations.length / 4) }).map((_, idx, arr) => (
                                    <button
                                        key={idx}
                                        onClick={() => {
                                            if (sliderRef.current) {
                                                const target = sliderRef.current;
                                                const maxScroll = target.scrollWidth - target.clientWidth;
                                                const targetScroll = (idx / (arr.length - 1)) * maxScroll;

                                                target.scrollTo({
                                                    left: targetScroll,
                                                    behavior: 'smooth'
                                                });
                                            }
                                        }}
                                        className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${activeIndex === idx
                                            ? 'bg-grandmax-blue w-4'
                                            : 'bg-gray-300 hover:bg-gray-400'
                                            }`}
                                        aria-label={`Go to page ${idx + 1}`}
                                    />
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* Price */}
            <div className="border-t border-b py-4">
                <div className="flex items-baseline gap-3">
                    {regularPrice ? (
                        <>
                            <span className="text-3xl font-bold text-grandmax-red">${displayPrice.toLocaleString()}</span>
                            <span className="text-lg text-gray-500 line-through">${regularPrice.toLocaleString()}</span>
                            <span className="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded">-{discountPercentage}%</span>
                        </>
                    ) : (
                        <span className="text-3xl font-bold text-gray-900">${displayPrice.toLocaleString()}</span>
                    )}
                </div>
                <p className="text-sm text-gray-500 mt-1">Taxes incluses. Livraison calculée à la caisse.</p>
            </div>

            {/* Helper Text for Variable Product */}
            {product.type === 'variable' && (
                <div className="text-sm text-gray-500 italic">
                    {currentVariation ? `Variation sélectionnée: ${Object.values(selectedAttributes).join(', ')}` : 'Sélectionnez une option'}
                </div>
            )}


            {/* Description Short */}
            <p className="text-gray-600 leading-relaxed">
                {product.description}
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center border rounded-lg w-fit">
                    <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-4 py-2 hover:bg-gray-50 text-gray-600 font-bold"
                    >
                        -
                    </button>
                    <span className="px-4 py-2 font-medium min-w-[3rem] text-center">{quantity}</span>
                    <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="px-4 py-2 hover:bg-gray-50 text-gray-600 font-bold"
                    >
                        +
                    </button>
                </div>

                <button
                    onClick={handleAddToCart}
                    disabled={product.type === 'variable' && !currentVariation}
                    className={`flex-1 px-8 py-3 rounded-lg font-bold transition flex items-center justify-center gap-2
                        ${product.type === 'variable' && !currentVariation
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-grandmax-blue text-white hover:bg-blue-600'
                        }`}
                >
                    <ShoppingCart size={20} />
                    {product.type === 'variable' && !currentVariation ? 'Sélectionnez des options' : 'Ajouter au panier'}
                </button>

                <button className="p-3 border rounded-lg hover:bg-gray-50 text-gray-600 transition">
                    <Heart size={20} />
                </button>
                <button className="p-3 border rounded-lg hover:bg-gray-50 text-gray-600 transition">
                    <Share2 size={20} />
                </button>
            </div>

            {/* Trust Signals */}
            <div className="grid grid-cols-1 gap-4 mt-2">
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                    <Truck className="text-grandmax-blue flex-shrink-0" size={24} />
                    <div>
                        <p className="font-bold text-sm">Livraison Rapide</p>
                        <p className="text-xs text-gray-500">Livraison gratuite pour les commandes de plus de $500</p>
                    </div>
                </div>
                <div className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg">
                    <ShieldCheck className="text-grandmax-blue flex-shrink-0" size={24} />
                    <div>
                        <p className="font-bold text-sm">Garantie GrandMax</p>
                        <p className="text-xs text-gray-500">2 ans de garantie et 30 jours pour changer d'avis</p>
                    </div>
                </div>
            </div>

            {/* Attributes Preview */}
            {product.variations && product.variations.length > 0 && product.attributes && product.attributes.length > 0 && (
                <div className="mt-4">
                    <h3 className="font-bold text-sm mb-3 uppercase tracking-wide text-gray-500">Caractéristiques</h3>
                    <div className="grid grid-cols-2 gap-y-2 text-sm">
                        {product.attributes.slice(0, 4).map((attr) => (
                            <div key={attr.name} className="flex flex-col">
                                <span className="text-gray-500">{attr.name}</span>
                                <span className="font-medium text-gray-900">{attr.options.join(", ")}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
