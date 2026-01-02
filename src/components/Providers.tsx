"use client";

import { CartProvider } from "@/lib/context/CartContext";
import { CategoryProvider } from "@/lib/context/CategoryContext";
import "@/lib/firebase";

export default function Providers({ children }: { children: React.ReactNode }) {
    return (
        <CategoryProvider>
            <CartProvider>{children}</CartProvider>
        </CategoryProvider>
    );
}

