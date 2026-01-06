"use client";

import Link from "next/link";
import { useOrder } from "@/lib/context/OrderContext";
import { Package, Clock, CheckCircle, Truck, ChevronRight, Loader2 } from "lucide-react";
import { useAuth } from "@/lib/context/AuthContext";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function OrdersPage() {
    const { orders } = useOrder();
    const { isAuthenticated, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/');
        }
    }, [isAuthenticated, isLoading, router]);

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
                <Loader2 className="animate-spin text-grandmax-blue" size={40} />
                <p className="text-gray-500 animate-pulse">Vérification de votre session...</p>
            </div>
        );
    }

    if (!isAuthenticated) return null;

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'PREPARING': return <Package className="text-blue-500" />;
            case 'READY_FOR_PICKUP': return <Clock className="text-orange-500" />;
            case 'PICKED_UP': return <Truck className="text-purple-500" />;
            case 'OUT_FOR_DELIVERY': return <Truck className="text-green-500 animate-pulse" />;
            case 'DELIVERED': return <CheckCircle className="text-green-700" />;
            default: return <Clock className="text-gray-400" />;
        }
    };

    if (orders.length === 0) {
        return (
            <div className="max-w-[1000px] mx-auto px-4 py-20 text-center">
                <h1 className="text-2xl font-bold mb-4">Mes Commandes</h1>
                <p className="text-gray-500 mb-8">Vous n'avez pas encore de commande active.</p>
                <Link href="/" className="bg-grandmax-blue text-white px-6 py-2 rounded-full hover:bg-blue-600">
                    Commencer mes achats
                </Link>
            </div>
        );
    }

    // Sort by newest first
    const sortedOrders = [...orders].sort((a, b) =>
        (b.createdAt ? new Date(b.createdAt).getTime() : 0) -
        (a.createdAt ? new Date(a.createdAt).getTime() : 0)
    );

    return (
        <div className="max-w-[1000px] mx-auto px-4 py-8">
            <h1 className="text-2xl font-bold mb-6">Mes Commandes</h1>
            <div className="space-y-4">
                {sortedOrders.map((order) => (
                    <Link
                        key={order.id}
                        href={`/order/${order.id}`}
                        className="block bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition group"
                    >
                        <div className="flex justify-between items-center">
                            <div>
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="font-bold text-lg">Commande #{order.id}</span>
                                    <span className="text-sm px-2 py-1 bg-gray-100 rounded flex items-center gap-1">
                                        {getStatusIcon(order.globalStatus || 'PENDING')}
                                        <span className="font-medium">{order.globalStatus?.replace(/_/g, " ")}</span>
                                    </span>
                                </div>
                                <p className="text-sm text-gray-500">
                                    {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'Date inconnue'} • {order.subOrders.length} Vendeur(s)
                                </p>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="text-right">
                                    <p className="font-bold text-lg">{order.totalPrice.toLocaleString()} $</p>
                                    <p className="text-xs text-gray-400">Total</p>
                                </div>
                                <ChevronRight className="text-gray-300 group-hover:text-grandmax-blue transition" />
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
