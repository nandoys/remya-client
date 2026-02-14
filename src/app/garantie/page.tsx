"use client";

import React, { useEffect, useState } from 'react';
import { ShieldCheck, Clock, Wrench, AlertCircle, CheckCircle2, XCircle, Info, PhoneCall } from 'lucide-react';
import { grandmaxInfos } from "@/lib/constants/commont";

// Note: Metadata cannot be exported from a client component in Next.js App Router
// If you need SEO, consider moving the content to a sub-component and keeping the page as a server component.
// For now, focusing on the dynamic link requirement.

export default function WarrantyPage() {
    const [info, setInfo] = useState(grandmaxInfos.com);

    useEffect(() => {
        const isCa = window.location.hostname.endsWith('.ca');
        setInfo(isCa ? grandmaxInfos.ca : grandmaxInfos.com);
    }, []);

    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section */}
            <section className="bg-grandmax-dark py-20 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-grandmax-blue/10 rounded-full blur-3xl"></div>
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4">
                        POLITIQUE DE <span className="text-grandmax-blue">GARANTIE</span><span className="text-grandmax-blue ml-1">∞</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
                        Nous nous engageons à vous fournir des produits de haute qualité et à assurer votre satisfaction totale avec une politique de garantie claire.
                    </p>
                </div>
            </section>

            <div className="max-w-6xl mx-auto px-4 py-20">
                {/* Duration Section */}
                <div className="mb-24">
                    <div className="flex items-center gap-3 mb-10">
                        <div className="w-12 h-12 bg-grandmax-blue/10 rounded-xl flex items-center justify-center">
                            <Clock className="text-grandmax-blue" size={28} />
                        </div>
                        <h2 className="text-3xl font-black text-gray-900 tracking-tight">Durée de la Garantie</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 transition hover:shadow-lg">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Électronique</h3>
                            <div className="text-4xl font-black text-grandmax-blue mb-4">12 à 24 <span className="text-lg font-bold text-gray-500">mois</span></div>
                            <p className="text-gray-600 text-sm">Selon le type de produit et les spécifications du fabricant.</p>
                        </div>
                        <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 transition hover:shadow-lg">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Électroménagers</h3>
                            <div className="text-4xl font-black text-grandmax-blue mb-4">24 à 36 <span className="text-lg font-bold text-gray-500">mois</span></div>
                            <p className="text-gray-600 text-sm">Garantie étendue pour assurer la longévité de vos appareils.</p>
                        </div>
                        <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 transition hover:shadow-lg">
                            <h3 className="text-xl font-bold text-gray-900 mb-4">Mobilier</h3>
                            <div className="text-4xl font-black text-grandmax-blue mb-4">12 <span className="text-lg font-bold text-gray-500">mois</span></div>
                            <p className="text-gray-600 text-sm">Contre les défauts de fabrication et de matériaux.</p>
                        </div>
                    </div>
                    <p className="mt-8 text-center text-gray-500 italic">
                        * Pour les autres produits, veuillez consulter les spécifications spécifiques du produit.
                    </p>
                </div>

                {/* Eligibility & Coverage */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
                    {/* Conditions */}
                    <div className="p-10 rounded-3xl bg-gray-900 text-white relative overflow-hidden">
                        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-grandmax-blue/20 rounded-full blur-3xl"></div>
                        <h2 className="text-2xl font-black mb-8 flex items-center gap-3">
                            <ShieldCheck className="text-grandmax-blue" size={28} />
                            Conditions d'application
                        </h2>
                        <ul className="space-y-6">
                            <li className="flex gap-4">
                                <CheckCircle2 className="text-grandmax-blue flex-shrink-0" size={20} />
                                <span className="text-gray-300">Achat effectué chez <strong>GRAND MAX Infinity</strong>.</span>
                            </li>
                            <li className="flex gap-4">
                                <CheckCircle2 className="text-grandmax-blue flex-shrink-0" size={20} />
                                <span className="text-gray-300">Valable uniquement pour le <strong>premier acheteur</strong> (non transférable).</span>
                            </li>
                            <li className="flex gap-4">
                                <CheckCircle2 className="text-grandmax-blue flex-shrink-0" size={20} />
                                <span className="text-gray-300">Concerne uniquement les produits fabriqués et estampillés <strong>produit local</strong>.</span>
                            </li>
                            <li className="flex gap-4">
                                <CheckCircle2 className="text-grandmax-blue flex-shrink-0" size={20} />
                                <span className="text-gray-300">Utilisation conforme aux <strong>instructions du fabricant</strong>.</span>
                            </li>
                            <li className="flex gap-4">
                                <CheckCircle2 className="text-grandmax-blue flex-shrink-0" size={20} />
                                <span className="text-gray-300">Aucune modification ou réparation par des tiers non autorisés.</span>
                            </li>
                        </ul>
                    </div>

                    {/* What is covered / not covered */}
                    <div className="space-y-8">
                        <div className="p-8 rounded-3xl border border-gray-100 bg-green-50/30">
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <CheckCircle2 className="text-green-600" size={24} />
                                Ce que couvre la Garantie
                            </h2>
                            <ul className="space-y-4 text-gray-700">
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-600 mt-2 flex-shrink-0"></div>
                                    <span>Défauts de matériaux et de fabrication.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-600 mt-2 flex-shrink-0"></div>
                                    <span>Dysfonctionnements électroniques ou mécaniques.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-600 mt-2 flex-shrink-0"></div>
                                    <span>Pièces défectueuses.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-green-600 mt-2 flex-shrink-0"></div>
                                    <span>Problèmes de performance hors mauvaise utilisation.</span>
                                </li>
                            </ul>
                        </div>

                        <div className="p-8 rounded-3xl border border-gray-100 bg-red-50/30">
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <XCircle className="text-red-600" size={24} />
                                Ce que ne couvre pas la Garantie
                            </h2>
                            <ul className="space-y-4 text-gray-700">
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2 flex-shrink-0"></div>
                                    <span>Utilisation incorrecte, négligence ou accident.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2 flex-shrink-0"></div>
                                    <span>Usure normale due à l'utilisation régulière.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2 flex-shrink-0"></div>
                                    <span>Modifications ou réparations non autorisées.</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-red-600 mt-2 flex-shrink-0"></div>
                                    <span>Produits sans preuve d'achat ou numéros de série altérés.</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Procedure Section */}
                <div className="mb-24">
                    <div className="flex items-center gap-3 mb-10">
                        <div className="w-12 h-12 bg-grandmax-blue/10 rounded-xl flex items-center justify-center">
                            <Wrench className="text-grandmax-blue" size={28} />
                        </div>
                        <h2 className="text-3xl font-black text-gray-900 tracking-tight">Procédure de Réclamation</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                        <div className="space-y-8">
                            {[
                                { step: 1, title: "Contactez-nous", desc: "Signalez le problème au service client pour obtenir un numéro de réclamation." },
                                { step: 2, title: "Preuves requises", desc: "Fournissez une preuve d'achat et les détails sur le problème rencontré." },
                                { step: 3, title: "Envoi du produit", desc: "Suivez les instructions pour envoyer le produit défectueux à notre centre." },
                                { step: 4, title: "Évaluation", desc: "Notre équipe déterminera si le problème est couvert par la garantie." },
                                { step: 5, title: "Réparation/Support", desc: "Une fois approuvée, nous réparerons ou remplacerons le produit sans frais." }
                            ].map((item) => (
                                <div key={item.step} className="flex gap-6 items-start">
                                    <div className="w-10 h-10 rounded-full bg-grandmax-dark text-white flex items-center justify-center font-bold flex-shrink-0 shadow-lg shadow-grandmax-dark/20 text-sm">
                                        {item.step}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 mb-1">{item.title}</h4>
                                        <p className="text-gray-600 text-sm">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="bg-gray-50 rounded-3xl p-10 flex flex-col items-center justify-center text-center border border-gray-100">
                            <PhoneCall className="text-grandmax-blue mb-6" size={60} />
                            <h3 className="text-2xl font-black mb-4">Besoin d'assistance ?</h3>
                            <p className="text-gray-600 mb-8">
                                Notre équipe est là pour vous aider avec vos réclamations de garantie ou toute question technique.
                            </p>
                            <a href={`mailto:${info.email}`} className="px-8 py-4 bg-grandmax-blue text-white font-bold rounded-2xl shadow-xl shadow-grandmax-blue/20 hover:bg-grandmax-blue/90 transition">
                                Contacter le support
                            </a>
                        </div>
                    </div>
                </div>

                {/* Legal & Final Footer */}
                <div className="border-t border-gray-100 pt-16">
                    <div className="max-w-4xl mx-auto">
                        <div className="flex items-start gap-4 p-6 rounded-2xl bg-amber-50/50 border border-amber-100 mb-12">
                            <AlertCircle className="text-amber-600 flex-shrink-0 mt-1" size={24} />
                            <div>
                                <h4 className="font-bold text-amber-900 mb-2">Limitation de Responsabilité</h4>
                                <p className="text-amber-800/80 text-sm leading-relaxed">
                                    La responsabilité de GRAND MAX Infinity est limitée aux termes de cette garantie. Nous ne serons pas tenus responsables des dommages indirects, spéciaux ou consécutifs résultant de l'utilisation ou de l'incapacité à utiliser le produit.
                                </p>
                            </div>
                        </div>

                        <div className="text-center space-y-6">
                            <Info className="text-grandmax-blue mx-auto" size={32} />
                            <p className="text-gray-600 text-lg">
                                GRAND MAX Infinity se réserve le droit de modifier cette politique de garantie à tout moment. Les modifications seront publiées sur notre site Web et entreront en vigueur immédiatement.
                            </p>
                            <p className="font-black text-2xl text-grandmax-dark tracking-tighter pt-8">
                                Merci d'avoir choisi GRAND <span className="text-grandmax-blue uppercase tracking-widest">Max Infinity</span>.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
