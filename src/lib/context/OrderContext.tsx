"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { createOrderApi, getOrder, getActiveOrders } from "@/lib/api";
import { Order, Orderstatus, CreateOrderPayload } from "@/types/order";
import { useAuth } from "@/lib/context/AuthContext";
import { Meta } from "@/types/common";

interface OrderContextType {
    orders: Order[];
    createOrder: (orderData: any, token?: string) => Promise<string>; // Returns Order ID
    updateOrderStatus: (orderId: string, status: Orderstatus) => void;
    getOrderById: (id: string) => Order | undefined;
    currentOrder: Order | undefined;
    isLoadingOrders: boolean;
    fetchOrders: (page?: number, perPage?: number) => void;
    paginationMeta: Meta | undefined;
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
    const [orders, setOrders] = useState<Order[]>([]);
    const [isLoadingOrders, setIsLoadingOrders] = useState(false);
    const [paginationMeta, setPaginationMeta] = useState<OrderContextType['paginationMeta']>(undefined);
    const { isAuthenticated } = useAuth();

    const fetchOrders = (page: number = 1, perPage: number = 10) => {
        const token = localStorage.getItem("grandmax_token");
        if (token && isAuthenticated) {
            setIsLoadingOrders(true);
            getActiveOrders(token, page, perPage).then(response => {
                if (response.success && Array.isArray(response.data.orders)) {
                    // Deserialize dates properly and ensure arrays exist
                    const hydrated = response.data.orders.map((o: any) => ({
                        ...o,
                        createdAt: o.createdAt ? new Date(o.createdAt) : undefined,
                        subOrders: Array.isArray(o.subOrders) ? o.subOrders.map((so: any) => ({
                            ...so,
                            items: Array.isArray(so.items) ? so.items : []
                        })) : []
                    }));
                    setOrders(hydrated);
                    if (response.data.meta) {
                        setPaginationMeta(response.data.meta);
                    }
                }
            }).catch(e => {
                console.error("Failed to load orders from API", e);
            }).finally(() => {
                setIsLoadingOrders(false);
            });
        }
    };

    // Simulation Loop for ALL active orders
    useEffect(() => {
        if (orders.length === 0) return;

        const interval = setInterval(() => {
            setOrders(prevOrders => {
                return prevOrders.map(order => {
                    if (order.globalStatus === 'DELIVERED') return order;

                    const updated = { ...order };
                    let anyChanged = false;

                    // 1. Simulate Prep Time Tick
                    updated.subOrders = updated.subOrders.map(sub => {
                        if (sub.status === 'PREPARING' && sub.prepTimeRemaining && sub.prepTimeRemaining > 0) {
                            anyChanged = true;
                            // Speed up time for demo
                            return { ...sub, prepTimeRemaining: sub.prepTimeRemaining - 1 };
                        }
                        // Auto-transition to READY if time is 0
                        if (sub.status === 'PREPARING' && sub.prepTimeRemaining !== undefined && sub.prepTimeRemaining <= 0) {
                            anyChanged = true;
                            return { ...sub, status: 'READY_FOR_PICKUP' as Orderstatus };
                        }
                        return sub;
                    });

                    // 2. Simulate Driver Movement
                    if (updated.globalStatus === 'OUT_FOR_DELIVERY' && updated.driver) {
                        anyChanged = true;
                        const target = updated.customer.location;
                        const current = updated.driver.location;

                        // Move 5% closer each tick
                        const newLat = current.lat + (target.lat - current.lat) * 0.05;
                        const newLng = current.lng + (target.lng - current.lng) * 0.05;

                        updated.driver = { ...updated.driver, location: { lat: newLat, lng: newLng } };
                    }

                    return anyChanged ? updated : order;
                });
            });
        }, 3000); // Update every 3 seconds

        return () => clearInterval(interval);
    }, []);

    const createOrder = async (orderData: any, token?: string): Promise<string> => {
        // Build sub-orders logic
        const payload: CreateOrderPayload = {
            subOrders: {},
            customer: orderData.customer,
            payment_method: orderData.paymentMethod
        };

        if (Array.isArray(orderData.subOrders)) {
            orderData.subOrders.forEach((sub: any) => {
                const vendorKey = (sub.items && sub.items.length > 0 && sub.items[0].vendorSlug)
                    ? sub.items[0].vendorSlug
                    : sub.vendorName;

                payload.subOrders[vendorKey] = {
                    items: sub.items.map((item: any) => ({
                        id: item.id,
                        quantity: item.quantity
                    }))
                };
            });
        }

        try {
            const apiResult = await createOrderApi(payload, token);

            if (apiResult.success) {
                const orderId = String(apiResult.data);
                let newOrder: Order | null = null;

                // Attempt to fetch the authoritative order from backend if we have a token
                if (token) {
                    try {
                        const fetchedOrderResult = await getOrder(orderId, token);
                        if (fetchedOrderResult.success && fetchedOrderResult.data) {
                            // TODO: Ensure backend response shape matches Order type or map it
                            // For now assuming the backend returns a structure compatible or we cast it
                            // If backend returns a different structure, we might need a mapper function
                            newOrder = fetchedOrderResult.data as Order;
                        }
                    } catch (err) {
                        console.warn("Failed to fetch created order from backend, falling back to local construction", err);
                    }
                }

                if (!newOrder) {
                    // Fallback to local construction if fetch failed or no token (guest)
                    newOrder = {
                        id: orderId,
                        trackingCode: String(Math.floor(100000 + Math.random() * 900000)), // Generate random code
                        customer: orderData.customer,
                        totalPrice: orderData.totalPrice,
                        createdAt: new Date(),
                        subOrders: orderData.subOrders.map((so: any) => ({
                            vendorName: so.vendorName,
                            items: so.items,
                            prepTimeRemaining: 15,
                            delayRequested: false,
                            pickedUp: false,
                            status: 'PREPARING' // Start at PREPARING
                        })),
                        globalStatus: 'PREPARING',
                        paymentMethod: orderData.paymentMethod,
                        driver: {
                            name: "",
                            phone: "",
                            location: { lat: 0, lng: 0 }
                        }
                    };
                }

                // Ensure dates are Date objects if they came from JSON
                if (newOrder && typeof newOrder.createdAt === 'string') {
                    newOrder.createdAt = new Date(newOrder.createdAt);
                }

                setOrders(prev => [newOrder, ...prev]);
                return String(apiResult.data);
            } else {
                console.error("Failed to create order via API:", apiResult.data);
                throw new Error("Failed to create order: " + apiResult.data);
            }
        } catch (e) {
            console.error("Create order exception:", e);
            throw e;
        }
    };

    const updateOrderStatus = (orderId: string, status: Orderstatus) => {
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, globalStatus: status } : o));
    };

    const getOrderById = (id: string) => orders.find(o => o.id === id);

    return (
        <OrderContext.Provider value={{
            orders,
            createOrder,
            updateOrderStatus,
            getOrderById,
            currentOrder: orders[0],
            isLoadingOrders,
            fetchOrders,
            paginationMeta
        }}>
            {children}
        </OrderContext.Provider>
    );
}

export function useOrder() {
    const context = useContext(OrderContext);
    if (context === undefined) {
        throw new Error("useOrder must be used within an OrderProvider");
    }
    return context;
}
