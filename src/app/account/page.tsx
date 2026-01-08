"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/lib/context/AuthContext";
import { useRouter } from "next/navigation";
import {
    Package, Shield, User, CreditCard, MapPin, Clock, LogOut, Crown, CheckCircle, X, ChevronLeft, ChevronRight, Menu, ChevronDown
} from "lucide-react";
import Link from "next/link";
import { useOrder } from "@/lib/context/OrderContext";
import PhoneInput from "@/components/ui/PhoneInput";
import PasswordInput from "@/components/ui/PasswordInput";

type Tab = 'TRACKING' | 'SUBSCRIPTION' | 'SECURITY' | 'PERSONAL' | 'BILLING' | 'SHIPPING' | 'HISTORY';

export default function AccountPage() {
    const { user, logout, isAuthenticated, updateProfileType, profileTypes, isLoading: isAuthLoading } = useAuth();
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<Tab>('TRACKING');
    const [isChangingPlan, setIsChangingPlan] = useState(false);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    // Form States
    const [securityData, setSecurityData] = useState({
        oldPassword: "",
        newPassword: "",
        confirmPassword: ""
    });

    const [personalData, setPersonalData] = useState({
        firstName: user?.firstName || "",
        lastName: user?.lastName || "",
        phone: user?.phone || ""
    });

    useEffect(() => {
        if (user) {
            setPersonalData({
                firstName: user.firstName,
                lastName: user.lastName,
                phone: user.phone
            });
        }
    }, [user]);

    const handleSecurityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setSecurityData(prev => ({ ...prev, [name]: value }));
    };

    const handlePersonalChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setPersonalData(prev => ({ ...prev, [name]: value }));
    };

    const handlePhoneChange = (fullNumber: string) => {
        setPersonalData(prev => ({ ...prev, phone: fullNumber }));
    };

    // Always call hooks at top level
    const { currentOrder, orders, isLoadingOrders, fetchOrders, paginationMeta } = useOrder();
    const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);

    // Initial selected order
    useEffect(() => {
        if (!selectedOrderId && orders.length > 0) {
            setSelectedOrderId(orders[0].id || null);
        }
    }, [orders, selectedOrderId]);

    const activeOrder = orders.find(o => o.id === selectedOrderId) || orders[0];

    // Redirect if not authenticated
    useEffect(() => {
        if (!isAuthLoading && !isAuthenticated) {
            router.push('/login');
        } else if (!isAuthLoading && isAuthenticated) {
            fetchOrders(1); // Fetch initial orders
        }
    }, [isAuthenticated, isAuthLoading, router]);

    // Show loading state while checking authentication
    if (isAuthLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50">
                <div className="flex flex-col items-center">
                    <div className="w-12 h-12 border-4 border-grandmax-blue border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-gray-500 font-medium">Vérification de votre session...</p>
                </div>
            </div>
        );
    }

    // Don't render content until authenticated
    if (!isAuthenticated) {
        return null;
    }

    const renderContent = () => {
        switch (activeTab) {
            case 'TRACKING':
                if (isLoadingOrders) {
                    return (
                        <div className="flex flex-col items-center justify-center py-20 bg-white rounded-lg border">
                            <div className="w-10 h-10 border-4 border-grandmax-blue border-t-transparent rounded-full animate-spin mb-4"></div>
                            <p className="text-gray-500 font-medium font-sans">Chargement de vos commandes...</p>
                        </div>
                    );
                }

                if (orders.length === 0) {
                    return (
                        <div className="text-center py-12 bg-white rounded-lg border border-dashed">
                            <Package size={48} className="mx-auto text-gray-300 mb-4" />
                            <p className="text-gray-500">Aucune commande active en cours.</p>
                            <Link href="/" className="text-grandmax-blue font-medium mt-2 inline-block">Commencer mes achats</Link>
                        </div>
                    );
                }

                return (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Sidebar: List of Active Orders */}
                        <div className="lg:col-span-1 space-y-3">
                            <div className="flex items-center justify-between mb-2">
                                <h2 className="text-xl font-bold">Mes Commandes</h2>
                                <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2 py-1 rounded-full">{orders.length} active{orders.length > 1 ? 's' : ''}</span>
                            </div>
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
                                {orders.map((o) => (
                                    <button
                                        key={o.id}
                                        onClick={() => setSelectedOrderId(o.id || null)}
                                        className={`w-full text-left p-4 rounded-xl border-2 transition-all ${selectedOrderId === o.id
                                            ? 'border-grandmax-blue bg-blue-50 shadow-sm'
                                            : 'border-white bg-white hover:border-blue-200'
                                            }`}
                                    >
                                        <div className="flex justify-between items-start mb-1">
                                            <p className="font-bold text-gray-900">#{o.id}</p>
                                            <span className="text-[10px] bg-grandmax-blue text-white px-2 py-0.5 rounded font-bold uppercase">{o.globalStatus}</span>
                                        </div>
                                        <p className="text-xs text-gray-500 truncate mb-2">
                                            {(o.subOrders || []).length} boutique{(o.subOrders || []).length !== 1 ? 's' : ''}
                                        </p>
                                        <div className="flex items-center justify-between text-xs">
                                            <span className="text-gray-900 font-bold">${o.totalPrice.toFixed(2)}</span>
                                            <span className="text-blue-600 font-medium">Détails →</span>
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {/* Pagination Controls */}
                            {paginationMeta && paginationMeta.totalPage > 1 && (
                                <div className="flex items-center justify-between pt-4 border-t mt-4">
                                    <button
                                        onClick={() => fetchOrders(paginationMeta.page - 1)}
                                        disabled={paginationMeta.page === 1 || isLoadingOrders}
                                        className="p-2 rounded-lg border bg-white disabled:opacity-50 hover:bg-gray-50 transition-colors"
                                        title="Précédent"
                                    >
                                        <ChevronLeft size={20} />
                                    </button>
                                    <span className="text-sm font-medium text-gray-600">
                                        Page {paginationMeta.page} sur {paginationMeta.totalPage}
                                    </span>
                                    <button
                                        onClick={() => fetchOrders(paginationMeta.page + 1)}
                                        disabled={paginationMeta.page === paginationMeta.totalPage || isLoadingOrders}
                                        className="p-2 rounded-lg border bg-white disabled:opacity-50 hover:bg-gray-50 transition-colors"
                                        title="Suivant"
                                    >
                                        <ChevronRight size={20} />
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Main Detail View */}
                        <div className="lg:col-span-2">
                            {activeOrder ? (
                                <div className="bg-white border rounded-2xl p-6 shadow-sm">
                                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b">
                                        <div>
                                            <p className="text-xs text-gray-400 font-bold uppercase tracking-wider mb-1">Détails de la commande</p>
                                            <h3 className="font-bold text-2xl text-gray-900">Commande #{activeOrder.id}</h3>
                                        </div>
                                        <Link
                                            href={`/order/${activeOrder.id}`}
                                            className="w-full sm:w-auto bg-grandmax-blue text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
                                        >
                                            <MapPin size={18} />
                                            Suivre sur la carte
                                        </Link>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></div>
                                            <p className="text-sm font-medium text-gray-500">
                                                Statut actuel: <span className="text-blue-600 font-bold">{activeOrder.globalStatus}</span>
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            {(activeOrder.subOrders || []).map((sub, idx) => (
                                                <div key={idx} className="bg-gray-50 p-4 rounded-xl border border-gray-100">
                                                    <div className="flex justify-between items-center mb-3">
                                                        <span className="font-bold text-gray-900">{sub.vendorName}</span>
                                                        <span className="bg-white border text-[10px] px-2 py-1 rounded font-bold">{sub.status}</span>
                                                    </div>
                                                    <div className="space-y-1">
                                                        {(sub.items || []).map((item, i) => (
                                                            <div key={i} className="flex justify-between text-xs text-gray-500">
                                                                <span>{item.quantity}x {item.name || item.title || 'Produit'}</span>
                                                                <span>${((Number(item.price) || 0) * (Number(item.quantity) || 0)).toFixed(2)}</span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex items-center justify-center h-full bg-gray-50 rounded-2xl border border-dashed text-gray-400 font-medium">
                                    Sélectionnez une commande pour voir les détails
                                </div>
                            )}
                        </div>
                    </div>
                );
            case 'SUBSCRIPTION':
                return (
                    <div>
                        <h2 className="text-2xl font-bold mb-6">Mon Abonnement</h2>

                        {/* Current Plan Card */}
                        <div className="bg-white border rounded-lg p-6 shadow-sm mb-6 relative overflow-hidden">
                            <div className={`absolute top-0 right-0 ${user?.subscription?.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'} text-xs font-bold px-3 py-1 rounded-bl-lg flex items-center gap-1`}>
                                {user?.subscription?.active ? (
                                    <><CheckCircle size={12} /> ACTIF</>
                                ) : (
                                    <><X size={12} /> INACTIF</>
                                )}
                            </div>
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-grandmax-blue">
                                    <Crown size={32} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900">Carte {profileTypes.find(p => p.key === user?.profileType)?.label || user?.profileType}</h3>
                                    <p className="text-sm text-gray-500">
                                        {user?.subscription?.expiresAt
                                            ? `Expire le ${new Date(user.subscription.expiresAt).toLocaleDateString()}`
                                            : 'Aucune expiration définie'}
                                    </p>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t pt-6">
                                <div>
                                    <p className="text-sm font-medium text-gray-500 mb-1">Statut</p>
                                    <p className={`font-bold ${user?.subscription?.active ? 'text-green-600' : 'text-red-600'}`}>
                                        {user?.subscription?.active ? 'Abonnement Actif' : 'Abonnement Expiré'}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-500 mb-1">Date d'expiration</p>
                                    <p className="font-bold text-gray-900">
                                        {user?.subscription?.expiresAt
                                            ? new Date(user.subscription.expiresAt).toLocaleDateString()
                                            : '--'}
                                    </p>
                                </div>
                            </div>
                        </div>


                        {/* Change Plan Button/Section */}
                        <div className="bg-white border rounded-lg p-6 shadow-sm mb-6">
                            <h3 className="text-lg font-bold mb-4">Changer d'offre</h3>

                            {!isChangingPlan ? (
                                <button
                                    onClick={() => setIsChangingPlan(true)}
                                    className="bg-white border border-gray-300 text-gray-700 font-bold py-2 px-4 rounded hover:bg-gray-50 transition"
                                >
                                    Modifier mon abonnement
                                </button>
                            ) : (
                                <div className="space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
                                    <p className="text-sm text-gray-500 mb-2">Sélectionnez votre nouveau plan :</p>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        {(profileTypes.length > 0 ? profileTypes : [
                                            { key: 'ssid', label: 'SSID', price: 0, available: true, durationDays: null },
                                            { key: 'bip', label: 'BIP', price: 10, available: false, durationDays: 90 },
                                            { key: 'binom', label: 'BINOM', price: 20, available: false, durationDays: 90 },
                                        ]).map((plan) => (
                                            <div
                                                key={plan.key}
                                                onClick={() => {
                                                    if (plan.key === user?.profileType || !plan.available) return;
                                                    if (confirm(`Confirmer le passage au plan ${plan.label} ?`)) {
                                                        updateProfileType(plan.key as any).then(() => {
                                                            alert("Abonnement mis à jour !");
                                                            setIsChangingPlan(false);
                                                        });
                                                    }
                                                }}
                                                className={`cursor-pointer border-2 rounded-lg p-4 transition-all hover:shadow-md relative ${user?.profileType === plan.key
                                                    ? 'border-grandmax-blue bg-blue-50 ring-2 ring-blue-200'
                                                    : !plan.available
                                                        ? 'border-gray-100 bg-gray-50 opacity-60 cursor-not-allowed'
                                                        : 'border-gray-200 hover:border-blue-300'
                                                    }`}
                                            >
                                                {!plan.available && (
                                                    <span className="absolute -top-2 -right-2 bg-red-100 text-red-600 text-[10px] font-bold px-2 py-0.5 rounded-full border border-red-200">
                                                        Indisponible
                                                    </span>
                                                )}
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="font-bold text-lg">{plan.label}</span>
                                                    {user?.profileType === plan.key && <CheckCircle size={16} className="text-grandmax-blue" />}
                                                </div>
                                                <p className="text-grandmax-blue font-bold mb-1">{plan.price === 0 ? "Gratuit" : `$${plan.price}/mois`}</p>
                                                <p className="text-xs text-gray-500">{plan.durationDays ? `${plan.durationDays} jours` : 'Accès standard'}</p>
                                            </div>
                                        ))}
                                    </div>
                                    <button
                                        onClick={() => setIsChangingPlan(false)}
                                        className="text-gray-500 text-sm hover:underline mt-2"
                                    >
                                        Annuler
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* Settings */}
                        <div className="bg-white border rounded-lg p-6 shadow-sm mb-6">
                            <h3 className="text-lg font-bold mb-4">Paramètres</h3>
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-gray-900">Réabonnement automatique</p>
                                    <p className="text-sm text-gray-500">Votre abonnement sera renouvelé automatiquement à la fin de la période.</p>
                                </div>
                                <label className="relative inline-flex items-center cursor-pointer">
                                    <input type="checkbox" defaultChecked className="sr-only peer" />
                                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-grandmax-blue"></div>
                                </label>
                            </div>
                        </div>

                        {/* Payment Method */}
                        <div className="bg-white border rounded-lg p-6 shadow-sm">
                            <h3 className="text-lg font-bold mb-4">Moyen de paiement enregistré</h3>
                            <div className="flex items-center justify-between border p-4 rounded-lg">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-6 bg-gray-100 rounded flex items-center justify-center text-xs font-bold text-gray-600 border">
                                        VISA
                                    </div>
                                    <div>
                                        <p className="font-medium text-sm">Visa se terminant par 4242</p>
                                        <p className="text-xs text-gray-500">Expire le 12/28</p>
                                    </div>
                                </div>
                                <button className="text-blue-600 text-sm hover:underline font-medium">Modifier</button>
                            </div>
                        </div>
                    </div>
                );
            case 'SECURITY':
                return (
                    <div>
                        <h2 className="text-2xl font-bold mb-6">Sécurité</h2>
                        <div className="bg-white border rounded-lg p-6 shadow-sm max-w-lg">
                            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Mot de passe mis à jour !'); }}>
                                <PasswordInput
                                    name="oldPassword"
                                    label="Ancien mot de passe"
                                    value={securityData.oldPassword}
                                    onChange={handleSecurityChange}
                                    showLockIcon={false}
                                />
                                <PasswordInput
                                    name="newPassword"
                                    label="Nouveau mot de passe"
                                    value={securityData.newPassword}
                                    onChange={handleSecurityChange}
                                    showLockIcon={false}
                                />
                                <PasswordInput
                                    name="confirmPassword"
                                    label="Confirmer le nouveau mot de passe"
                                    value={securityData.confirmPassword}
                                    onChange={handleSecurityChange}
                                    showLockIcon={false}
                                />
                                <button type="submit" className="w-full bg-grandmax-blue text-white py-2 rounded font-bold hover:bg-blue-600">Mettre à jour</button>
                            </form>
                        </div>
                    </div>
                );
            case 'PERSONAL':
                return (
                    <div>
                        <h2 className="text-2xl font-bold mb-6">Informations Personnelles</h2>
                        <div className="bg-white border rounded-lg p-6 shadow-sm max-w-lg">
                            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Profil mis à jour !'); }}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Prénom</label>
                                        <input
                                            type="text"
                                            name="firstName"
                                            value={personalData.firstName}
                                            onChange={handlePersonalChange}
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Nom</label>
                                        <input
                                            type="text"
                                            name="lastName"
                                            value={personalData.lastName}
                                            onChange={handlePersonalChange}
                                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Email</label>
                                    <input type="email" defaultValue={user?.email} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 bg-gray-50" readOnly />
                                </div>
                                <PhoneInput
                                    name="phone"
                                    label="Téléphone"
                                    value={personalData.phone}
                                    onChange={handlePhoneChange}
                                />
                                <button type="submit" className="w-full bg-grandmax-blue text-white py-2 rounded font-bold hover:bg-blue-600">Sauvegarder</button>
                            </form>
                        </div>
                    </div>
                );
            case 'BILLING':
                return (
                    <div>
                        <h2 className="text-2xl font-bold mb-6">Informations de Facturation</h2>
                        <div className="bg-white border rounded-lg p-6 shadow-sm mb-4">
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="font-bold">{user?.firstName} {user?.lastName}</p>
                                    <p className="text-gray-600">123 Avenue de la Paix</p>
                                    <p className="text-gray-600">Brazzaville, Congo</p>
                                </div>
                                <button className="text-blue-600 text-sm hover:underline">Modifier</button>
                            </div>
                        </div>
                        <button className="text-grandmax-blue font-bold text-sm hover:underline">+ Ajouter une adresse de facturation</button>
                    </div>
                );
            case 'SHIPPING':
                return (
                    <div>
                        <h2 className="text-2xl font-bold mb-6">Informations de Livraison</h2>
                        <div className="bg-white border rounded-lg p-6 shadow-sm mb-4">
                            <div className="flex justify-between items-start">
                                <div>
                                    <span className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded mb-2 inline-block">Défaut</span>
                                    <p className="font-bold">{user?.firstName} {user?.lastName}</p>
                                    <p className="text-gray-600">45 Rue Mbochi</p>
                                    <p className="text-gray-600">Pointe-Noire, Congo</p>
                                </div>
                                <div className="space-x-2">
                                    <button className="text-blue-600 text-sm hover:underline">Modifier</button>
                                    <button className="text-red-500 text-sm hover:underline">Supprimer</button>
                                </div>
                            </div>
                        </div>
                        <button className="text-grandmax-blue font-bold text-sm hover:underline">+ Ajouter une adresse de livraison</button>
                    </div>
                );
            case 'HISTORY':
                return (
                    <div>
                        <h2 className="text-2xl font-bold mb-6">Historique de Commande</h2>
                        <div className="space-y-4">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="bg-white border rounded-lg p-6 shadow-sm flex items-center justify-between">
                                    <div>
                                        <p className="font-bold">Commande #ORD-2023-{1000 + i}</p>
                                        <p className="text-sm text-gray-500">Date: {new Date().toLocaleDateString()}</p>
                                        <p className="text-sm text-gray-500">Total: ${(Math.random() * 500).toFixed(2)}</p>
                                    </div>
                                    <div className="text-right">
                                        <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-bold">LIVRÉ</span>
                                        <div className="mt-2">
                                            <a href="#" className="text-blue-600 text-sm hover:underline">Voir détails</a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    const NavItem = ({ id, label, icon: Icon }: { id: Tab, label: string, icon: any }) => (
        <button
            onClick={() => {
                setActiveTab(id);
                setIsDrawerOpen(false);
            }}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${activeTab === id
                ? 'bg-grandmax-blue text-white shadow-md'
                : 'text-gray-600 hover:bg-gray-100'
                }`}
        >
            <Icon size={18} />
            <span>{label}</span>
        </button>
    );

    const tabLabels: Record<Tab, string> = {
        'TRACKING': 'Suivi de Commande',
        'SUBSCRIPTION': 'Mon Abonnement',
        'SECURITY': 'Sécurité',
        'PERSONAL': 'Info. Personnelles',
        'BILLING': 'Info. Facturation',
        'SHIPPING': 'Info. Livraison',
        'HISTORY': 'Historique'
    };

    return (
        <div className="min-h-screen bg-gray-50 py-8 md:py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Mobile Header: Account Name \u0026 Current Tab */}
                <div className="md:hidden mb-6">
                    <button
                        onClick={() => setIsDrawerOpen(true)}
                        className="w-full bg-white rounded-xl shadow-sm p-4 flex items-center justify-between border border-transparent active:border-grandmax-blue transition-all"
                    >
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-grandmax-blue font-bold">
                                {user?.firstName?.[0] || "U"}
                            </div>
                            <div className="text-left">
                                <p className="font-bold text-gray-900 leading-tight">{user?.firstName} {user?.lastName}</p>
                                <p className="text-xs text-grandmax-blue font-medium">{tabLabels[activeTab]}</p>
                            </div>
                        </div>
                        <Menu size={20} className="text-gray-400" />
                    </button>
                </div>

                {/* Mobile Drawer Overlay */}
                {isDrawerOpen && (
                    <div
                        className="fixed inset-0 z-50 md:hidden"
                        aria-modal="true"
                    >
                        {/* Backdrop */}
                        <div
                            className="absolute inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in duration-300"
                            onClick={() => setIsDrawerOpen(false)}
                        />

                        {/* Drawer Content */}
                        <div className="absolute left-0 top-0 bottom-0 w-4/5 max-w-sm bg-white shadow-2xl animate-in slide-in-from-left duration-300 flex flex-col">
                            <div className="p-6 border-b flex justify-between items-center">
                                <h2 className="font-bold text-xl">Mon Compte</h2>
                                <button onClick={() => setIsDrawerOpen(false)} className="p-2 hover:bg-gray-100 rounded-full">
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="p-6 flex-1 overflow-y-auto">
                                <div className="flex items-center space-x-3 mb-8">
                                    <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-grandmax-blue font-bold text-xl">
                                        {user?.firstName?.[0] || "U"}
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-900">{user?.firstName} {user?.lastName}</p>
                                        <p className="text-xs text-gray-500">{profileTypes.find(p => p.key === user?.profileType)?.label || user?.profileType} Member</p>
                                    </div>
                                </div>

                                <nav className="space-y-1">
                                    <NavItem id="TRACKING" label="Suivi de Commande" icon={Package} />
                                    <NavItem id="SUBSCRIPTION" label="Mon Abonnement" icon={Crown} />
                                    <NavItem id="SECURITY" label="Sécurité" icon={Shield} />
                                    <NavItem id="PERSONAL" label="Info. Personnelles" icon={User} />
                                    <NavItem id="BILLING" label="Info. Facturation" icon={CreditCard} />
                                    <NavItem id="SHIPPING" label="Info. Livraison" icon={MapPin} />
                                    <NavItem id="HISTORY" label="Historique" icon={Clock} />
                                </nav>
                            </div>

                            <div className="p-6 border-t">
                                <button
                                    onClick={() => {
                                        setIsDrawerOpen(false);
                                        logout();
                                    }}
                                    className="w-full flex items-center space-x-3 px-4 py-3 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 font-medium transition"
                                >
                                    <LogOut size={18} />
                                    <span>Déconnexion</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

                    {/* Desktop Sidebar (hidden on mobile) */}
                    <div className="hidden md:block md:col-span-1">
                        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-grandmax-blue font-bold text-xl">
                                    {user?.firstName?.[0] || "U"}
                                </div>
                                <div>
                                    <p className="font-bold text-gray-900">{user?.firstName} {user?.lastName}</p>
                                    <p className="text-xs text-gray-500">{profileTypes.find(p => p.key === user?.profileType)?.label || user?.profileType} Member</p>
                                </div>
                            </div>
                            <nav className="space-y-1">
                                <NavItem id="TRACKING" label="Suivi de Commande" icon={Package} />
                                <NavItem id="SUBSCRIPTION" label="Mon Abonnement" icon={Crown} />
                                <NavItem id="SECURITY" label="Sécurité" icon={Shield} />
                                <NavItem id="PERSONAL" label="Info. Personnelles" icon={User} />
                                <NavItem id="BILLING" label="Info. Facturation" icon={CreditCard} />
                                <NavItem id="SHIPPING" label="Info. Livraison" icon={MapPin} />
                                <NavItem id="HISTORY" label="Historique" icon={Clock} />
                            </nav>
                        </div>

                        <button
                            onClick={logout}
                            className="w-full flex items-center space-x-3 px-4 py-3 bg-white border border-gray-200 text-red-500 rounded-lg hover:bg-red-50 font-medium transition"
                        >
                            <LogOut size={18} />
                            <span>Déconnexion</span>
                        </button>
                    </div>

                    {/* Content */}
                    <div className="md:col-span-3">
                        {renderContent()}
                    </div>
                </div>
            </div>
        </div>
    );
}
