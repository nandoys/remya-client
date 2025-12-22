"use client";

import { ArrowRight, Check, Star, Crown, Shield, AlertCircle } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/lib/context/AuthContext";

export default function ProfileTypesPage() {
    const { profileTypes } = useAuth();

    // Helper to check availability
    const getAvailability = (key: string) => {
        const profile = profileTypes.find(p => p.key.toLowerCase() === key.toLowerCase());
        return profile ? profile.available : true; // Default to true if not found yet (loading)
    };

    const isSSIDAvailable = getAvailability('ssid');
    const isBIPAvailable = getAvailability('bip');
    const isBINOMAvailable = getAvailability('binom');

    return (
        <div className="bg-gray-50 min-h-screen py-16">
            <div className="max-w-[1200px] mx-auto px-4">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-black text-grandmax-dark mb-4">
                        Choisissez votre expérience <span className="text-grandmax-blue">GRAND MAX</span>
                    </h1>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Rejoignez notre communauté et sélectionnez le niveau de service qui vous correspond le mieux.
                        Du découverte au VIP, nous avons une carte pour chaque style de vie.
                    </p>
                </div>

                {/* Cards Container */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                    {/* SSID Card */}
                    <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col transition-all duration-300 relative ${!isSSIDAvailable ? 'opacity-80 grayscale-[0.5]' : 'hover:-translate-y-1'}`}>
                        {!isSSIDAvailable && (
                            <div className="absolute top-4 right-4 bg-red-100 text-red-600 text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 border border-red-200 z-20">
                                <AlertCircle size={10} /> INDISPONIBLE
                            </div>
                        )}
                        <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-6 text-gray-600">
                            <Shield size={24} />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Carte SSID</h2>
                        <div className="text-3xl font-black text-gray-900 mb-6">Gratuit</div>
                        <p className="text-gray-600 mb-8 leading-relaxed text-sm flex-1">
                            La carte SSID est notre offre d’entrée gratuite, parfaite pour les utilisateurs qui souhaitent explorer les avantages de GRAND MAX Infinity. Elle offre un accès standard à nos services, permettant aux membres de bénéficier d’une expérience de base sans frais supplémentaires. C’est la première étape pour découvrir notre univers.
                        </p>
                        <ul className="space-y-3 mb-8 text-sm text-gray-500">
                            <li className="flex items-center gap-2"><Check size={16} className="text-green-500" /> Accès standard</li>
                            <li className="flex items-center gap-2"><Check size={16} className="text-green-500" /> Compte membre gratuit</li>
                            <li className="flex items-center gap-2"><Check size={16} className="text-green-500" /> Support basique</li>
                        </ul>
                        {isSSIDAvailable ? (
                            <Link href="/checkout?selectedProfile=SSID" className="w-full block text-center py-3 rounded-lg border border-gray-200 font-bold text-gray-600 hover:bg-gray-50 transition">
                                Choisir SSID
                            </Link>
                        ) : (
                            <button disabled className="w-full py-3 rounded-lg border border-gray-200 font-bold text-gray-400 bg-gray-50 cursor-not-allowed">
                                Bientôt disponible
                            </button>
                        )}
                    </div>

                    {/* BIP Card (Featured) */}
                    <div className={`bg-white rounded-2xl shadow-xl border-t-4 border-grandmax-blue p-8 flex flex-col relative transition-all duration-300 transform md:scale-105 z-10 ${!isBIPAvailable ? 'opacity-80 grayscale-[0.5]' : 'hover:-translate-y-1'}`}>
                        {isBIPAvailable ? (
                            <div className="absolute top-0 right-0 bg-grandmax-blue text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                                POPULAIRE
                            </div>
                        ) : (
                            <div className="absolute top-4 right-4 bg-red-100 text-red-600 text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 border border-red-200 z-20">
                                <AlertCircle size={10} /> INDISPONIBLE
                            </div>
                        )}
                        <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-6 text-grandmax-blue">
                            <Star size={24} />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Carte BIP</h2>
                        <div className="text-3xl font-black text-gray-900 mb-1">10$<span className="text-sm text-gray-500 font-normal"> / 3 mois</span></div>
                        <p className="text-gray-600 mb-8 leading-relaxed text-sm flex-1 mt-6">
                            La carte BIP est conçue pour les membres en quête de privilèges supplémentaires. En tant que membre BIP, vous bénéficierez de réductions exclusives, de la livraison gratuite et d’un accès prioritaire aux offres spéciales. Rejoignez-nous et bénéficiez d’un meilleur rapport qualité-prix.
                        </p>
                        <ul className="space-y-3 mb-8 text-sm text-gray-600 font-medium">
                            <li className="flex items-center gap-2"><Check size={16} className="text-grandmax-blue" /> Livraison Gratuite</li>
                            <li className="flex items-center gap-2"><Check size={16} className="text-grandmax-blue" /> Réductions Exclusives</li>
                            <li className="flex items-center gap-2"><Check size={16} className="text-grandmax-blue" /> Accès Prioritaire</li>
                        </ul>
                        {isBIPAvailable ? (
                            <Link href="/checkout?selectedProfile=BIP" className="w-full block text-center py-3 rounded-lg bg-grandmax-blue text-white font-bold hover:bg-blue-600 transition shadow-lg">
                                Choisir BIP
                            </Link>
                        ) : (
                            <button disabled className="w-full py-3 rounded-lg bg-gray-200 text-gray-500 font-bold cursor-not-allowed">
                                Bientôt disponible
                            </button>
                        )}
                    </div>

                    {/* BINOM Card */}
                    <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-8 flex flex-col transition-all duration-300 relative ${!isBINOMAvailable ? 'opacity-80 grayscale-[0.5]' : 'hover:-translate-y-1'}`}>
                        {!isBINOMAvailable && (
                            <div className="absolute top-4 right-4 bg-red-100 text-red-600 text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-1 border border-red-200 z-20">
                                <AlertCircle size={10} /> INDISPONIBLE
                            </div>
                        )}
                        <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center mb-6 text-purple-600">
                            <Crown size={24} />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Carte BINOM</h2>
                        <div className="text-3xl font-black text-gray-900 mb-6">20$<span className="text-sm text-gray-500 font-normal"> / 3 mois</span></div>
                        <p className="text-gray-600 mb-8 leading-relaxed text-sm flex-1">
                            La carte BINOM est notre offre premium, réservée aux utilisateurs qui veulent le meilleur de GRAND MAX Infinity. En tant que membre BINOM, vous profiterez de réductions plus importantes, de services exclusifs et d’un statut VIP. C’est le choix parfait pour ceux qui recherchent le summum du confort et de l’exclusivité.
                        </p>
                        <ul className="space-y-3 mb-8 text-sm text-gray-500">
                            <li className="flex items-center gap-2"><Check size={16} className="text-purple-500" /> Tout ce qui est dans BIP</li>
                            <li className="flex items-center gap-2"><Check size={16} className="text-purple-500" /> Réductions Maximes</li>
                            <li className="flex items-center gap-2"><Check size={16} className="text-purple-500" /> Statut VIP & Concierge</li>
                        </ul>
                        {isBINOMAvailable ? (
                            <Link href="/checkout?selectedProfile=BINOM" className="w-full block text-center py-3 rounded-lg border border-gray-200 font-bold text-gray-600 hover:bg-gray-50 transition">
                                Choisir BINOM
                            </Link>
                        ) : (
                            <button disabled className="w-full py-3 rounded-lg border border-gray-200 font-bold text-gray-400 bg-gray-50 cursor-not-allowed">
                                Bientôt disponible
                            </button>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
}
