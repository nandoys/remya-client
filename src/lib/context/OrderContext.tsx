"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { Order, Orderstatus } from "@/types/order";
import { VENDOR_LOCATIONS } from "../shipping";

interface OrderContextType {
    currentOrder: Order | null;
    createOrder: (orderData: Partial<Order>) => string; // Returns Order ID
    updateOrderStatus: (status: Orderstatus) => void; // For demo simulation buttons
}

const OrderContext = createContext<OrderContextType | undefined>(undefined);

export function OrderProvider({ children }: { children: React.ReactNode }) {
    const [currentOrder, setCurrentOrder] = useState<Order | null>(null);

    // Simulation Loop
    useEffect(() => {
        if (!currentOrder) return;
        if (currentOrder.globalStatus === 'DELIVERED') return;

        const interval = setInterval(() => {
            setCurrentOrder(prevConfig => {
                if (!prevConfig) return null;
                const updated = { ...prevConfig };
                let anyChanged = false;

                // 1. Simulate Prep Time Tick
                updated.subOrders = updated.subOrders.map(sub => {
                    if (sub.status === 'PREPARING' && sub.prepTimeRemaining && sub.prepTimeRemaining > 0) {
                        anyChanged = true;
                        // Speed up time for demo: 1 min real time = 10 mins simulated? Or just decrement 1
                        return { ...sub, prepTimeRemaining: sub.prepTimeRemaining - 1 };
                    }
                    // Auto-transition to READY if time is 0
                    if (sub.status === 'PREPARING' && sub.prepTimeRemaining !== undefined && sub.prepTimeRemaining <= 0) {
                        anyChanged = true;
                        return { ...sub, status: 'READY_FOR_PICKUP' as Orderstatus };
                    }
                    return sub;
                });

                // 2. Simulate Driver Movement (Simple Lat/Lng Shift towards User)
                if (updated.globalStatus === 'OUT_FOR_DELIVERY' && updated.driver) {
                    anyChanged = true;
                    const target = updated.customer.location;
                    const current = updated.driver.location;

                    // Move 10% closer each tick
                    const newLat = current.lat + (target.lat - current.lat) * 0.05;
                    const newLng = current.lng + (target.lng - current.lng) * 0.05;

                    updated.driver = { ...updated.driver, location: { lat: newLat, lng: newLng } };
                }

                return anyChanged ? updated : prevConfig;
            });
        }, 3000); // Update every 3 seconds

        return () => clearInterval(interval);
    }, [currentOrder?.id]); // Re-bind if ID changes

    const createOrder = (orderData: any) => {
        const id = Math.random().toString(36).substring(7).toUpperCase();
        const code = Math.floor(100000 + Math.random() * 900000).toString(); // 6 digit code

        // Build sub-orders from itemsByVendor logic passed in orderData
        // Mock data for initial creation

        const newOrder: Order = {
            id,
            trackingCode: code,
            customer: orderData.customer,
            totalPrice: orderData.totalPrice,
            createdAt: new Date(),
            subOrders: orderData.subOrders.map((so: any) => ({
                vendorName: so.vendorName,
                items: so.items,
                status: 'PREPARING' as Orderstatus,
                prepTimeRemaining: 15, // Mock 15 tick start
                delayRequested: false,
                pickedUp: false
            })),
            globalStatus: 'PREPARING',
            driver: {
                name: "Jean-Paul Driver",
                location: { lat: -4.2700, lng: 15.2800 }, // Start nearby?
                phone: "+242 06 123 4567"
            }
        };

        setCurrentOrder(newOrder);
        return id;
    };

    const updateOrderStatus = (status: Orderstatus) => {
        if (!currentOrder) return;
        setCurrentOrder({ ...currentOrder, globalStatus: status });
    };

    return (
        <OrderContext.Provider value={{ currentOrder, createOrder, updateOrderStatus }}>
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
