"use client";

import { useOrder } from "@/lib/context/OrderContext";
import { GoogleMap, Marker, useJsApiLoader, Polyline } from "@react-google-maps/api";
import { CheckCircle, Clock, Package, Truck, AlertCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { calculateDistance } from "@/lib/utils";
import { Order, VendorSubOrder } from "@/types/order";

import { useAuth } from "@/lib/context/AuthContext";
import { useRouter } from "next/navigation";
import { initCinetPayPayment } from "@/lib/api";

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

    const currentOrder = apiOrder || getOrderById(id);

    useEffect(() => {
        const fetchOrder = async () => {
            const token = localStorage.getItem("grandmax_token");
            if (token && id) {
                try {
                    const result = await getOrder(id, token);
                    if (result.success) {
                        setApiOrder(result.data);
                    }
                } catch (e) {
                    console.error("Failed to fetch order", e);
                }
            }
            setLoading(false);
        };

        fetchOrder();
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
            const initResult = await initCinetPayPayment(id);
            if (initResult.success && typeof initResult.data === 'object' && initResult.data.payment_url) {
                window.location.href = initResult.data.payment_url;
            } else {
                toast.error("Une erreur est survenue lors de la tentative de paiement.");
            }
        } catch (err: any) {
            console.error("Retry Payment Failed:", err);
            alert("Une erreur est survenue lors de la tentative de paiement.");
        } finally {
            setIsRetryingPayment(false);
        }
    };

    return (
        <div className="max-w-[1000px] mx-auto px-4 py-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Payment Error Banner */}
            {(currentOrder?.transactionStatus === 'INIT_FAILED' || currentOrder?.transactionStatus === 'FAILED' || currentOrder?.transactionStatus === '') && (
                <div className="mb-6 rounded-lg bg-red-50 p-4 border-2 border-red-200 animate-in zoom-in-95 duration-500 shadow-md">
                    <div className="flex items-center">
                        <div className="flex-shrink-0">
                            <AlertCircle className="h-6 w-6 text-red-500 animate-pulse" />
                        </div>
                        <div className="ml-3 flex-1">
                            <h3 className="text-sm font-bold text-red-800">Échec de l'initialisation du paiement</h3>
                            <p className="text-sm text-red-700 mt-1">L'initialisation du paiement a échoué. Veuillez réessayer ou contacter le support si le problème persiste.</p>
                        </div>
                    </div>
                    <div className="mt-4 flex justify-end">
                        <button
                            disabled={isRetryingPayment}
                            onClick={handleRetryPayment}
                            className="bg-red-600 text-white px-6 py-2 rounded-md font-bold text-sm hover:bg-red-700 transition shadow-lg disabled:opacity-50 flex items-center gap-2"
                        >
                            {isRetryingPayment ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                    Tentative...
                                </>
                            ) : (
                                <>
                                    <Clock size={16} />
                                    Réessayer le paiement
                                </>
                            )}
                        </button>
                    </div>
                </div>
            )}
            {/* Header */}
            <div className="bg-white p-6 rounded-lg shadow-sm mb-6 flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">Commande #{id}</h1>
                    <p className="text-gray-500 text-sm">{new Date().toLocaleDateString()}</p>
                </div>
                <div className="text-right">
                    <p className="text-sm text-gray-500 mb-1">Code de Sécurité (Livreur)</p>
                    <div className="text-3xl font-mono font-bold tracking-widest text-grandmax-blue bg-blue-50 px-4 py-1 rounded-md border border-blue-100">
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
