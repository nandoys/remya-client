import React from 'react';
import { Metadata } from 'next';
import { Target, Eye, Infinity as InfinityIcon, Users } from 'lucide-react';

export const metadata: Metadata = {
    title: 'À propos de nous | GrandMax Infinity',
    description: 'Découvrez l\'histoire, la vision et l\'engagement de GrandMax Infinity pour transformer le commerce numérique en Afrique.',
};

export default function AboutPage() {
    return (
        <div className="bg-white">
            {/* Hero Section */}
            <section className="relative py-20 bg-grandmax-dark overflow-hidden">
                <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-grandmax-blue/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-96 h-96 bg-grandmax-blue/10 rounded-full blur-3xl"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-6">
                            À PROPOS DE <span className="text-grandmax-blue">NOUS</span><span className="text-grandmax-blue ml-1">∞</span>
                        </h1>
                        <p className="max-w-3xl mx-auto text-xl text-gray-300 leading-relaxed">
                            Une vision infinie du commerce pour transformer le paysage numérique en Afrique.
                        </p>
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                {/* Introduction Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
                    <div>
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-grandmax-blue/10 text-grandmax-blue text-sm font-bold mb-6">
                            <Users size={16} />
                            <span>NOTRE HISTOIRE</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-8 tracking-tight">
                            GRAND MAX <span className="text-grandmax-blue/80">Infinity</span>
                        </h2>
                        <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                            <p>
                                GRAND MAX Infinity est une entreprise de commerce électronique dédiée à fournir une expérience d’achat en ligne exceptionnelle à ses utilisateurs.
                            </p>
                            <p>
                                Fondée avec l’ambition de transformer le paysage du commerce numérique en Afrique, notre plateforme offre une variété de produits allant de l’électronique à la mode, en passant par l’alimentation et les produits de première nécessité.
                            </p>
                            <p>
                                Notre engagement envers l’innovation, la qualité et la satisfaction client nous pousse à constamment améliorer nos services et à explorer de nouvelles opportunités pour mieux servir notre communauté.
                            </p>
                        </div>
                    </div>
                    <div className="relative">
                        <div className="aspect-square rounded-2xl bg-gray-100 overflow-hidden shadow-2xl">
                            <div className="w-full h-full bg-gradient-to-br from-grandmax-dark to-grandmax-blue flex items-center justify-center p-12">
                                <div className="text-6xl font-black text-white/10 tracking-tighter absolute select-none">GRANDMAX</div>
                                <InfinityIcon size={200} className="text-white/20" />
                            </div>
                        </div>
                        <div className="absolute -bottom-8 -left-8 bg-white p-8 rounded-xl shadow-xl max-w-xs">
                            <p className="text-2xl font-black text-grandmax-dark leading-none mb-2">100%</p>
                            <p className="text-gray-500 text-sm font-medium">Engagement envers la satisfaction client.</p>
                        </div>
                    </div>
                </div>

                {/* Values / Grid Section */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32 text-center">
                    <div className="p-10 rounded-2xl bg-gray-50 border border-gray-100 transition hover:shadow-lg">
                        <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center mx-auto mb-6">
                            <Users className="text-grandmax-blue" size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-4">Qualité Service</h3>
                        <p className="text-gray-600">Notre service client est dédié à offrir une expérience exceptionnelle à chaque interaction.</p>
                    </div>
                    <div className="p-10 rounded-2xl bg-gray-50 border border-gray-100 transition hover:shadow-lg">
                        <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center mx-auto mb-6">
                            <Target className="text-grandmax-blue" size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-4">Offres</h3>
                        <p className="text-gray-600">Nos produits sont rigoureusement sélectionnés pour garantir la meilleure qualité sur le marché.</p>
                    </div>
                    <div className="p-10 rounded-2xl bg-gray-50 border border-gray-100 transition hover:shadow-lg">
                        <div className="w-16 h-16 bg-white rounded-xl shadow-sm flex items-center justify-center mx-auto mb-6">
                            <InfinityIcon className="text-grandmax-blue" size={32} />
                        </div>
                        <h3 className="text-xl font-bold mb-4">Paiements sécurisés</h3>
                        <p className="text-gray-600">Nous garantissons des transactions sécurisées et rapides pour votre tranquillité d'esprit.</p>
                    </div>
                </div>

                {/* Section Details */}
                <div className="space-y-32">
                    {/* Infinity Section */}
                    <div className="flex flex-col md:flex-row gap-16 items-center">
                        <div className="flex-1 order-2 md:order-1">
                            <div className="w-16 h-16 bg-grandmax-blue/10 rounded-xl flex items-center justify-center mb-6">
                                <InfinityIcon className="text-grandmax-blue" size={32} />
                            </div>
                            <h2 className="text-3xl font-black mb-6">Infinity : Bien plus que du commerce</h2>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                Infinity est bien plus qu’une simple plateforme de commerce en ligne. C’est un écosystème complet conçu pour enrichir chaque aspect de votre expérience d’achat. Développée par GRAND MAX Infinity, Infinity vous offre un accès facile et rapide à des milliers de produits, des solutions de paiement sécurisées et des services de livraison efficaces. Avec Infinity, nous redéfinissons la façon dont vous interagissez avec le commerce numérique, en rendant chaque achat plus simple, plus agréable et plus gratifiant.
                            </p>
                        </div>
                        <div className="flex-1 order-1 md:order-2 bg-gray-50 rounded-2xl p-8 w-full">
                            <div className="aspect-video bg-grandmax-dark rounded-xl flex items-center justify-center p-8 overflow-hidden relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-grandmax-blue/20 to-transparent"></div>
                                <span className="text-5xl font-black text-white/10 select-none absolute">INFINITY</span>
                                <InfinityIcon size={120} className="text-grandmax-blue/40 relative z-10" />
                            </div>
                        </div>
                    </div>

                    {/* Vision Section */}
                    <div className="flex flex-col md:flex-row gap-16 items-center">
                        <div className="flex-1 bg-gray-50 rounded-2xl p-8 w-full">
                            <div className="aspect-video bg-grandmax-blue rounded-xl flex items-center justify-center p-8 overflow-hidden relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent"></div>
                                <span className="text-5xl font-black text-white/10 select-none absolute uppercase tracking-widest">Vision</span>
                                <Eye size={120} className="text-white/40 relative z-10" />
                            </div>
                        </div>
                        <div className="flex-1">
                            <div className="w-16 h-16 bg-grandmax-blue/10 rounded-xl flex items-center justify-center mb-6">
                                <Eye className="text-grandmax-blue" size={32} />
                            </div>
                            <h2 className="text-3xl font-black mb-6">Notre Vision</h2>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                Chez GRAND MAX Infinity, notre vision est de révolutionner l’expérience d’achat en ligne en créant un marché numérique innovant et inclusif. Nous nous nous engageons à offrir à nos clients une vaste gamme de produits de haute qualité, un service client exceptionnel et une expérience utilisateur intuitive. Notre objectif est de devenir le leader incontournable du commerce électronique en Afrique, en favorisant la croissance économique locale et en offrant des opportunités à tous nos partenaires.
                            </p>
                        </div>
                    </div>

                    {/* Interet Section */}
                    <div className="flex flex-col md:flex-row gap-16 items-center">
                        <div className="flex-1 order-2 md:order-1">
                            <div className="w-16 h-16 bg-grandmax-blue/10 rounded-xl flex items-center justify-center mb-6">
                                <Target className="text-grandmax-blue" size={32} />
                            </div>
                            <h2 className="text-3xl font-black mb-6">Notre Intérêt</h2>
                            <p className="text-lg text-gray-600 leading-relaxed">
                                Notre intérêt principal réside dans la satisfaction de nos clients et la création de valeur pour nos partenaires. Nous nous efforçons de répondre aux besoins diversifiés de notre clientèle en proposant des produits variés et de qualité, tout en maintenant des prix compétitifs. Nous visons à établir des relations de confiance et à long terme avec nos clients et fournisseurs, en garantissant une transparence totale et un service fiable.
                            </p>
                        </div>
                        <div className="flex-1 order-1 md:order-2 bg-gray-50 rounded-2xl p-8 w-full">
                            <div className="aspect-video bg-grandmax-dark rounded-xl flex items-center justify-center p-8 overflow-hidden relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-transparent"></div>
                                <span className="text-5xl font-black text-white/10 select-none absolute uppercase tracking-widest">Intérêt</span>
                                <Target size={120} className="text-grandmax-blue/40 relative z-10" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <section className="bg-gray-50 py-20 border-t border-gray-100">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-8 tracking-tight">
                        Une vision infinie du commerce.
                    </h2>
                    <p className="text-xl text-gray-600 mb-10">
                        Découvrez comment GRAND MAX Infinity peut améliorer votre quotidien.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="/store" className="px-8 py-4 bg-grandmax-blue text-white font-bold rounded-xl transition hover:bg-grandmax-blue/90 shadow-lg shadow-grandmax-blue/20">
                            Explorer la boutique
                        </a>

                    </div>
                </div>
            </section>
        </div>
    );
}
