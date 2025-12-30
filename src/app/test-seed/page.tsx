"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function TestSeedPage() {
    const router = useRouter();

    const seedData = () => {
        // Seed User
        const user = {
            id: "999",
            firstName: "Test",
            lastName: "User",
            email: "test@example.com",
            phone: "000000000",
            profileType: "ssid",
            permission: { canPurchase: true, canTrackOrders: true }
        };
        localStorage.setItem("grandmax_user", JSON.stringify(user));
        localStorage.setItem("grandmax_token", "test-token");

        // Seed Orders
        const orders = [
            {
                id: "1001",
                trackingCode: "123456",
                customer: {
                    name: "Test User",
                    location: { lat: -4.2634, lng: 15.2429 },
                    email: "test@example.com",
                    phone: "000000000"
                },
                totalPrice: 50000,
                createdAt: new Date().toISOString(),
                globalStatus: "PREPARING",
                subOrders: [
                    {
                        vendorName: "Vendor A",
                        items: [],
                        status: "PREPARING",
                        prepTimeRemaining: 15
                    }
                ],
                driver: {
                    name: "Jean Driver",
                    location: { lat: -4.26, lng: 15.25 }
                }
            },
            {
                id: "1002",
                trackingCode: "654321",
                customer: {
                    name: "Test User",
                    location: { lat: -4.2634, lng: 15.2429 },
                    email: "test@example.com",
                    phone: "000000000"
                },
                totalPrice: 75000,
                createdAt: new Date(Date.now() - 86400000).toISOString(), // Yesterday
                globalStatus: "DELIVERED",
                subOrders: [
                    {
                        vendorName: "Vendor B",
                        items: [],
                        status: "DELIVERED"
                    }
                ]
            }
        ];
        localStorage.setItem("grandmax_orders", JSON.stringify(orders));

        // Force reload to pick up storage changes in Contexts (since they listen on mount)
        // Actually Contexts might need a reload if they don't listen to storage events.
        // OrderContext loads on mount.
        alert("Seeded!");
    };

    return (
        <div className="p-10">
            <button onClick={seedData} className="bg-red-500 text-white p-4 rounded">
                SEED DATA
            </button>
        </div>
    );
}
