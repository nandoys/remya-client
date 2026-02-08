"use client";

import { useOrder } from "@/lib/context/OrderContext";
import { GoogleMap, Marker, useJsApiLoader, Polyline } from "@react-google-maps/api";
import { CheckCircle, Clock, Package, Truck, AlertCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { calculateDistance } from "@/lib/utils";
import { Order, VendorSubOrder } from "@/types/order";
import { getCookie, deleteCookie } from "@/lib/utils";

import { useAuth } from "@/lib/context/AuthContext";
import { useRouter } from "next/navigation";
import { initCinetPayPayment, initStripePayment } from "@/lib/api";
import Image from "next/image";

const libraries = ["places"];

import { use } from "react";
import { getOrder } from "@/lib/api";
import Loader from "@/components/ui/Loader";
import toast from "react-hot-toast";

export default function OrderStatusPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const { getOrderById, updateOrderStatus } = useOrder();
    const { isAuthenticated } = useAuth();
    const router = useRouter();
    const [timeLeft, setTimeLeft] = useState(0);
    const [apiOrder, setApiOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);
    const [isRetryingPayment, setIsRetryingPayment] = useState(false);
    const [flashError, setFlashError] = useState<string | null>(null);

    const currentOrder = apiOrder || getOrderById(id);

    useEffect(() => {
        const fetchOrder = async () => {
            const token = localStorage.getItem("grandmax_token");
            if (token && id) {
                try {
                    const result = await getOrder(id, token);
                    if (result.success) {
                        const o = result.data;
                        const rawSubOrders = o.subOrders || {};
                        const subOrdersArray = Array.isArray(rawSubOrders)
                            ? rawSubOrders
                            : Object.entries(rawSubOrders).map(([key, val]: [string, any]) => ({
                                vendorSlug: key,
                                vendorName: val.vendorName || key,
                                ...val
                            }));

                        setApiOrder({
                            ...o,
                            subOrders: subOrdersArray.map((so: any) => ({
                                ...so,
                                items: Array.isArray(so.items) ? so.items : (Array.isArray(so.line_items) ? so.line_items : (Array.isArray(so.products) ? so.products : []))
                            }))
                        });
                    }
                } catch (e) {
                    console.error("Failed to fetch order", e);
                }
            }
            setLoading(false);
        };

        fetchOrder();

        // Check for flash error cookie
        const error = getCookie('payment_error');
        if (error) {
            setFlashError(decodeURIComponent(error));
            deleteCookie('payment_error');
        }
    }, [id]);

    // Redirect if not authenticated (Basic Protection)
    useEffect(() => {
        const token = localStorage.getItem("grandmax_token");
        if (!isAuthenticated && !token) {
            router.push('/');
        }
    }, [isAuthenticated, router]);

    const { isLoaded } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
        libraries: libraries as any
    });

    // Calculate delivery ETA if out for delivery
    useEffect(() => {
        if (currentOrder?.globalStatus === 'OUT_FOR_DELIVERY' && currentOrder?.driver && currentOrder?.customer) {
            // Prioritize backend-provided ETA (Estimated Time of Arrival) if available
            if (currentOrder.eta) {
                setTimeLeft(currentOrder.eta);
            } else {
                const dist = calculateDistance(
                    currentOrder.driver.location.lat,
                    currentOrder.driver.location.lng,
                    currentOrder.customer.location.lat,
                    currentOrder.customer.location.lng
                );
                // Assume 30km/h avg speed -> 0.5 km/min
                setTimeLeft(Math.ceil(dist / 0.5));
            }
        }
    }, [currentOrder?.globalStatus, currentOrder?.driver?.location, currentOrder?.customer, currentOrder?.eta]);

    if (loading) {
        return <Loader fullScreen />;
    }

    if (!currentOrder) {
        return (
            <div className="p-20 text-center">
                <h2 className="text-xl font-bold mb-4">Commande introuvable</h2>
                <p className="mb-4">Impossible de trouver la commande #{id}.</p>
                <div
                    onClick={() => router.push('/orders')}
                    className="text-grandmax-blue hover:underline cursor-pointer"
                >
                    Voir mes commandes
                </div>
            </div>
        );
    }

    const { trackingCode, subOrders, globalStatus, driver, customer } = currentOrder;


    // Helper to render status icon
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

    // Manual Simulation Controls
    const advanceGlobalStatus = () => {
        if (!currentOrder.id) return;
        if (globalStatus === 'PREPARING') updateOrderStatus(currentOrder.id, 'OUT_FOR_DELIVERY'); // Skip intermediaries for quick demo
        if (globalStatus === 'OUT_FOR_DELIVERY') updateOrderStatus(currentOrder.id, 'DELIVERED');
    }

    const handleRetryPayment = async () => {
        setIsRetryingPayment(true);
        try {
            const method = currentOrder?.paymentMethod || 'cinetpay';
            const initFn = method === 'stripe' ? initStripePayment : initCinetPayPayment;

            const initResult = await initFn(id);
            if (initResult.success && typeof initResult.data === 'object' && initResult.data.payment_url) {
                window.location.href = initResult.data.payment_url;
            } else {
                toast.error("Une erreur est survenue lors de la tentative de paiement.");
            }
        } catch (err: any) {
            console.error("Retry Payment Failed:", err);
            toast.error("Une erreur est survenue lors de la tentative de paiement.");
        } finally {
            setIsRetryingPayment(false);
        }
    };

    return (
        <div className="max-w-[1000px] mx-auto px-4 py-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Payment Error Banner */}
            {(currentOrder?.transactionStatus === 'INIT_FAILED' || currentOrder?.transactionStatus === 'FAILED' || currentOrder?.transactionStatus === '') && (
                <div className="mb-6 rounded-lg bg-red-50 p-3 md:p-4 border-2 border-red-200 animate-in zoom-in-95 duration-500 shadow-md">
                    <div className="flex items-start">
                        <div className="flex-shrink-0 mt-1">
                            <AlertCircle className="h-5 w-5 md:h-6 md:w-6 text-red-500 animate-pulse" />
                        </div>
                        <div className="ml-3 flex-1">
                            <h3 className="text-sm font-bold text-red-800">Échec du paiement</h3>
                            <p className="text-[11px] md:text-sm text-red-700 mt-1 line-clamp-3 md:line-clamp-none">
                                {flashError || "L'initialisation du paiement a échoué. Veuillez réessayer ou contacter le support."}
                            </p>
                        </div>
                    </div>
                    <div className="mt-3 md:mt-4 flex justify-end">
                        <button
                            disabled={isRetryingPayment}
                            onClick={handleRetryPayment}
                            className="w-full sm:w-auto bg-red-600 text-white px-4 md:px-6 py-2 rounded-md font-bold text-xs md:text-sm hover:bg-red-700 transition shadow-lg disabled:opacity-50 flex justify-center items-center gap-2"
                        >
                            {isRetryingPayment ? (
                                <>
                                    <div className="w-3 h-3 md:w-4 md:h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    <span>Tentative...</span>
                                </>
                            ) : (
                                <>
                                    <Clock size={16} />
                                    <span>Réessayer le paiement</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            )}
            {/* Header */}
            <div className="bg-white p-4 md:p-6 rounded-lg shadow-sm mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex flex-wrap items-center gap-3 md:gap-4 w-full sm:w-auto">
                    <div>
                        <h1 className="text-xl md:text-2xl font-bold">Commande #{id}</h1>
                        <p className="text-gray-500 text-xs md:text-sm">
                            {currentOrder.createdAt
                                ? new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(currentOrder.createdAt))
                                : new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
                            }
                        </p>
                    </div>
                    <div className="px-3 py-1.5 md:px-4 md:py-2 bg-grandmax-blue rounded-xl text-white shadow-lg shadow-blue-200">
                        <p className="text-[8px] md:text-[10px] uppercase font-bold opacity-80 leading-none mb-1">Total</p>
                        <p className="text-lg md:text-2xl font-black leading-none">${(currentOrder.totalPrice || 0).toLocaleString()}</p>
                    </div>
                </div>
                <div className="w-full sm:w-auto sm:text-right flex flex-row sm:flex-col justify-between items-center sm:items-end p-3 sm:p-0 bg-blue-50 sm:bg-transparent rounded-lg sm:rounded-none">
                    <p className="text-xs text-gray-500 font-bold uppercase sm:mb-1">Code Sécurité</p>
                    <div className="text-xl md:text-3xl font-mono font-bold tracking-widest text-grandmax-blue bg-white sm:bg-blue-50 px-3 py-1 rounded-md border border-blue-100 sm:border-transparent">
                        {trackingCode}
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Left: Status Timeline */}
                <div className="md:col-span-2 space-y-6">
                    {/* Live Map if Out for Delivery */}
                    {globalStatus === 'OUT_FOR_DELIVERY' && isLoaded && (
                        <div className="bg-white p-4 rounded-lg shadow-sm border border-grandmax-blue">
                            <h3 className="font-bold mb-2 flex items-center gap-2">
                                <Truck size={18} /> Suivi en Temps Réel
                            </h3>
                            <div className="h-[300px] w-full rounded-md overflow-hidden relative">
                                <GoogleMap
                                    mapContainerStyle={{ width: '100%', height: '100%' }}
                                    center={driver?.location}
                                    zoom={14}
                                >
                                    {driver && <Marker position={driver.location} label="🚗" />}
                                    <Marker position={customer.location} label="🏠" />
                                    {driver && (
                                        <Polyline
                                            path={[driver.location, customer.location]}
                                            options={{
                                                strokeColor: "#2563EB",
                                                strokeOpacity: 0.8,
                                                strokeWeight: 4,
                                                geodesic: true,
                                                icons: [{
                                                    icon: { path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW },
                                                    offset: '100%'
                                                }]
                                            }}
                                        />
                                    )}
                                </GoogleMap>
                                <div className="absolute top-2 right-2 bg-white px-3 py-1 rounded-full shadow-md text-sm font-bold">
                                    ~{timeLeft} min restantes
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Vendor Lists */}
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <h2 className="font-bold text-lg mb-4">État par Vendeur</h2>
                        <div className="space-y-6">
                            {subOrders.map((sub: VendorSubOrder, idx: number) => (
                                <div key={idx} className="border-b last:border-0 pb-4">
                                    <div className="flex justify-between items-center mb-2">
                                        <h3 className="font-bold text-gray-800">{sub.vendorName}</h3>
                                        <span className="text-sm font-medium px-2 py-1 bg-gray-100 rounded flex items-center gap-2">
                                            {getStatusIcon(sub.status || 'PENDING')}
                                            {(sub.status || 'PENDING').replace(/_/g, " ")}
                                        </span>
                                    </div>

                                    {/* Sub-order Items */}
                                    <div className="mt-3 mb-4 space-y-3">
                                        {sub.items?.map((item, itemIdx) => (
                                            <div key={itemIdx} className="flex items-center gap-3">
                                                <div className="relative w-12 h-12 bg-gray-50 rounded-md overflow-hidden border">
                                                    <Image
                                                        src={item.image || "https://placehold.co/100x100?text=Product"}
                                                        alt={item.name || item.title || "Produit"}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-gray-900 truncate">
                                                        {item.name || item.title || 'Produit'}
                                                    </p>
                                                    <div className="flex flex-wrap justify-between items-center bg-gray-50 px-2 py-1 md:py-0.5 rounded text-[10px] md:text-[11px] text-gray-500 mt-1 gap-y-1">
                                                        <span>Quantité: {item.quantity}</span>
                                                        <div className="flex flex-wrap items-center gap-2 md:gap-3">
                                                            {item.subtotalTax > 0 && (
                                                                <span className="bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded-sm font-medium">
                                                                    TVA: ${item.subtotalTax.toLocaleString()}
                                                                </span>
                                                            )}
                                                            <span className="font-bold text-grandmax-blue">${(item.subtotal || 0).toLocaleString()}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* Prep Timer */}
                                    {sub.status === 'PREPARING' && (
                                        <div className="text-sm text-gray-600 flex items-center gap-2">
                                            <div className="w-full bg-gray-200 rounded-full h-2.5 max-w-[200px]">
                                                <div
                                                    className="bg-blue-600 h-2.5 rounded-full transition-all duration-1000"
                                                    style={{ width: `${(sub.prepTimeRemaining! / 15) * 100}%` }}
                                                ></div>
                                            </div>
                                            <span>{sub.prepTimeRemaining}m prep time</span>
                                            {sub.delayRequested && <span className="text-orange-500 font-bold ml-2">Wait Requested!</span>}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right: Simulation Controls */}
                <div>
                    <div className="bg-gray-50 p-6 rounded-lg border border-dashed border-gray-300">
                        <h3 className="font-bold mb-4 text-gray-500 uppercase text-xs">Simulateur (Demo)</h3>
                        <p className="text-xs text-gray-400 mb-4">
                            En production, ces status changent via l'app Vendeur/Livreur.
                        </p>

                        <div className="space-y-2">
                            <button
                                onClick={advanceGlobalStatus}
                                className="w-full bg-white border border-gray-300 py-2 rounded text-sm hover:bg-gray-100"
                            >
                                Avancer l'état global
                                <div className="text-xs text-blue-600 font-bold mt-1">{globalStatus} → Next</div>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
