"use client";

import { Star, ShoppingCart, Heart, Share2, ShieldCheck, Truck } from "lucide-react";
import { Product } from "@/types/product";
import { useCart } from "@/lib/context/CartContext";
import { useState, useEffect } from "react";

interface ProductInfoProps {
    product: Product;
}

export default function ProductInfo({ product }: ProductInfoProps) {
    const { addToCart } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [selectedAttributes, setSelectedAttributes] = useState<Record<string, string>>({});
    const [currentVariation, setCurrentVariation] = useState<any>(null);

    // Initialize default attributes if provided or auto-select first options
    useEffect(() => {
        if (product.type === 'variable' && product.attributes && Object.keys(selectedAttributes).length === 0) {
            const defaults: Record<string, string> = {};
            product.attributes.forEach(attr => {
                if (attr.options.length > 0) {
                    defaults[attr.name] = attr.options[0];
                }
            });
            setSelectedAttributes(defaults);
        }
    }, [product]);

    // Update current variation when attributes change
    useEffect(() => {
        if (product.type === 'variable' && product.variations) {
            const variation = product.variations.find(v => {
                return Object.entries(v.attributes).every(([index, attr]) => selectedAttributes[attr.name] === attr.value);
            });
            setCurrentVariation(variation || null);
        }
    }, [selectedAttributes, product]);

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

            {/* Attributes Selector */}
            {product.type === 'variable' && product.attributes && (
                <div className="flex flex-col gap-4">
                    {product.attributes.map((attr) => (
                        <div key={attr.name}>
                            <h3 className="font-medium text-gray-900 mb-2">{attr.name}</h3>
                            <div className="flex flex-wrap gap-2">
                                {attr.options.map((option) => (
                                    <button
                                        key={option}
                                        onClick={() => handleAttributeSelect(attr.name, option)}
                                        className={`px-4 py-2 border rounded-md text-sm font-medium transition-colors
                                            ${selectedAttributes[attr.name] === option
                                                ? 'bg-grandmax-blue text-white border-grandmax-blue'
                                                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
                                            }`}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </div>
                    ))}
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
            {product.attributes && product.attributes.length > 0 && (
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
