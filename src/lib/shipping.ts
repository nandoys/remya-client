// Utility to calculate shipping cost based on geolocation

// Haversine formula to calculate distance in km
export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    const d = R * c; // Distance in km
    return d;
}

function deg2rad(deg: number): number {
    return deg * (Math.PI / 180);
}

// Simple base shipping rate logic
// 1000 FCFA base + 100 FCFA per km
export function calculateShippingCost(distanceKm: number): number {
    const BASE_RATE = 1000;
    const RATE_PER_KM = 100;

    // Minimum 1000 FCFA
    return Math.ceil(BASE_RATE + (distanceKm * RATE_PER_KM));
}

// Mock vendor locations
// Added country field: "CG" (Congo) or "CA" (Canada)
export const VENDOR_LOCATIONS: Record<string, { lat: number, lng: number, country: "CG" | "CA" }> = {
    // Congo Vendors
    "Samsung Official": { lat: -4.2634, lng: 15.2429, country: "CG" }, // Centre ville
    "Deco Home": { lat: -4.2700, lng: 15.2800, country: "CG" }, // Ouenze
    "Apple Store": { lat: -4.2634, lng: 15.2429, country: "CG" },
    "Auto Parts": { lat: -4.2500, lng: 15.2600, country: "CG" },
    "GrandMax Tech": { lat: -4.2634, lng: 15.2429, country: "CG" },
    "Lumina": { lat: -4.2800, lng: 15.2500, country: "CG" },

    // Canada Vendors (Mock: Montreal area)
    "Maple Electronics": { lat: 45.5017, lng: -73.5673, country: "CA" },
    "Canada Gadgets": { lat: 45.5088, lng: -73.5540, country: "CA" },
    "Quebec Fashion": { lat: 45.5200, lng: -73.5800, country: "CA" }
};
