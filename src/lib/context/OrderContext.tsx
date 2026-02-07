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
                    const hydrated = response.data.orders.map((o: any) => {
                        const rawSubOrders = o.subOrders || {};
                        const subOrdersArray = Array.isArray(rawSubOrders)
                            ? rawSubOrders
                            : Object.entries(rawSubOrders).map(([key, val]: [string, any]) => ({
                                vendorSlug: key,
                                vendorName: val.vendorName || key,
                                ...val
                            }));

                        return {
                            ...o,
                            createdAt: o.createdAt ? new Date(o.createdAt) : undefined,
                            subOrders: subOrdersArray.map((so: any) => ({
                                ...so,
                                items: Array.isArray(so.items) ? so.items : (Array.isArray(so.line_items) ? so.line_items : (Array.isArray(so.products) ? so.products : []))
                            }))
                        };
                    });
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

                // Construct a local optimistic order object for immediate feedback if needed
                // But for the checkout flow, we are redirecting away, so we don't strictly need to update 'orders' state 
                // unless we want the order list to be correct when they return.
                // We'll do a lightweight local construction.

                const newOrder: Order = {
                    id: orderId,
                    trackingCode: String(Math.floor(100000 + Math.random() * 900000)), // Temp simulation
                    customer: orderData.customer,
                    totalPrice: orderData.totalPrice,
                    createdAt: new Date(),
                    subOrders: Array.isArray(orderData.subOrders) ? orderData.subOrders.map((so: any) => ({
                        vendorName: so.vendorName,
                        items: so.items,
                        prepTimeRemaining: 15,
                        delayRequested: false,
                        pickedUp: false,
                        status: 'PREPARING'
                    })) : [],
                    globalStatus: 'PREPARING',
                    paymentMethod: orderData.paymentMethod,
                    driver: {
                        name: "",
                        phone: "",
                        location: { lat: 0, lng: 0 }
                    }
                };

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
