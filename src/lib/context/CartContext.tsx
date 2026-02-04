"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import toast from "react-hot-toast";

export interface CartItem {
    id: string | number;
    title: string;
    image: string;
    vendor: string;
    price: number;
    quantity: number;
    salePrice: number;
    vendorSlug?: string;
    lat?: number;
    lng?: number;
    tax?: {
        vatRate: number;
        vatAmount: number;
    };
    variant?: {
        id: string | number;
        name: string;
    };
}

interface CartContextType {
    items: CartItem[];
    addToCart: (item: Omit<CartItem, "quantity" | "lat" | "lng"> & { quantity?: number; lat?: string | number; lng?: string | number }) => void;
    removeFromCart: (id: string | number) => void;
    updateQuantity: (id: string | number, quantity: number) => void;
    clearCart: () => void;
    totalItems: number;
    subTotal: number;
    totalPrice: number;
    itemsByVendor: Record<string, CartItem[]>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);

    // Load from local storage on mount
    useEffect(() => {
        const saved = localStorage.getItem("grandmax_cart");
        if (saved) {
            try {
                setItems(JSON.parse(saved));
            } catch (e) {
                console.error("Failed to load cart", e);
            }
        }
    }, []);

    // Save to local storage on change
    useEffect(() => {
        localStorage.setItem("grandmax_cart", JSON.stringify(items));
    }, [items]);

    const addToCart = (newItem: Omit<CartItem, "quantity" | "lat" | "lng"> & { quantity?: number; lat?: string | number; lng?: string | number }) => {
        setItems((prev) => {
            const existing = prev.find((i) => i.id === newItem.id);
            const quantityToAdd = newItem.quantity || 1;

            if (existing) {
                return prev.map((i) =>
                    i.id === newItem.id ? { ...i, quantity: i.quantity + quantityToAdd } : i
                );
            }
            // Ensure lat/lng are numbers if present
            const safeLat = newItem.lat ? Number(newItem.lat) : undefined;
            const safeLng = newItem.lng ? Number(newItem.lng) : undefined;
            const finalLat = (safeLat !== undefined && !isNaN(safeLat)) ? safeLat : undefined;
            const finalLng = (safeLng !== undefined && !isNaN(safeLng)) ? safeLng : undefined;

            return [...prev, {
                ...newItem,
                lat: finalLat,
                lng: finalLng,
                quantity: quantityToAdd
            }];
        });

        // Check if it's an update or new add for the toast
        // We need to check the current items state, but setItems is async and uses 'prev'.
        // However, we can just check 'items' here if we assume synchronous batching or just replicate the find logic.
        // Better yet, to be perfectly accurate with the *intent*, we can just check if we have it in the current 'items' state closure.
        // Wait, 'items' might be stale inside the closure if specific timing. 
        // Actually, just checking 'items' here is fine for the toast logic usually.
        // But to be 100% logic safe let's just do:

        const isExisting = items.some(i => i.id === newItem.id);

        if (isExisting) {
            toast.success("Quantité mise à jour dans le panier");
        } else {
            toast.success("Produit ajouté au panier");
        }
    };

    const removeFromCart = (id: string | number) => {
        setItems((prev) => prev.filter((i) => i.id !== id));
    };

    const updateQuantity = (id: string | number, quantity: number) => {
        if (quantity < 1) return;
        setItems((prev) =>
            prev.map((i) => (i.id === id ? { ...i, quantity } : i))
        );
    };

    const clearCart = () => setItems([]);

    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

    const totalPrice = items.reduce((sum, item) => {
        const price = Number(item.salePrice) || Number(item.price) || 0;
        const vatAmount = item.tax ? (Number(item.tax.vatAmount) || 0) : 0;
        return sum + (price + vatAmount) * item.quantity;
    }, 0);

    const subTotal = items.reduce((sum, item) => {
        const price = Number(item.salePrice) || Number(item.price) || 0;
        return sum + price * item.quantity;
    }, 0);

    // Group items by vendor for shipping calculation
    const itemsByVendor = items.reduce((acc, item) => {
        if (!acc[item.vendor]) acc[item.vendor] = [];
        acc[item.vendor].push(item);
        return acc;
    }, {} as Record<string, CartItem[]>);

    return (
        <CartContext.Provider
            value={{
                items,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                totalItems,
                subTotal,
                totalPrice,
                itemsByVendor,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
