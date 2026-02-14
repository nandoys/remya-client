"use client";

import React, { useEffect, useState } from 'react';
import { AlertTriangle, FileText, ClipboardList, PackageCheck, UserCheck, Search, ShieldAlert, Clock, Mail } from 'lucide-react';
import { grandmaxInfos } from "@/lib/constants/commont";

export default function ComplaintsPage() {
    const [info, setInfo] = useState(grandmaxInfos.com);

    useEffect(() => {
        const isCa = window.location.hostname.endsWith('.ca');
        setInfo(isCa ? grandmaxInfos.ca : grandmaxInfos.com);
    }, []);

    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section */}
            <section className="bg-grandmax-dark py-20 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 -mt-24 -ml-24 w-96 h-96 bg-grandmax-blue/10 rounded-full blur-3xl"></div>
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4 uppercase">
                        POLITIQUE DE <span className="text-grandmax-blue">RÉCLAMATION</span><span className="text-grandmax-blue ml-1">∞</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
                        Chez GRAND MAX Infinity, nous nous engageons à fournir des produits de haute qualité et à garantir une satisfaction totale à nos clients.
                    </p>
                </div>
            </section>

            <div className="max-w-6xl mx-auto px-4 py-20">
                {/* Introduction */}
                <div className="prose prose-lg max-w-none text-gray-600 mb-20 text-center italic">
                    <p>
                        Toutefois, nous comprenons que des problèmes peuvent survenir et nous avons donc mis en place une politique de réclamation claire et précise.
                    </p>
                </div>

                {/* Conditions Section */}
                <div className="mb-24">
                    <div className="flex items-center gap-3 mb-10">
                        <div className="w-12 h-12 bg-grandmax-blue/10 rounded-xl flex items-center justify-center">
                            <ClipboardList className="text-grandmax-blue" size={28} />
                        </div>
                        <h2 className="text-3xl font-black text-gray-900 tracking-tight uppercase">Conditions de Réclamation</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 flex flex-col items-center text-center">
                            <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center font-black text-grandmax-blue mb-6 border border-gray-100">1</div>
                            <p className="text-gray-700 font-medium">Les produits doivent être facturés dans le territoire de la réclamation.</p>
                        </div>
                        <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 flex flex-col items-center text-center">
                            <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center font-black text-grandmax-blue mb-6 border border-gray-100">2</div>
                            <p className="text-gray-700 font-medium">La réclamation doit être faite par le client primaire (l'acheteur initial du produit).</p>
                        </div>
                        <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 flex flex-col items-center text-center">
                            <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center font-black text-grandmax-blue mb-6 border border-gray-100">3</div>
                            <p className="text-gray-700 font-medium">Réclamation d'un nouvel article effectuée dans les 7 jours suivant l'approbation du retour.</p>
                        </div>
                        <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 flex flex-col items-center text-center">
                            <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center font-black text-grandmax-blue mb-6 border border-gray-100">4</div>
                            <p className="text-gray-700 font-medium">Aucune réclamation de remboursement ou de remise ne sera acceptée sur le produit remplacé.</p>
                        </div>
                        <div className="p-8 rounded-3xl bg-gray-50 border border-gray-100 flex flex-col items-center text-center lg:col-span-2">
                            <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center font-black text-grandmax-blue mb-6 border border-gray-100">5</div>
                            <p className="text-gray-700 font-medium">Le client doit fournir les factures, les numéros de bon de commande ainsi que le numéro d'identification client.</p>
                        </div>
                    </div>
                </div>

                {/* Procedure Section */}
                <div className="mb-24 bg-gray-900 rounded-[3rem] p-10 md:p-20 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-grandmax-blue/20 rounded-full blur-3xl"></div>

                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-12">
                            <FileText className="text-grandmax-blue" size={36} />
                            <h2 className="text-3xl font-black tracking-tight uppercase">Procédure de Réclamation</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
                            {[
                                { step: "01", title: "Contactez le Service Client", desc: "Signalez le problème en fournissant des détails sur le produit et le problème rencontré." },
                                { step: "02", title: "Documents Nécessaires", desc: "Préparez factures, bons de commande et votre numéro d'identification client." },
                                { step: "03", title: "Évaluation", desc: "Notre équipe évaluera l'éligibilité pour un retour ou un remplacement." },
                                { step: "04", title: "Retour du Produit", desc: "Si approuvée, suivez les instructions pour retourner le produit défectueux ou incomplet." },
                                { step: "05", title: "Réception et Inspection", desc: "Nous procédons à une inspection pour confirmer le problème signalé." },
                                { step: "06", title: "Remplacement", desc: "Un nouvel article est expédié dans les 7 jours suivant l'approbation du retour." }
                            ].map((item) => (
                                <div key={item.step} className="flex gap-6 group">
                                    <div className="text-5xl font-black text-white/10 group-hover:text-grandmax-blue/40 transition-colors select-none">
                                        {item.step}
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold mb-2 group-hover:text-grandmax-blue transition-colors">{item.title}</h4>
                                        <p className="text-gray-400 leading-relaxed text-sm">
                                            {item.desc}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Exclusions & Responsibility */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
                    <div className="p-10 rounded-[2.5rem] bg-red-50/50 border border-red-100">
                        <h2 className="text-2xl font-black text-gray-900 mb-8 flex items-center gap-3">
                            <ShieldAlert className="text-red-500" size={28} />
                            Exclusions
                        </h2>
                        <ul className="space-y-4">
                            {[
                                "Mauvaise utilisation ou négligence.",
                                "Produits sans preuve d'achat valide.",
                                "Modifications ou réparations non autorisées.",
                                "Réclamations hors des délais spécifiés."
                            ].map((text, i) => (
                                <li key={i} className="flex items-start gap-3 text-gray-700">
                                    <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 flex-shrink-0"></div>
                                    <span className="text-sm font-medium">{text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="p-10 rounded-[2.5rem] bg-gray-50 border border-gray-100">
                        <h2 className="text-2xl font-black text-gray-900 mb-8 flex items-center gap-3">
                            <UserCheck className="text-grandmax-blue" size={28} />
                            Responsabilités du Client
                        </h2>
                        <ul className="space-y-4">
                            {[
                                "Vérifier l'état des produits lors de la réception.",
                                "Signaler immédiatement tout problème.",
                                "Conserver les factures et documents relatifs à l'achat.",
                                "Suivre les instructions fournies par le service client.",
                                "Assurer un emballage correct pour le retour des produits."
                            ].map((text, i) => (
                                <li key={i} className="flex items-start gap-3 text-gray-700">
                                    <div className="w-1.5 h-1.5 rounded-full bg-grandmax-blue mt-2 flex-shrink-0"></div>
                                    <span className="text-sm font-medium">{text}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Support Section */}
                <div className="text-center bg-gray-50 rounded-[3rem] p-12 border border-gray-100">
                    <Mail className="text-grandmax-blue mx-auto mb-6" size={48} />
                    <h2 className="text-3xl font-black text-gray-900 mb-6 tracking-tight uppercase">Contacts et Support</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto mb-8 text-lg">
                        Notre équipe est disponible pour vous aider et répondre à vos questions du lundi au vendredi, de 9h à 18h.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href={`mailto:${info.email}`} className="px-10 py-5 bg-grandmax-blue text-white font-black rounded-2xl shadow-xl shadow-grandmax-blue/20 hover:bg-grandmax-blue/90 transition transform hover:-translate-y-1">
                            INITIER UNE RÉCLAMATION
                        </a>
                    </div>
                </div>

                <div className="mt-20 text-center border-t border-gray-100 pt-16">
                    <p className="text-gray-500 italic mb-8 max-w-2xl mx-auto">
                        Merci d'avoir choisi GRAND MAX Infinity. Nous nous engageons à vous offrir des produits de qualité et un service exceptionnel.
                    </p>
                    <p className="font-black text-2xl text-grandmax-dark tracking-tighter uppercase">
                        GRAND <span className="text-grandmax-blue">MAX</span> Infinity<span className="text-grandmax-blue ml-1 italic">∞</span>
                    </p>
                </div>
            </div>
        </div>
    );
}
