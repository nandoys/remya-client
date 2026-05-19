"use client";

import { useCart } from "@/lib/context/CartContext";
import { useOrder } from "@/lib/context/OrderContext";
import { useAuth, ProfileType } from "@/lib/context/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import { getDeliveryQuote, DeliveryQuoteResponse, initKelPayPayment, initStripePayment } from "@/lib/api";
import { useState, useEffect, useCallback, useRef } from "react";
import { MapPin, AlertCircle, Home, ArrowRight, X, Loader2 } from "lucide-react";
import PhoneInput from "@/components/ui/PhoneInput";
import PasswordInput from "@/components/ui/PasswordInput";
import CustomSelect from "@/components/ui/CustomSelect";
import { GoogleMap, useJsApiLoader, Marker } from "@react-google-maps/api";
import { setCookie } from "@/lib/utils";

const containerStyle = {
    width: '100%',
    height: '400px'
};

const center = {
    lat: -4.2634,
    lng: 15.2429
};

const libraries = ["places"];

import { Suspense } from "react";

function CheckoutContent() {
    const { itemsByVendor, totalPrice, subTotal, clearCart } = useCart();
    const { user, register, login, isAuthenticated, profileTypes } = useAuth(); // Auth Hook
    const { createOrder } = useOrder();
    const router = useRouter();
    const searchParams = useSearchParams(); // Get URL params

    const [userLocation, setUserLocation] = useState<{ lat: number, lng: number } | null>(null);
    const [deliveryQuote, setDeliveryQuote] = useState<DeliveryQuoteResponse['data'] | null>(null);
    const [isCalculatingShipping, setIsCalculatingShipping] = useState(false);
    const [shippingError, setShippingError] = useState<string | null>(null);
    const [loadingLocation, setLoadingLocation] = useState(false);

    // Form State - Extended for Registration & Billing & Shipping
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",

        password: "", // New
        profileType: "ssid" as ProfileType, // Default

        // Billing Details (WooCommerce Standard)
        billingFirstName: "",
        billingLastName: "",
        billingCountry: "CD", // Default DR Congo 
        billingAddress1: "",
        billingAddress2: "",
        billingCity: "",
        billingState: "Kinshasa", // Default
        billingPostcode: "",
        billingCompany: "",

        // Shipping Details
        shippingFirstName: "",
        shippingLastName: "",
        shippingCompany: "",
        shippingCountry: "CD",
        shippingAddress1: "",
        shippingAddress2: "",
        shippingCity: "",
        shippingState: "Kinshasa",
        shippingPostcode: "",

        // Optional Contact Details
        billingEmail: "",
        billingPhone: "",
        shippingEmail: "",
        shippingPhone: ""
    });

    const [shipToDifferentAddress, setShipToDifferentAddress] = useState(false);

    const [coordsAddress, setCoordsAddress] = useState("");
    const [isAuthenticating, setIsAuthenticating] = useState(false);
    const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
    const [authError, setAuthError] = useState<string | null>(null);
    const [showErrors, setShowErrors] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState<string>("");
    const [tld, setTld] = useState<string>("com");
    const [isRedirecting, setIsRedirecting] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    const [showSlowMessage, setShowSlowMessage] = useState(false);
    const [kelPayMobileNumber, setKelPayMobileNumber] = useState("");

    const [productLocationModal, setProductLocationModal] = useState<{
        isOpen: boolean;
        productName: string;
        lat: number;
        lng: number;
    } | null>(null);

    useEffect(() => {
        if (typeof window !== "undefined") {
            const hostname = window.location.hostname;
            if (hostname.endsWith(".ca")) {
                setTld("ca");
                setPaymentMethod("stripe");
            } else {
                setTld("com");
                setPaymentMethod("kelpay");
            }
        }
    }, []);

    // ... (keep existing maps code) ...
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
                billingFirstName: user.firstName,
                billingLastName: user.lastName,
                billingEmail: user.email,
                billingPhone: user.phone,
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

    // ... (keep existing map handlers & geolocation) ...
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
    const handleManualLocation = (retryLowAccuracy = false) => {
        setLoadingLocation(true);
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    const pos = { lat: latitude, lng: longitude };
                    setUserLocation(pos);
                    setCoordsAddress(`Lat: ${latitude.toFixed(5)}, Lng: ${longitude.toFixed(5)}`);
                    if (map) { map.panTo(pos); map.setZoom(16); }
                    setLoadingLocation(false);
                },
                (error) => {
                    console.error("Manual geolocation failed", error);

                    // Retry with low accuracy if it was a timeout or unknown error and we haven't retried yet
                    if (!retryLowAccuracy && (error.code === error.TIMEOUT || error.code === error.POSITION_UNAVAILABLE || !error.code)) {
                        console.log("Retrying with low accuracy...");
                        handleManualLocation(true);
                        return;
                    }

                    let errorMessage = "Impossible de récupérer votre position.";
                    switch (error.code) {
                        case error.PERMISSION_DENIED:
                            errorMessage = "Vous avez refusé la demande de géolocalisation. Veuillez l'activer dans les paramètres de votre navigateur.";
                            break;
                        case error.POSITION_UNAVAILABLE:
                            errorMessage = "Les informations de localisation sont indisponibles. Assurez-vous que votre GPS est activé.";
                            break;
                        case error.TIMEOUT:
                            errorMessage = "La demande de localisation a expiré. Veuillez réessayer.";
                            break;
                        default:
                            errorMessage = `Une erreur inconnue est survenue (${error.message || "Code inconnu"}).`;
                    }
                    alert(errorMessage);
                    setLoadingLocation(false);
                },
                {
                    enableHighAccuracy: !retryLowAccuracy,
                    timeout: retryLowAccuracy ? 10000 : 5000,
                    maximumAge: 0
                }
            );
        } else {
            alert("La géolocalisation n'est pas supportée par votre navigateur.");
            setLoadingLocation(false);
        }
    };

    useEffect(() => {
        if (isLoaded && !userLocation) {
            // Fallback logic for initial load if needed, otherwise empty to respect privacy until action
        }
    }, [isLoaded, map]);


    // Geocoding Logic
    const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

    useEffect(() => {
        if (!isLoaded || !map) return;

        const geocodeAddress = async () => {
            const geocoder = new google.maps.Geocoder();

            // Determine active address fields
            const activeAddress = shipToDifferentAddress ? {
                address1: formData.shippingAddress1,
                address2: formData.shippingAddress2,
                city: formData.shippingCity,
                state: formData.shippingState,
                country: formData.shippingCountry,
                postcode: formData.shippingPostcode
            } : {
                address1: formData.billingAddress1,
                address2: formData.billingAddress2,
                city: formData.billingCity,
                state: formData.billingState,
                country: formData.billingCountry,
                postcode: formData.billingPostcode
            };

            // Basic validation: need at least address1, city, and country to try geocoding
            if (!activeAddress.address1 || !activeAddress.city || !activeAddress.country) return;

            const addressString = `${activeAddress.address1}, ${activeAddress.city}, ${activeAddress.country}`;

            setLoadingLocation(true);

            geocoder.geocode({ address: addressString }, (results, status) => {
                setLoadingLocation(false);
                if (status === "OK" && results && results[0]) {
                    const location = results[0].geometry.location;
                    const pos = { lat: location.lat(), lng: location.lng() };

                    setUserLocation(pos);
                    setCoordsAddress(results[0].formatted_address); // Use formatted address from Google

                    map.panTo(pos);
                    map.setZoom(16);
                } else {
                    console.warn("Geocoding failed due to: " + status);
                    // Don't clear userLocation here to allow manual map adjustment if geocoding fails
                }
            });
        };

        // Debounce
        if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);

        debounceTimerRef.current = setTimeout(() => {
            geocodeAddress();
        }, 1500); // 1.5s debounce

        return () => {
            if (debounceTimerRef.current) clearTimeout(debounceTimerRef.current);
        };

    }, [
        isLoaded,
        map,
        shipToDifferentAddress,
        formData.billingAddress1, formData.billingCity, formData.billingCountry, formData.billingState, // Billing deps
        formData.shippingAddress1, formData.shippingCity, formData.shippingCountry, formData.shippingState // Shipping deps
    ]);

    // Update shipping quote when location or cart changes
    useEffect(() => {
        if (userLocation && itemsByVendor) {
            const fetchQuote = async () => {
                setIsCalculatingShipping(true);
                setShippingError(null);
                try {
                    const allItems: { productId: string | number, quantity: number }[] = [];
                    const vatCartItems: { product_id: string | number; variation_id?: string | number; quantity: number }[] = [];

                    Object.values(itemsByVendor).forEach(items => {
                        items.forEach(item => {
                            allItems.push({
                                productId: item.id,
                                quantity: item.quantity
                            });

                            vatCartItems.push({
                                product_id: item.id,
                                variation_id: item.variant?.id || 0, // 0 if no variation
                                quantity: item.quantity
                            });
                        });
                    });

                    if (allItems.length === 0) {
                        setIsCalculatingShipping(false);
                        return;
                    }

                    // Prepare addresses for VAT
                    // Use shipping address if "Ship to different" is checked, otherwise billing
                    const shippingAddress = shipToDifferentAddress ? {
                        country: formData.shippingCountry || "CD",
                        state: formData.shippingState || "KN", // Default or user input
                        city: formData.shippingCity || "Kinshasa",
                        postcode: formData.shippingPostcode || "0000",
                        address_1: formData.shippingAddress1 || "",
                        address_2: formData.shippingAddress2 || ""
                    } : {
                        country: formData.billingCountry || "CD",
                        state: formData.billingState || "KN",
                        city: formData.billingCity || "Kinshasa",
                        postcode: formData.billingPostcode || "0000",
                        address_1: formData.billingAddress1 || "",
                        address_2: formData.billingAddress2 || ""
                    };

                    const billingAddress = {
                        country: formData.billingCountry || "CD",
                        state: formData.billingState || "KN",
                        city: formData.billingCity || "Kinshasa",
                        postcode: formData.billingPostcode || "0000",
                        address_1: formData.billingAddress1 || "",
                        address_2: formData.billingAddress2 || ""
                    };

                    const response = await getDeliveryQuote({
                        customerLat: userLocation.lat,
                        customerLng: userLocation.lng,
                        items: allItems,
                        vat: {
                            cart: vatCartItems,
                            shipping: shippingAddress,
                            billing: billingAddress,
                            shipping_method: "flat_rate:1", // Default method? Or should be dynamic?
                            coupons: [] // No coupons implemented yet?
                        }
                    });

                    if (response.success) {
                        setDeliveryQuote(response.data as DeliveryQuoteResponse['data']);
                    } else {
                        setDeliveryQuote(null);
                        setShippingError(typeof response.data === 'string' ? response.data : (response as any).message || "Calcul itinéraire impossible");
                    }
                } catch (error) {
                    console.error("Error fetching shipping quote:", error);
                    setShippingError("Erreur lors du calcul des frais de livraison.");
                } finally {
                    setIsCalculatingShipping(false);
                }
            };

            fetchQuote();
        }
    }, [userLocation, itemsByVendor]);

    const totalShipping = deliveryQuote?.price || 0;
    const totalDistance = deliveryQuote?.distanceKm || 0;

    // Dynamic Profile Costs
    const profilePrice = (!isAuthenticated && formData.profileType)
        ? (profileTypes.find(p => p.key === formData.profileType)?.price || 0)
        : 0;

    const totalVat = totalPrice - subTotal;
    const grandTotal = totalPrice + totalShipping + profilePrice;

    // Validation
    const isBillingValid = formData.billingAddress1 && formData.billingCity && formData.billingCountry && formData.billingEmail && formData.billingPhone && formData.billingState && formData.billingPostcode && formData.billingFirstName && formData.billingLastName;
    const isShippingValid = !shipToDifferentAddress || (formData.shippingAddress1 && formData.shippingCity && formData.shippingCountry && formData.shippingFirstName && formData.shippingLastName && formData.shippingEmail && formData.shippingPhone && formData.shippingState && formData.shippingPostcode);

    const isIdentityValid = isAuthenticated || (
        authMode === 'register' ?
            (formData.firstName && formData.lastName && formData.email && formData.phone && formData.password) :
            (formData.email && formData.password)
    );
    // If NOT authenticated, we only validate identity.
    // If authenticated, we require full form (Location + Billing + Shipping).
    const isKelPayReady = paymentMethod !== 'kelpay' || kelPayMobileNumber.length >= 9;
    const isFormValid = isAuthenticated
        ? (userLocation && isIdentityValid && isBillingValid && isShippingValid && paymentMethod && deliveryQuote && isKelPayReady)
        : isIdentityValid;

    if (loadError) return <div className="p-8 text-center text-red-500">Error loading Google Maps.</div>;

    const handleCheckout = async () => {
        if (isProcessing) return;

        if (!isFormValid) {
            setShowErrors(true);
            return;
        }

        setIsProcessing(true);

        // 1. Authenticate if Guest
        if (!isAuthenticated) {
            setIsAuthenticating(true);
            setAuthError(null);

            if (authMode === 'register') {
                const result = await register(formData);
                if (!result.success) {
                    setAuthError(result.error || "Erreur lors de l'inscription.");
                    setIsAuthenticating(false);
                    setIsProcessing(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    return;
                }
            } else {
                const success = await login(formData.email, formData.password);
                if (!success) {
                    setAuthError("Email ou mot de passe incorrect.");
                    setIsAuthenticating(false);
                    setIsProcessing(false);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    return;
                }
            }

            // Stop here if we just authenticated.
            setIsAuthenticating(false);
            setIsProcessing(false);
            return;
        }

        // 2. Pre-check for Address (Double check)
        if (!userLocation && isAuthenticated) {
            alert("Veuillez définir le lieu de livraison.");
            setIsProcessing(false);
            return;
        }

        setIsAuthenticating(true);

        // 3. Create Order
        const subOrders = Object.entries(itemsByVendor).map(([vendor, items]) => ({
            vendorName: vendor,
            items: items,
            status: 'PENDING' as any,
        }));

        let orderId: string | null = null;
        try {
            const token = localStorage.getItem("grandmax_token") || undefined;
            orderId = await createOrder({
                totalPrice: grandTotal,
                subOrders,
                paymentMethod,
                customer: {
                    location: userLocation,
                    billing: {
                        first_name: formData.billingFirstName,
                        last_name: formData.billingLastName,
                        company: formData.billingCompany,
                        address_1: formData.billingAddress1,
                        address_2: formData.billingAddress2,
                        city: formData.billingCity,
                        state: formData.billingState,
                        postcode: formData.billingPostcode,
                        country: formData.billingCountry,
                        email: formData.billingEmail || formData.email,
                        phone: formData.billingPhone || formData.phone
                    },
                    shipping: {
                        first_name: shipToDifferentAddress ? formData.shippingFirstName : formData.billingFirstName,
                        last_name: shipToDifferentAddress ? formData.shippingLastName : formData.billingLastName,
                        company: shipToDifferentAddress ? formData.shippingCompany : formData.billingCompany,
                        address_1: shipToDifferentAddress ? formData.shippingAddress1 : formData.billingAddress1,
                        address_2: shipToDifferentAddress ? formData.shippingAddress2 : formData.billingAddress2,
                        city: shipToDifferentAddress ? formData.shippingCity : formData.billingCity,
                        state: shipToDifferentAddress ? formData.shippingState : formData.billingState,
                        postcode: shipToDifferentAddress ? formData.shippingPostcode : formData.billingPostcode,
                        country: shipToDifferentAddress ? formData.shippingCountry : formData.billingCountry,
                        email: shipToDifferentAddress ? formData.shippingEmail : (formData.billingEmail || formData.email),
                        phone: shipToDifferentAddress ? formData.shippingPhone : (formData.billingPhone || formData.phone)
                    }
                }
            }, token);

            // 4. Handle Payment Initialization
            let redirectUrl: string | null = null;
            const slowTimer = setTimeout(() => setShowSlowMessage(true), 6000);

            try {
                if (paymentMethod === 'kelpay') {
                    try {
                        const initResult = await initKelPayPayment(orderId, kelPayMobileNumber);
                        if (!initResult.success) {
                            throw new Error(typeof initResult.data === 'string' ? initResult.data : "Échec de l'initialisation du paiement.");
                        }
                        // KelPay pushes to the mobile — no redirect URL, go to order page
                    } catch (err: any) {
                        console.error("KelPay Init Failed:", err);
                        throw err;
                    }
                } else if (paymentMethod === 'stripe') {
                    try {
                        const initResult = await initStripePayment(orderId);
                        if (initResult.success && typeof initResult.data === 'object' && initResult.data.payment_url) {
                            redirectUrl = initResult.data.payment_url;
                        } else {
                            throw new Error(typeof initResult.data === 'string' ? initResult.data : "Échec de l'initialisation du paiement Stripe.");
                        }
                    } catch (err: any) {
                        console.error("Stripe Failed:", err);
                        throw err;
                    }
                }
            } finally {
                clearTimeout(slowTimer);
                setShowSlowMessage(false);
            }

            // 5. Finalize (AFTER fetch is done)
            setIsRedirecting(true);
            clearCart();
            setIsAuthenticating(false);
            setIsProcessing(false);

            if (redirectUrl) {
                window.location.href = redirectUrl;
            } else {
                router.push(`/order/${orderId}`);
            }

        } catch (error: any) {
            console.error("Checkout process failed:", error);

            if (orderId) {
                // If order was created, redirect to order page with flash error
                setCookie('payment_error', error.message || "Une erreur est survenue lors du paiement.", 1);
                clearCart();
                setIsAuthenticating(false);
                setIsProcessing(false);
                router.push(`/order/${orderId}`);
            } else {
                setAuthError(error.message || "Une erreur est survenue lors de la création de la commande. Veuillez vérifier votre connexion et réessayer.");
                setIsAuthenticating(false);
                setIsProcessing(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }
    };

    return (
        <div className="max-w-[1200px] mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8 text-center">Finaliser votre commande</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Column (Forms) */}
                <div className="space-y-6">
                    {/* Auth Error Banner - Visible to ALL users */}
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

                    {/* Identity / Registration */}

                    {!isAuthenticated && (
                        <div className="bg-white p-6 rounded-lg shadow-sm border-t-4 border-grandmax-blue">
                            {/* ... Identity Form Content ... */}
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

                            {(!isAuthenticated && authMode === 'register') && (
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

                            <div className={`grid grid-cols-1 ${!isAuthenticated && authMode === 'register' ? 'md:grid-cols-2' : ''} gap-4 mb-4`}>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                                    <input
                                        type="email" name="email" value={formData.email} onChange={handleInputChange} disabled={isAuthenticated}
                                        className="w-full p-2 border rounded-md bg-gray-50 outline-none disabled:text-gray-500"
                                    />
                                </div>
                                {(authMode === 'register' && !isAuthenticated) && (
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


                            {/* Auth Button (Appears here for Guest) */}
                            {!isAuthenticated && (
                                <button
                                    disabled={isAuthenticating}
                                    onClick={handleCheckout}
                                    className="w-full mt-6 bg-grandmax-blue text-white py-3 rounded-md font-bold text-lg hover:bg-blue-600 transition shadow-lg disabled:opacity-50 flex justify-center items-center gap-2"
                                >
                                    {isAuthenticating ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            <span>{authMode === 'register' ? "Inscription..." : "Connexion..."}</span>
                                        </>
                                    ) : (authMode === 'register' ? "S'inscrire" : "Se connecter")}
                                </button>
                            )}
                        </div>
                    )}

                    {/* Billing Details - Visible only if Authenticated */}
                    {isAuthenticated && (
                        <div className="bg-white p-6 rounded-lg shadow-sm border-t-4 border-gray-700">
                            <h2 className="text-xl font-bold mb-6 flex items-center gap-2 border-b pb-2 text-gray-800">
                                <Home className="text-gray-700" />
                                Détails de facturation
                            </h2>

                            <div className="space-y-4">

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Prénom <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text" name="billingFirstName" value={formData.billingFirstName} onChange={handleInputChange}
                                            className={`w-full p-2 border rounded-md bg-gray-50 outline-none ${showErrors && !formData.billingFirstName ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                        />
                                        {showErrors && !formData.billingFirstName && <p className="text-xs text-red-500 mt-1">Le prénom est obligatoire.</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Nom <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text" name="billingLastName" value={formData.billingLastName} onChange={handleInputChange}
                                            className={`w-full p-2 border rounded-md bg-gray-50 outline-none ${showErrors && !formData.billingLastName ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                        />
                                        {showErrors && !formData.billingLastName && <p className="text-xs text-red-500 mt-1">Le nom est obligatoire.</p>}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Email <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="email" name="billingEmail" value={formData.billingEmail} onChange={handleInputChange}
                                            className={`w-full p-2 border rounded-md bg-gray-50 outline-none ${showErrors && !formData.billingEmail ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                            placeholder="Pour la facturation"
                                        />
                                        {showErrors && !formData.billingEmail && <p className="text-xs text-red-500 mt-1">L'email de facturation est obligatoire.</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Téléphone <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="tel" name="billingPhone" value={formData.billingPhone} onChange={handleInputChange}
                                            className={`w-full p-2 border rounded-md bg-gray-50 outline-none ${showErrors && !formData.billingPhone ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                            placeholder="Pour la facturation"
                                        />
                                        {showErrors && !formData.billingPhone && <p className="text-xs text-red-500 mt-1">Le téléphone de facturation est obligatoire.</p>}
                                    </div>
                                </div>

                                <div className="col-span-1">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Entreprise (Optionnel)</label>
                                    <input
                                        type="text" name="billingCompany" value={formData.billingCompany} onChange={handleInputChange}
                                        className="w-full p-2 border rounded-md bg-gray-50 outline-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Pays / Région <span className="text-red-500">*</span>
                                    </label>
                                    <div className={showErrors && !formData.billingCountry ? 'ring-1 ring-red-500 rounded-md' : ''}>
                                        <CustomSelect
                                            name="billingCountry"
                                            value={formData.billingCountry}
                                            onChange={(value) => handleInputChange({ target: { name: 'billingCountry', value } } as any)}
                                            options={[
                                                { key: "CA", label: "Canada", icon: <span className="text-xl">🇨🇦</span>, description: "Canada" },
                                                { key: "CD", label: "Congo (Kinshasa)", icon: <span className="text-xl">🇨🇩</span>, description: "République Démocratique du Congo" }
                                            ]}
                                            placeholder="Sélectionner un pays"
                                        />
                                    </div>
                                    {showErrors && !formData.billingCountry && <p className="text-xs text-red-500 mt-1">Le pays est obligatoire.</p>}
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Adresse (Numéro, Rue et Quartier) <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text" name="billingAddress1" value={formData.billingAddress1} onChange={handleInputChange}
                                        className={`w-full p-2 border rounded-md bg-gray-50 outline-none mb-2 ${showErrors && !formData.billingAddress1 ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                        placeholder="11, rue de la paix, prince de liège"
                                    />
                                    {showErrors && !formData.billingAddress1 && <p className="text-xs text-red-500 mb-2">L'adresse est obligatoire.</p>}
                                    <input
                                        type="text" name="billingAddress2" value={formData.billingAddress2} onChange={handleInputChange}
                                        className="w-full p-2 border rounded-md bg-gray-50 outline-none"
                                        placeholder="Appartement, suite, unité, etc. (optionnel)"
                                    />
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Ville <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text" name="billingCity" value={formData.billingCity} onChange={handleInputChange}
                                            className={`w-full p-2 border rounded-md bg-gray-50 outline-none ${showErrors && !formData.billingCity ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                        />
                                        {showErrors && !formData.billingCity && <p className="text-xs text-red-500 mt-1">La ville est obligatoire.</p>}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            État / Région <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text" name="billingState" value={formData.billingState} onChange={handleInputChange}
                                            className={`w-full p-2 border rounded-md bg-gray-50 outline-none ${showErrors && !formData.billingState ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                        />
                                        {showErrors && !formData.billingState && <p className="text-xs text-red-500 mt-1">L'état/région est obligatoire.</p>}
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">
                                            Code postal <span className="text-red-500">*</span>
                                        </label>
                                        <input
                                            type="text" name="billingPostcode" value={formData.billingPostcode} onChange={handleInputChange}
                                            className={`w-full p-2 border rounded-md bg-gray-50 outline-none ${showErrors && !formData.billingPostcode ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                        />
                                        {showErrors && !formData.billingPostcode && <p className="text-xs text-red-500 mt-1">Le code postal est obligatoire.</p>}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Shipping Checkbox */}
                    {isAuthenticated && (
                        <div className="mt-6 border-t pt-4">
                            <label className="flex items-center gap-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={shipToDifferentAddress}
                                    onChange={(e) => setShipToDifferentAddress(e.target.checked)}
                                    className="w-5 h-5 text-grandmax-blue rounded focus:ring-grandmax-blue"
                                />
                                <span className="font-bold text-gray-900 uppercase">Expédier à une adresse différente ?</span>
                            </label>
                        </div>
                    )}

                    {/* Shipping Details - Conditional */}
                    {shipToDifferentAddress && (
                        <div className="bg-white p-6 rounded-lg shadow-sm border-t-4 border-gray-700 animate-in slide-in-from-top-2">
                            <h3 className="text-lg font-bold text-gray-800 mb-4">Détails de livraison</h3>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Prénom <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text" name="shippingFirstName" value={formData.shippingFirstName} onChange={handleInputChange}
                                        className={`w-full p-2 border rounded-md bg-gray-50 outline-none ${showErrors && shipToDifferentAddress && !formData.shippingFirstName ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                    />
                                    {showErrors && shipToDifferentAddress && !formData.shippingFirstName && <p className="text-xs text-red-500 mt-1">Le prénom de livraison est obligatoire.</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Nom <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text" name="shippingLastName" value={formData.shippingLastName} onChange={handleInputChange}
                                        className={`w-full p-2 border rounded-md bg-gray-50 outline-none ${showErrors && shipToDifferentAddress && !formData.shippingLastName ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                    />
                                    {showErrors && shipToDifferentAddress && !formData.shippingLastName && <p className="text-xs text-red-500 mt-1">Le nom de livraison est obligatoire.</p>}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Email <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="email" name="shippingEmail" value={formData.shippingEmail} onChange={handleInputChange}
                                        className={`w-full p-2 border rounded-md bg-gray-50 outline-none ${showErrors && shipToDifferentAddress && !formData.shippingEmail ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                        placeholder="Pour la livraison"
                                    />
                                    {showErrors && shipToDifferentAddress && !formData.shippingEmail && <p className="text-xs text-red-500 mt-1">L'email de livraison est obligatoire.</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Téléphone <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="tel" name="shippingPhone" value={formData.shippingPhone} onChange={handleInputChange}
                                        className={`w-full p-2 border rounded-md bg-gray-50 outline-none ${showErrors && shipToDifferentAddress && !formData.shippingPhone ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                        placeholder="Pour la livraison"
                                    />
                                    {showErrors && shipToDifferentAddress && !formData.shippingPhone && <p className="text-xs text-red-500 mt-1">Le téléphone de livraison est obligatoire.</p>}
                                </div>
                            </div>

                            <div className="col-span-1">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Entreprise (Optionnel)</label>
                                <input
                                    type="text" name="shippingCompany" value={formData.shippingCompany} onChange={handleInputChange}
                                    className="w-full p-2 border rounded-md bg-gray-50 outline-none"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Pays / Région <span className="text-red-500">*</span>
                                </label>
                                <div className={showErrors && shipToDifferentAddress && !formData.shippingCountry ? 'ring-1 ring-red-500 rounded-md' : ''}>
                                    <CustomSelect
                                        name="shippingCountry"
                                        value={formData.shippingCountry}
                                        onChange={(value) => handleInputChange({ target: { name: 'shippingCountry', value } } as any)}
                                        options={[
                                            { key: "CA", label: "Canada", icon: <span className="text-xl">🇨🇦</span>, description: "Canada" },
                                            { key: "CD", label: "Congo (Kinshasa)", icon: <span className="text-xl">🇨🇩</span>, description: "République Démocratique du Congo" }
                                        ]}
                                        placeholder="Sélectionner un pays"
                                    />
                                </div>
                                {showErrors && shipToDifferentAddress && !formData.shippingCountry && <p className="text-xs text-red-500 mt-1">Le pays de livraison est obligatoire.</p>}
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Adresse (Numéro, Rue et Quartier) <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text" name="shippingAddress1" value={formData.shippingAddress1} onChange={handleInputChange}
                                    className={`w-full p-2 border rounded-md bg-gray-50 outline-none mb-2 ${showErrors && shipToDifferentAddress && !formData.shippingAddress1 ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                    placeholder="11, rue de la paix, prince de liège"
                                />
                                {showErrors && shipToDifferentAddress && !formData.shippingAddress1 && <p className="text-xs text-red-500 mb-2">L'adresse de livraison est obligatoire.</p>}
                                <input
                                    type="text" name="shippingAddress2" value={formData.shippingAddress2} onChange={handleInputChange}
                                    className="w-full p-2 border rounded-md bg-gray-50 outline-none"
                                    placeholder="Appartement, suite, unité, etc. (optionnel)"
                                />
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Ville <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text" name="shippingCity" value={formData.shippingCity} onChange={handleInputChange}
                                        className={`w-full p-2 border rounded-md bg-gray-50 outline-none ${showErrors && shipToDifferentAddress && !formData.shippingCity ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                    />
                                    {showErrors && shipToDifferentAddress && !formData.shippingCity && <p className="text-xs text-red-500 mt-1">La ville de livraison est obligatoire.</p>}
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        État / Région <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text" name="shippingState" value={formData.shippingState} onChange={handleInputChange}
                                        className={`w-full p-2 border rounded-md bg-gray-50 outline-none ${showErrors && shipToDifferentAddress && !formData.shippingState ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                    />
                                    {showErrors && shipToDifferentAddress && !formData.shippingState && <p className="text-xs text-red-500 mt-1">L'état/région de livraison est obligatoire.</p>}
                                </div>
                                <div className="col-span-2 md:col-span-1">
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        Code postal <span className="text-red-500">*</span>
                                    </label>
                                    <input
                                        type="text" name="shippingPostcode" value={formData.shippingPostcode} onChange={handleInputChange}
                                        className={`w-full p-2 border rounded-md bg-gray-50 outline-none ${showErrors && shipToDifferentAddress && !formData.shippingPostcode ? 'border-red-500 ring-1 ring-red-500' : ''}`}
                                    />
                                    {showErrors && shipToDifferentAddress && !formData.shippingPostcode && <p className="text-xs text-red-500 mt-1">Le code postal de livraison est obligatoire.</p>}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Map */}
                    {isAuthenticated && (
                        <div className="bg-white p-6 rounded-lg shadow-sm">
                            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
                                <h2 className="text-xl font-bold flex items-center gap-2">
                                    <MapPin className="text-grandmax-blue" />
                                    Lieu de Livraison <span className="text-xs font-normal text-gray-500 hidden sm:inline">(Sur la carte)</span>
                                </h2>
                                <button
                                    onClick={() => handleManualLocation(false)}
                                    className="text-sm bg-blue-50 text-grandmax-blue px-3 py-1.5 rounded-full font-medium hover:bg-blue-100 transition flex items-center gap-1"
                                >
                                    <MapPin size={14} /> Utiliser ma position
                                </button>
                            </div>

                            <p className="text-sm text-gray-600 mb-4 bg-yellow-50 p-2 rounded border border-yellow-100">
                                💡 <strong>Astuce :</strong> Vous pouvez déplacer le marqueur rouge 📍 sur la carte pour préciser votre position exacte.
                            </p>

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
                    )}
                </div>

                {/* Right Column: Order Summary */}
                <div className="h-fit space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-sm">
                        <h2 className="text-xl font-bold mb-6">Récapitulatif de Commande</h2>
                        <div className="space-y-4 mb-6 border-b pb-6">
                            <h3 className="font-bold text-gray-700 text-sm">Articles par vendeur:</h3>
                            {Object.entries(itemsByVendor).map(([vendor, items]) => (
                                <div key={vendor} className="mb-4 last:mb-0">
                                    <p className="font-medium text-gray-800 bg-gray-50 p-2 rounded mb-2 text-sm">{vendor}</p>
                                    <div className="space-y-3 pl-2">
                                        {items.map((item, idx) => (
                                            <div key={`${item.id}-${idx}`} className="flex justify-between items-start text-sm border-b border-dashed border-gray-100 last:border-0 pb-2 last:pb-0">
                                                <div className="flex-1">
                                                    <p className="font-semibold text-gray-700">{item.title}</p>
                                                    <p className="text-xs text-gray-500">
                                                        {item.quantity} x ${(item.salePrice || item.price).toLocaleString()}
                                                    </p>
                                                    {(item.tax?.vatAmount || 0) > 0 && (
                                                        <p className="text-[10px] text-gray-500">
                                                            dont TVA: {((item.tax?.vatAmount || 0) * item.quantity).toLocaleString()}
                                                        </p>
                                                    )}
                                                    {(item.lat !== undefined && item.lng !== undefined) && (
                                                        <button
                                                            onClick={() => {
                                                                const lat = Number(item.lat);
                                                                const lng = Number(item.lng);
                                                                if (!isNaN(lat) && !isNaN(lng)) {
                                                                    setProductLocationModal({
                                                                        isOpen: true,
                                                                        productName: item.title,
                                                                        lat: lat,
                                                                        lng: lng
                                                                    });
                                                                } else {
                                                                    alert("Localisation indisponible pour ce produit");
                                                                }
                                                            }}
                                                            className="text-xs text-blue-500 hover:text-blue-700 flex items-center gap-1 mt-1 font-medium transition-colors"
                                                        >
                                                            <MapPin size={10} />
                                                            Voir emplacement
                                                        </button>
                                                    )}
                                                </div>
                                                <div className="text-right">
                                                    <span className="font-bold text-gray-900">
                                                        ${((item.salePrice || item.price) * item.quantity).toLocaleString()}
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                            <span>Sous-total (HT):</span>
                            <span>${subTotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                            <span>TVA:</span>
                            <span>${totalVat.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between items-center text-sm text-gray-600 mb-2">
                            <span>Frais de Livraison:</span>
                            <span>
                                {isCalculatingShipping ? (
                                    <span className="flex items-center gap-1 text-blue-500">
                                        <Loader2 size={14} className="animate-spin" />
                                        Calcul...
                                    </span>
                                ) : shippingError ? (
                                    <span className="text-red-500 text-xs text-right font-normal">{shippingError}</span>
                                ) : deliveryQuote ? (
                                    `$${totalShipping.toLocaleString()}`
                                ) : (
                                    <span className="text-gray-400 italic">--</span>
                                )}
                            </span>
                        </div>
                        {deliveryQuote && totalDistance > 0 && (
                            <div className="space-y-1 mb-6 italic">
                                <div className="flex justify-between items-center text-xs text-gray-400">
                                    <span>Distance totale parcours:</span>
                                    <span>{totalDistance.toFixed(1)} km</span>
                                </div>
                                {deliveryQuote?.vehicle && (
                                    <div className="flex justify-between items-center text-xs text-gray-400">
                                        <span>Type de véhicule:</span>
                                        <span className="capitalize">{deliveryQuote.vehicle}</span>
                                    </div>
                                )}
                            </div>
                        )}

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

                        {isAuthenticated && (
                            <div className="mb-6 space-y-4">
                                <h3 className="font-bold text-gray-700 text-sm border-b pb-2 uppercase">Moyen de paiement</h3>
                                {tld === "ca" ? (
                                    <div className={`p-4 border rounded-lg flex items-center gap-3 cursor-pointer transition ${paymentMethod === 'stripe' ? 'border-grandmax-blue bg-blue-50 ring-1 ring-grandmax-blue' : 'border-gray-200 hover:border-gray-300'}`}
                                        onClick={() => setPaymentMethod('stripe')}>
                                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${paymentMethod === 'stripe' ? 'border-grandmax-blue bg-grandmax-blue' : 'border-gray-300'}`}>
                                            {paymentMethod === 'stripe' && <div className="w-2 h-2 rounded-full bg-white" />}
                                        </div>
                                        <div className="flex-1">
                                            <p className="font-bold text-gray-800">Stripe Atlas</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        <div className={`p-4 border rounded-lg flex items-center gap-3 cursor-pointer transition ${paymentMethod === 'kelpay' ? 'border-grandmax-blue bg-blue-50 ring-1 ring-grandmax-blue' : 'border-gray-200 hover:border-gray-300'}`}
                                            onClick={() => setPaymentMethod('kelpay')}>
                                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${paymentMethod === 'kelpay' ? 'border-grandmax-blue bg-grandmax-blue' : 'border-gray-300'}`}>
                                                {paymentMethod === 'kelpay' && <div className="w-2 h-2 rounded-full bg-white" />}
                                            </div>
                                            <div className="flex-1 flex items-center justify-between">
                                                <p className="font-bold text-gray-800">KelPay</p>
                                                <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2 py-0.5 rounded">Mobile Money</span>
                                            </div>
                                        </div>
                                        {paymentMethod === 'kelpay' && (
                                            <div className="px-1">
                                                <label className="block text-xs font-semibold text-gray-600 mb-1">Numéro Mobile Money</label>
                                                <input
                                                    type="tel"
                                                    inputMode="numeric"
                                                    placeholder="ex: 0810000000"
                                                    value={kelPayMobileNumber}
                                                    onChange={e => setKelPayMobileNumber(e.target.value.replace(/\D/g, ''))}
                                                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-grandmax-blue"
                                                />
                                                <p className="text-[11px] text-gray-400 mt-1">Entrez votre numéro Mobile Money pour recevoir la demande de paiement.</p>
                                            </div>
                                        )}
                                        {/* <div className={`p-4 border rounded-lg flex items-center gap-3 cursor-pointer transition ${paymentMethod === 'orange_money' ? 'border-grandmax-blue bg-blue-50 ring-1 ring-grandmax-blue' : 'border-gray-200 hover:border-gray-300'}`}
                                            onClick={() => setPaymentMethod('orange_money')}>
                                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${paymentMethod === 'orange_money' ? 'border-grandmax-blue bg-grandmax-blue' : 'border-gray-300'}`}>
                                                {paymentMethod === 'orange_money' && <div className="w-2 h-2 rounded-full bg-white" />}
                                            </div>
                                            <div className="flex-1 flex items-center justify-between">
                                                <p className="font-bold text-gray-800">Orange Money</p>
                                                <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Orange_logo.svg/1200px-Orange_logo.svg.png" alt="Orange Money" className="h-6 w-6 object-contain" />
                                            </div>
                                        </div> */}
                                    </div>
                                )}
                            </div>
                        )}

                        {isAuthenticated && (
                            <button
                                disabled={!isFormValid || isAuthenticating || isCalculatingShipping}
                                onClick={handleCheckout}
                                className="w-full bg-grandmax-blue text-white py-4 rounded-md font-bold text-lg hover:bg-blue-600 transition shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                            >
                                {isRedirecting ? (
                                    <div className="flex items-center gap-2 animate-pulse">
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span className="animate-in fade-in slide-in-from-right-2 duration-500">
                                            Redirection vers le paiement...
                                        </span>
                                    </div>
                                ) : isAuthenticating ? (
                                    <div className="flex items-center gap-2">
                                        <Loader2 className="animate-spin" size={20} />
                                        <span>Traitement...</span>
                                    </div>
                                ) : (
                                    "Payer Maintenant"
                                )}
                            </button>
                        )}
                        {showSlowMessage && (
                            <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-md flex items-start gap-3 animate-in fade-in slide-in-from-top-1">
                                <Loader2 className="h-5 w-5 text-blue-500 animate-spin shrink-0 mt-0.5" />
                                <p className="text-sm text-blue-700">
                                    Connexion lente détectée. Le paiement est toujours en cours d&apos;initialisation. Veuillez ne pas fermer cette page.
                                </p>
                            </div>
                        )}
                        {!isFormValid && isAuthenticated && (
                            <p className="text-xs text-center text-red-500 mt-2">
                                {!userLocation ? "Veuillez définir le lieu de livraison." : shippingError ? "Transport impossible pour cette adresse." : !paymentMethod ? "Veuillez choisir un moyen de paiement." : "Veuillez remplir tous les champs obligatoires (Position et Facturation)."}
                            </p>
                        )}
                    </div>
                </div>
            </div>
            {/* Product Location Modal */}
            {productLocationModal && productLocationModal.isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                    <div className="bg-white rounded-lg shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in-95">
                        <div className="p-4 border-b flex justify-between items-center bg-gray-50">
                            <h3 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                                <MapPin className="text-grandmax-blue" />
                                Emplacement de : {productLocationModal.productName}
                            </h3>
                            <button
                                onClick={() => setProductLocationModal(null)}
                                className="text-gray-400 hover:text-gray-600 transition"
                            >
                                <X size={24} />
                            </button>
                        </div>
                        <div className="h-[400px]">
                            {isLoaded ? (
                                <GoogleMap
                                    mapContainerStyle={{ width: '100%', height: '100%' }}
                                    center={{
                                        lat: productLocationModal.lat,
                                        lng: productLocationModal.lng
                                    }}
                                    zoom={15}
                                    options={{
                                        streetViewControl: false,
                                        mapTypeControl: false,
                                        fullscreenControl: false
                                    }}
                                >
                                    <Marker
                                        position={{
                                            lat: productLocationModal.lat,
                                            lng: productLocationModal.lng
                                        }}
                                        icon={{
                                            url: "http://maps.google.com/mapfiles/ms/icons/blue-dot.png"
                                        }}
                                    />
                                </GoogleMap>
                            ) : (
                                <div className="h-full flex items-center justify-center text-gray-500">
                                    Chargement de la carte...
                                </div>
                            )}
                        </div>
                        <div className="p-4 bg-gray-50 text-right">
                            <button
                                onClick={() => setProductLocationModal(null)}
                                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md font-medium hover:bg-gray-300 transition"
                            >
                                Fermer
                            </button>
                        </div>
                    </div>
                </div>
            )}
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

