"use client";

import { useCart } from "@/lib/context/CartContext";
import { calculateDistance, calculateShippingCost, VENDOR_LOCATIONS } from "@/lib/shipping";
import { useState, useEffect, useCallback } from "react";
import { MapPin, AlertCircle, User, Mail, Phone, Home } from "lucide-react";
import { GoogleMap, useJsApiLoader, Marker } from "@react-google-maps/api";

const containerStyle = {
    width: '100%',
    height: '400px'
};

const center = {
    lat: -4.2634, // Brazzaville center approx
    lng: 15.2429
};

const libraries = ["places"];

export default function CheckoutPage() {
    const { itemsByVendor, totalPrice } = useCart();
    const [userLocation, setUserLocation] = useState<{ lat: number, lng: number } | null>(null);
    const [shippingCosts, setShippingCosts] = useState<Record<string, number>>({});
    const [loadingLocation, setLoadingLocation] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: ""
    });

    const [coordsAddress, setCoordsAddress] = useState("");

    // Google Maps Loader
    const { isLoaded, loadError } = useJsApiLoader({
        id: 'google-map-script',
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
        libraries: libraries as any
    });

    const [map, setMap] = useState<google.maps.Map | null>(null);

    const onLoad = useCallback(function callback(map: google.maps.Map) {
        setMap(map);
    }, []);

    const onUnmount = useCallback(function callback(map: google.maps.Map) {
        setMap(null);
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleMapClick = (e: google.maps.MapMouseEvent) => {
        if (e.latLng) {
            const lat = e.latLng.lat();
            const lng = e.latLng.lng();
            setUserLocation({ lat, lng });
            setCoordsAddress(`Lat: ${lat.toFixed(5)}, Lng: ${lng.toFixed(5)}`);
        }
    };

    const handleDragEnd = (e: google.maps.MapMouseEvent) => {
        if (e.latLng) {
            const lat = e.latLng.lat();
            const lng = e.latLng.lng();
            setUserLocation({ lat, lng });
            setCoordsAddress(`Lat: ${lat.toFixed(5)}, Lng: ${lng.toFixed(5)}`);
        }
    }

    // Attempt browser geolocation on load if map loaded to center map
    useEffect(() => {
        if (isLoaded && navigator.geolocation && !userLocation) {
            setLoadingLocation(true);
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    const pos = { lat: latitude, lng: longitude };
                    setUserLocation(pos);
                    setCoordsAddress(`Lat: ${latitude.toFixed(5)}, Lng: ${longitude.toFixed(5)}`);
                    // If map is ready, pan to it
                    if (map) {
                        map.panTo(pos);
                        map.setZoom(15);
                    }
                    setLoadingLocation(false);
                },
                (error) => {
                    console.log("Geolocation error", error);
                    setLoadingLocation(false);
                }
            );
        }
    }, [isLoaded, map]); // Removed userLocation dependency to prevent infinite loop or re-centering if user moved it manually (unless logic desired)


    useEffect(() => {
        if (userLocation) {
            const newCosts: Record<string, number> = {};
            Object.keys(itemsByVendor).forEach((vendor) => {
                const vendorLoc = VENDOR_LOCATIONS[vendor];
                if (vendorLoc) {
                    const dist = calculateDistance(userLocation.lat, userLocation.lng, vendorLoc.lat, vendorLoc.lng);
                    newCosts[vendor] = calculateShippingCost(dist);
                } else {
                    newCosts[vendor] = 2000;
                }
            });
            setShippingCosts(newCosts);
        }
    }, [userLocation, itemsByVendor]);

    const totalShipping = Object.values(shippingCosts).reduce((a, b) => a + b, 0);
    const grandTotal = totalPrice + totalShipping;
    const isFormValid = userLocation && formData.firstName && formData.lastName && formData.email && formData.phone;

    if (loadError) {
        return <div className="p-8 text-center text-red-500">Error loading Google Maps. Check your API Key.</div>
    }

    return (
        <div className="max-w-[1200px] mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-center">Finaliser votre commande</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column: Forms & Map */}
                <div className="space-y-6">
                    {/* 1. Facturation & Livraison */}
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
                            <User className="text-grandmax-blue" />
                            Informations Client
                        </h2>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Prénom</label>
                                <input
                                    type="text"
                                    name="firstName"
                                    value={formData.firstName}
                                    onChange={handleInputChange}
                                    className="w-full p-2 border rounded-md bg-gray-50 focus:ring-1 focus:ring-grandmax-blue outline-none"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                                <input
                                    type="text"
                                    name="lastName"
                                    value={formData.lastName}
                                    onChange={handleInputChange}
                                    className="w-full p-2 border rounded-md bg-gray-50 focus:ring-1 focus:ring-grandmax-blue outline-none"
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <div className="relative">
                                    <Mail size={16} className="absolute left-3 top-3 text-gray-400" />
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full pl-9 p-2 border rounded-md bg-gray-50 focus:ring-1 focus:ring-grandmax-blue outline-none"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Téléphone</label>
                                <div className="relative">
                                    <Phone size={16} className="absolute left-3 top-3 text-gray-400" />
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleInputChange}
                                        className="w-full pl-9 p-2 border rounded-md bg-gray-50 focus:ring-1 focus:ring-grandmax-blue outline-none"
                                    />
                                </div>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Adresse (Ligne 1)</label>
                            <div className="relative">
                                <Home size={16} className="absolute left-3 top-3 text-gray-400" />
                                <input
                                    type="text"
                                    name="address"
                                    value={formData.address}
                                    onChange={handleInputChange}
                                    className="w-full pl-9 p-2 border rounded-md bg-gray-50 focus:ring-1 focus:ring-grandmax-blue outline-none"
                                    placeholder="Numéro, Rue, Quartier..."
                                />
                            </div>
                        </div>
                    </div>

                    {/* 2. Map Geolocation */}
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
                            <MapPin className="text-grandmax-blue" />
                            Position de Livraison <span className="text-xs font-normal text-gray-500 ml-auto">(Obligatoire)</span>
                        </h2>

                        <div className="rounded-md overflow-hidden border border-gray-200 mb-4 relative">
                            {!isLoaded ? (
                                <div className="h-[300px] bg-gray-100 flex items-center justify-center text-gray-400">
                                    Chargement de la carte...
                                </div>
                            ) : (
                                <GoogleMap
                                    mapContainerStyle={{ width: '100%', height: '300px' }}
                                    center={userLocation || center}
                                    zoom={14}
                                    onLoad={onLoad}
                                    onUnmount={onUnmount}
                                    onClick={handleMapClick}
                                    options={{
                                        streetViewControl: false,
                                        mapTypeControl: false,
                                    }}
                                >
                                    {userLocation && (
                                        <Marker
                                            position={userLocation}
                                            draggable={true}
                                            onDragEnd={handleDragEnd}
                                        />
                                    )}
                                </GoogleMap>
                            )}
                            {loadingLocation && (
                                <div className="absolute inset-0 bg-white/50 flex items-center justify-center z-20">
                                    <span className="text-grandmax-blue font-bold">Localisation en cours...</span>
                                </div>
                            )}
                        </div>

                        <div className="flex gap-2 items-center bg-gray-50 p-3 rounded-md border text-sm text-gray-600">
                            <MapPin size={16} className="text-grandmax-blue shrink-0" />
                            <span className="font-mono">{coordsAddress || "Aucune position sélectionnée"}</span>
                        </div>
                        {!userLocation && (
                            <p className="text-xs text-orange-600 mt-2 flex items-center gap-1">
                                <AlertCircle size={12} />
                                Veuillez cliquer sur la carte ou autoriser la géolocalisation.
                            </p>
                        )}
                    </div>
                </div>

                {/* Right Column: Order Summary */}
                <div className="h-fit space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <h2 className="text-xl font-bold mb-6">Récapitulatif de Commande</h2>

                        <div className="space-y-4 mb-6 border-b pb-6">
                            <h3 className="font-bold text-gray-700 text-sm">Frais de livraison estimés:</h3>
                            {Object.entries(itemsByVendor).map(([vendor, items]) => (
                                <div key={vendor} className="flex justify-between text-sm">
                                    <div>
                                        <p className="font-medium text-gray-800">{vendor}</p>
                                        <p className="text-xs text-gray-500">{items.length} articles</p>
                                    </div>
                                    <div className="font-bold">
                                        {userLocation ? (
                                            <span className="text-grandmax-dark">${shippingCosts[vendor]?.toLocaleString() ?? 0}</span>
                                        ) : (
                                            <span className="text-gray-400 italic">--</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                            <span>Sous-total:</span>
                            <span>${totalPrice.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm text-gray-600 mb-6">
                            <span>Total Livraison:</span>
                            <span>${totalShipping.toLocaleString()}</span>
                        </div>

                        <div className="flex justify-between items-center text-2xl font-bold mb-8 pt-4 border-t">
                            <span>Total à Payer:</span>
                            <span className="text-grandmax-blue">${grandTotal.toLocaleString()}</span>
                        </div>

                        <button
                            disabled={!isFormValid}
                            className="w-full bg-grandmax-blue text-white py-4 rounded-md font-bold text-lg hover:bg-blue-600 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Payer Maintenant
                        </button>
                        {!isFormValid && (
                            <p className="text-xs text-center text-red-500 mt-2">
                                {!userLocation ? "Veuillez définir le lieu de livraison." : "Veuillez remplir tous les champs obligatoires."}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
