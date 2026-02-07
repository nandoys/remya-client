"use client";

import { useEffect, useState, useRef } from "react";
import { X, ShoppingCart } from "lucide-react";
import { Product, Variation } from "@/types/product";
import { useCart } from "@/lib/context/CartContext";
import Image from "next/image";

interface ProductVariantSelectorProps {
    isOpen: boolean;
    onClose: () => void;
    product: Product;
}

export default function ProductVariantSelector({
    isOpen,
    onClose,
    product,
}: ProductVariantSelectorProps) {
    const { addToCart } = useCart();
    const [selectedAttributes, setSelectedAttributes] = useState<Record<string, string>>({});
    const [currentVariation, setCurrentVariation] = useState<Variation | null>(null);
    const [quantity, setQuantity] = useState(1);
    const [isClosing, setIsClosing] = useState(false);
    const [activeIndex, setActiveIndex] = useState(0);
    const sliderRef = useRef<HTMLDivElement>(null);

    // Initialize default variation
    useEffect(() => {
        if (isOpen && product.type === 'variable' && product.variations && product.variations.length > 0 && !currentVariation) {
            const firstVar = product.variations[0];
            setCurrentVariation(firstVar);

            const defaults: Record<string, string> = {};
            firstVar.attributes.forEach((attr: any) => {
                defaults[attr.name] = attr.value;
            });
            setSelectedAttributes(defaults);
        }
    }, [isOpen, product, currentVariation]);

    const handleClose = () => {
        setIsClosing(true);
        setTimeout(() => {
            setIsClosing(false);
            onClose();
        }, 300); // Animation duration
    };

    if (!isOpen) return null;

    const handleAttributeSelect = (attributeName: string, value: string) => {
        setSelectedAttributes(prev => ({
            ...prev,
            [attributeName]: value
        }));
    };

    const handleAddToCart = () => {
        if (product.type === 'variable' && !currentVariation) {
            return;
        }

        const price = currentVariation ? currentVariation.price : product.price;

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
            tax: currentVariation?.tax ? {
                vatRate: currentVariation.tax.vatRate,
                vatAmount: currentVariation.tax.vatAmount
            } : undefined,
            variant: currentVariation ? {
                id: currentVariation.id,
                name: Object.values(selectedAttributes).join(' / ')
            } : undefined
        });

        handleClose();
    };

    const getInitialPrice = () => {
        if (product.type === 'variable' && product.variations && product.variations.length > 0) {
            const firstVar = product.variations[0];
            return {
                price: Number(product.price) || Number(firstVar.price) || 0,
                salePrice: Number(product.salePrice) || Number(firstVar.salePrice) || 0
            };
        }
        return {
            price: Number(product.price) || 0,
            salePrice: Number(product.salePrice) || 0
        };
    };

    const initialPrices = getInitialPrice();
    const activePrice = currentVariation ? currentVariation.price : initialPrices.price;
    const activeSalePrice = currentVariation ? currentVariation.salePrice : initialPrices.salePrice;
    const displayPrice = activeSalePrice || activePrice;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center sm:items-center items-end">
            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black/50 transition-opacity duration-300 ${isClosing ? 'opacity-0' : 'opacity-100'}`}
                onClick={handleClose}
            />

            {/* Modal / Bottom Sheet */}
            <div
                className={`
                    relative w-full max-w-lg bg-white shadow-2xl overflow-hidden
                    flex flex-col max-h-[90vh]
                    transition-all duration-300 ease-in-out
                    
                    /* Mobile Styles (Bottom Sheet) */
                    rounded-t-2xl rounded-b-none
                    ${isClosing ? 'translate-y-full' : 'translate-y-0'}

                    /* Desktop/Tablet Styles (Modal) */
                    sm:rounded-2xl sm:m-4
                    sm:translate-y-0
                    ${isClosing ? 'sm:opacity-0 sm:scale-95' : 'sm:opacity-100 sm:scale-100'}
                `}
            >
                {/* Mobile Drag Indicator */}
                <div className="w-full flex justify-center pt-3 pb-1 sm:hidden" onClick={handleClose}>
                    <div className="w-12 h-1.5 bg-gray-300 rounded-full cursor-pointer"></div>
                </div>

                {/* Header */}
                <div className="flex items-center justify-between px-4 pb-2 pt-2 sm:pt-4 border-b">
                    <h2 className="font-bold text-lg text-gray-900">Choisir des options</h2>
                    <button
                        onClick={handleClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition"
                    >
                        <X size={20} className="text-gray-500" />
                    </button>
                </div>

                {/* Content Scrollable */}
                <div className="p-4 overflow-y-auto flex-1">
                    <div className="flex gap-4 mb-6">
                        <div className="relative w-24 h-24 bg-gray-100 rounded-md overflow-hidden flex-shrink-0">
                            <Image
                                src={currentVariation?.image || (typeof product.image === 'string' && product.image ? product.image : "https://placehold.co/100x100?text=Product")}
                                alt={product.name}
                                fill
                                className="object-cover"
                            />
                        </div>
                        <div>
                            <h3 className="font-medium text-gray-900 mb-1">{product.name}</h3>
                            <div className="flex items-baseline gap-2">
                                <span className="font-bold text-lg text-grandmax-blue">
                                    ${(displayPrice || 0).toLocaleString()}
                                </span>
                                {activeSalePrice && (
                                    <span className="text-sm text-gray-500 line-through">
                                        ${(activePrice || 0).toLocaleString()}
                                    </span>
                                )}
                            </div>
                            <p className="text-sm text-gray-500">
                                {product.vendor.name}
                            </p>
                        </div>
                    </div>

                    {/* Variation Images Slider */}
                    {product.type === 'variable' && product.variations && product.variations.length > 0 && (
                        <div className="flex flex-col gap-4">
                            <h4 className="font-semibold text-sm text-gray-900">
                                {selectedAttributes['Couleur'] || selectedAttributes['Color'] || 'Choisir une option'}
                            </h4>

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
                                                        const newAttrs: Record<string, string> = {};
                                                        v.attributes.forEach((attr: any) => {
                                                            newAttrs[attr.name] = attr.value;
                                                        });
                                                        setSelectedAttributes(newAttrs);
                                                        setCurrentVariation(v);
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

                    {/* Selected Variation Attributes Summary */}
                    {product.type === 'variable' && (
                        <div className="text-xs text-gray-500 italic mt-2">
                            {currentVariation
                                ? `Variation sélectionnée: ${Object.values(selectedAttributes).join(', ')}`
                                : 'Sélectionnez une option'}
                        </div>
                    )}
                </div>

                {/* Footer Actions */}
                <div className="p-4 border-t bg-gray-50">
                    <div className="flex gap-3">
                        <div className="flex items-center border bg-white rounded-lg">
                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="px-3 py-2 hover:bg-gray-50 text-gray-600 font-bold"
                            >
                                -
                            </button>
                            <span className="px-2 py-2 font-medium min-w-[2rem] text-center text-sm">{quantity}</span>
                            <button
                                onClick={() => setQuantity(quantity + 1)}
                                className="px-3 py-2 hover:bg-gray-50 text-gray-600 font-bold"
                            >
                                +
                            </button>
                        </div>

                        <button
                            onClick={handleAddToCart}
                            disabled={!currentVariation}
                            className={`
                                flex-1 flex items-center justify-center gap-2 rounded-lg font-bold transition
                                ${!currentVariation
                                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                                    : 'bg-grandmax-blue text-white hover:bg-blue-600 shadow-md'
                                }
                            `}
                        >
                            <ShoppingCart size={18} />
                            {currentVariation ? 'Ajouter' : 'Sélectionner'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
