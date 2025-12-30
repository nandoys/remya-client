"use client";

import { useCart } from "@/lib/context/CartContext";
import { useOrder } from "@/lib/context/OrderContext";
import { useAuth, ProfileType } from "@/lib/context/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import { calculateDistance, calculateShippingCost, VENDOR_LOCATIONS } from "@/lib/shipping";
import { useState, useEffect, useCallback } from "react";
import { MapPin, AlertCircle, User, Mail, Phone, Home, ArrowRight, X } from "lucide-react";
import PhoneInput from "@/components/ui/PhoneInput";
import PasswordInput from "@/components/ui/PasswordInput";
import CustomSelect from "@/components/ui/CustomSelect";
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

import { Suspense } from "react";

function CheckoutContent() {
    const { itemsByVendor, totalPrice, clearCart } = useCart();
    const { user, register, login, isAuthenticated, profileTypes } = useAuth(); // Auth Hook
    const { createOrder } = useOrder();
    const router = useRouter();
    const searchParams = useSearchParams(); // Get URL params

    const [userLocation, setUserLocation] = useState<{ lat: number, lng: number } | null>(null);
    const [shippingCosts, setShippingCosts] = useState<Record<string, number>>({});
    const [loadingLocation, setLoadingLocation] = useState(false);

    // Form State - Extended for Registration
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        address: "",
        password: "", // New
        profileType: "ssid" as ProfileType // Default
    });

    const [coordsAddress, setCoordsAddress] = useState("");
    const [isAuthenticating, setIsAuthenticating] = useState(false);
    const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
    const [authError, setAuthError] = useState<string | null>(null);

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

    // Effect: Handle Profile Type from URL
    useEffect(() => {
        const selectedProfile = searchParams.get('selectedProfile');
        if (selectedProfile && ['ssid', 'bip', 'binom'].includes(selectedProfile.toLowerCase())) {
            setFormData(prev => ({ ...prev, profileType: selectedProfile.toLowerCase() as ProfileType }));
        }
    }, [searchParams]);

    // Effect: Pre-fill form if user is logged in
    useEffect(() => {
        if (user) {
            setFormData(prev => ({
                ...prev,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                phone: user.phone,
                profileType: user.profileType
            }));
        }
    }, [user]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        // Clear auth error when user types
        if (authError) setAuthError(null);
    };

    const handlePhoneChange = (fullNumber: string) => {
        setFormData(prev => ({ ...prev, phone: fullNumber }));
        if (authError) setAuthError(null);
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

    // Geolocation logic
    useEffect(() => {
        if (isLoaded && !userLocation) {
            setLoadingLocation(true);
            if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        const { latitude, longitude } = position.coords;
                        const pos = { lat: latitude, lng: longitude };
                        setUserLocation(pos);
                        setCoordsAddress(`Lat: ${latitude.toFixed(5)}, Lng: ${longitude.toFixed(5)}`);
                        if (map) { map.panTo(pos); map.setZoom(15); }
                        setLoadingLocation(false);
                    },
                    (error) => {
                        // Fallback logic
                        fetch("https://ipapi.co/json/")
                            .then(res => res.json())
                            .then(data => {
                                if (data.latitude && data.longitude) {
                                    const pos = { lat: data.latitude, lng: data.longitude };
                                    setUserLocation(pos);
                                    setCoordsAddress(`Lat: ${data.latitude}, Lng: ${data.longitude}`);
                                    if (map) { map.panTo(pos); map.setZoom(13); }
                                }
                            })
                            .finally(() => setLoadingLocation(false));
                    }
                );
            } else {
                // Fallback
                fetch("https://ipapi.co/json/").then(res => res.json()).then(data => {
                    if (data.latitude) setUserLocation({ lat: data.latitude, lng: data.longitude });
                }).finally(() => setLoadingLocation(false));
            }
        }
    }, [isLoaded, map]);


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

    // Dynamic Profile Costs
    const profilePrice = (!isAuthenticated && formData.profileType)
        ? (profileTypes.find(p => p.key === formData.profileType)?.price || 0)
        : 0;

    const grandTotal = totalPrice + totalShipping + profilePrice;

    // Validation: Require Password if not authenticated
    const isFormValid = userLocation && (
        isAuthenticated ||
        (authMode === 'register'
            ? (formData.firstName && formData.lastName && formData.email && formData.phone && formData.password)
            : (formData.email && formData.password))
    );

    if (loadError) return <div className="p-8 text-center text-red-500">Error loading Google Maps.</div>;

    const handleCheckout = async () => {
        if (!userLocation || !isFormValid) return;

        // 1. Authenticate if Guest
        if (!isAuthenticated) {
            setIsAuthenticating(true);
            setAuthError(null);
            // Simulate Recaptcha V3 Check
            console.log("Validating Recaptcha v3...");

            if (authMode === 'register') {
                const result = await register(formData);
                if (!result.success) {
                    setAuthError(result.error || "Erreur lors de l'inscription.");
                    setIsAuthenticating(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    return;
                }
            } else {
                const success = await login(formData.email, formData.password);
                if (!success) {
                    setAuthError("Email ou mot de passe incorrect.");
                    setIsAuthenticating(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    return;
                }
            }
        }

        // 2. Create Order
        const subOrders = Object.entries(itemsByVendor).map(([vendor, items]) => ({
            vendorName: vendor,
            items: items,
            status: 'PENDING' as any,
        }));

        try {
            const token = localStorage.getItem("grandmax_token") || undefined;
            const orderId = await createOrder({
                totalPrice: grandTotal,
                subOrders,
                customer: {
                    firstName: formData.firstName,
                    lastName: formData.lastName,
                    email: formData.email,
                    phone: formData.phone,
                    location: userLocation
                }
            }, token);

            clearCart();
            setIsAuthenticating(false);
            console.log("Order Created:", orderId);
            router.push(`/order/${orderId}`);
        } catch (error) {
            console.error("Order creation failed:", error);
            setAuthError("Une erreur est survenue lors de la création de la commande. Veuillez vérifier votre connexion et réessayer.");
            setIsAuthenticating(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <div className="max-w-[1200px] mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-center">Finaliser votre commande</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                    {/* Identity / Registration */}
                    <div className="bg-white p-6 rounded-lg shadow-sm border-t-4 border-grandmax-blue">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
                            <User className="text-grandmax-blue" />
                            {isAuthenticated ? "Compte Connecté" : "Création de Compte"}
                        </h2>

                        {!isAuthenticated && (
                            <>
                                <div className="flex p-1 bg-gray-100 rounded-lg mb-6">
                                    <button
                                        onClick={() => setAuthMode('register')}
                                        className={`flex-1 py-2 text-sm font-bold rounded-md transition ${authMode === 'register' ? 'bg-white text-grandmax-blue shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                                    >
                                        Inscription
                                    </button>
                                    <button
                                        onClick={() => setAuthMode('login')}
                                        className={`flex-1 py-2 text-sm font-bold rounded-md transition ${authMode === 'login' ? 'bg-white text-grandmax-blue shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
                                    >
                                        Connexion
                                    </button>
                                </div>
                                <div className="mb-6 p-3 bg-blue-50 text-sm text-blue-800 rounded border border-blue-100 text-center">
                                    {authMode === 'register' ? "Créez un compte pour suivre votre commande." : "Connectez-vous pour finaliser plus vite."}
                                </div>
                            </>
                        )}

                        {/* Auth Error Banner */}
                        {authError && (
                            <div className="mb-6 rounded-md bg-red-50 p-4 border border-red-200">
                                <div className="flex">
                                    <div className="flex-shrink-0">
                                        <AlertCircle className="h-5 w-5 text-red-400" aria-hidden="true" />
                                    </div>
                                    <div className="ml-3 flex-1">
                                        <p className="text-sm font-medium text-red-800">
                                            {authError}
                                        </p>
                                    </div>
                                    <div className="ml-auto pl-3">
                                        <button
                                            type="button"
                                            onClick={() => setAuthError(null)}
                                            className="inline-flex rounded-md bg-red-50 p-1.5 text-red-500 hover:bg-red-100"
                                        >
                                            <span className="sr-only">Fermer</span>
                                            <X className="h-5 w-5" aria-hidden="true" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {(isAuthenticated || authMode === 'register') && (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Prénom</label>
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleInputChange}
                                        disabled={isAuthenticated}
                                        className="w-full p-2 border rounded-md bg-gray-50 focus:ring-1 focus:ring-grandmax-blue outline-none disabled:text-gray-500"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleInputChange}
                                        disabled={isAuthenticated}
                                        className="w-full p-2 border rounded-md bg-gray-50 focus:ring-1 focus:ring-grandmax-blue outline-none disabled:text-gray-500"
                                    />
                                </div>
                            </div>
                        )}

                        <div className={`grid grid-cols-1 ${isAuthenticated || authMode === 'register' ? 'md:grid-cols-2' : ''} gap-4 mb-4`}>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                <input
                                    type="email" name="email" value={formData.email} onChange={handleInputChange} disabled={isAuthenticated}
                                    className="w-full p-2 border rounded-md bg-gray-50 outline-none disabled:text-gray-500"
                                />
                            </div>
                            {(isAuthenticated || authMode === 'register') && (
                                <div>
                                    <PhoneInput
                                        name="phone"
                                        label="Téléphone"
                                        value={formData.phone}
                                        onChange={handlePhoneChange}
                                        disabled={isAuthenticated}
                                    />
                                </div>
                            )}
                        </div>

                        {!isAuthenticated && (
                            <>
                                <PasswordInput
                                    name="password"
                                    label="Mot de passe"
                                    value={formData.password}
                                    onChange={handleInputChange}
                                    placeholder={authMode === 'register' ? "Créer un mot de passe" : "Entrez votre mot de passe"}
                                    showLockIcon={false}
                                />
                                {authMode === 'register' && (
                                    <>
                                        <CustomSelect
                                            name="profileType"
                                            label="Type de Profil"
                                            value={formData.profileType}
                                            onChange={(val) => setFormData(prev => ({ ...prev, profileType: val as ProfileType }))}
                                            options={profileTypes.length > 0 ? profileTypes : [
                                                { key: 'ssid', label: 'SSID (Réguliers)', price: 0, available: true },
                                                { key: 'bip', label: 'BIP (Privilégiés)', price: 10, available: false },
                                                { key: 'binom', label: 'BINOM (Premium)', price: 20, available: false },
                                            ]}
                                        />
                                        <div className="mt-2 text-xs text-blue-600 flex gap-4">
                                            <a href="/profile-types" className="hover:underline flex items-center gap-1 font-medium">
                                                Voir le détail des profils <ArrowRight size={12} />
                                            </a>
                                        </div>
                                    </>
                                )}
                            </>
                        )}

                        <div className="mt-4">
                            <label className="block text-sm font-medium text-gray-700 mb-1">Adresse (Ligne 1)</label>
                            <input
                                type="text" name="address" value={formData.address} onChange={handleInputChange}
                                className="w-full p-2 border rounded-md bg-gray-50 outline-none"
                                placeholder="Numéro, Rue, Quartier..."
                            />
                        </div>
                    </div>

                    {/* Map */}
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <h2 className="text-xl font-bold mb-6 flex items-center gap-2 border-b pb-2">
                            <MapPin className="text-grandmax-blue" />
                            Position de Livraison <span className="text-xs font-normal text-gray-500 ml-auto">(Obligatoire)</span>
                        </h2>
                        <div className="rounded-md overflow-hidden border border-gray-200 mb-4 h-[300px] relative">
                            {isLoaded ? (
                                <GoogleMap
                                    mapContainerStyle={{ width: '100%', height: '100%' }}
                                    center={userLocation || center}
                                    zoom={14}
                                    onLoad={onLoad}
                                    onUnmount={onUnmount}
                                    onClick={handleMapClick}
                                    options={{ streetViewControl: false, mapTypeControl: false }}
                                >
                                    {userLocation && <Marker position={userLocation} draggable={true} onDragEnd={handleDragEnd} />}
                                </GoogleMap>
                            ) : <div className="h-full flex items-center justify-center text-gray-400">Chargement de la carte...</div>}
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

                        {!isAuthenticated && (
                            <div className="flex justify-between items-center text-sm text-gray-600 mb-6 border-b pb-6">
                                <span>Abonnement {profileTypes.find(p => p.key === formData.profileType)?.label || formData.profileType}:</span>
                                <span>${profilePrice.toLocaleString()}</span>
                            </div>
                        )}

                        <div className="flex justify-between items-center text-2xl font-bold mb-8 pt-4">
                            <span>Total à Payer:</span>
                            <span className="text-grandmax-blue">${grandTotal.toLocaleString()}</span>
                        </div>

                        <button
                            disabled={!isFormValid || isAuthenticating}
                            onClick={handleCheckout}
                            className="w-full bg-grandmax-blue text-white py-4 rounded-md font-bold text-lg hover:bg-blue-600 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                        >
                            {isAuthenticating ? "Traitement..." : (isAuthenticated ? "Payer Maintenant" : (authMode === 'register' ? "S'inscrire & Payer" : "Se connecter & Payer"))}
                        </button>
                        {!isFormValid && (
                            <p className="text-xs text-center text-red-500 mt-2">
                                {!userLocation ? "Veuillez définir le lieu de livraison." : "Veuillez remplir tous les champs obligatoires."}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div >
    );
}

export default function CheckoutPage() {
    return (
        <Suspense fallback={<div className="p-8 text-center text-gray-500">Chargement du paiement...</div>}>
            <CheckoutContent />
        </Suspense>
    );
}

