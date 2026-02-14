import React from 'react';
import { Metadata } from 'next';
import { Users, Handshake, Zap, BookOpen, Heart, Leaf, Trophy, Target, Globe } from 'lucide-react';

export const metadata: Metadata = {
    title: 'La Communauté | GrandMax Infinity',
    description: 'Rejoignez la communauté GrandMax Infinity, un espace conçu pour encourager le progrès, l\'innovation et le développement durable.',
};

export default function CommunityPage() {
    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section */}
            <section className="bg-grandmax-dark py-24 text-center relative overflow-hidden">
                <div className="absolute top-0 left-0 -mt-24 -ml-24 w-96 h-96 bg-grandmax-blue/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 -mb-24 -mr-24 w-96 h-96 bg-grandmax-blue/10 rounded-full blur-3xl"></div>

                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <h1 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-6">
                        LA COMMUNAUTÉ <span className="text-grandmax-blue">GRANDMAX</span><span className="text-grandmax-blue ml-1">∞</span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
                        Un espace conçu pour encourager le progrès et l'innovation, bâti sur des valeurs de développement durable, de solidarité et d'innovation technologique.
                    </p>
                </div>
            </section>

            {/* Benefits Section */}
            <section className="py-20 max-w-7xl mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-4">Avantages de la Communauté</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        En rejoignant notre communauté, vous entrez au cœur de notre mission où l'innovation et le progrès technologique sont des pratiques quotidiennes.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 transition hover:shadow-xl hover:bg-white group">
                        <div className="w-14 h-14 bg-grandmax-blue/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-grandmax-blue transition-colors">
                            <Zap className="text-grandmax-blue group-hover:text-white" size={28} />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Technologies de pointe</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">Accès exclusif à des technologies et des innovations qui transforment le marché.</p>
                    </div>

                    <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 transition hover:shadow-xl hover:bg-white group">
                        <div className="w-14 h-14 bg-grandmax-blue/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-grandmax-blue transition-colors">
                            <Handshake className="text-grandmax-blue group-hover:text-white" size={28} />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Collaborations</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">Collaborations enrichissantes avec des leaders et des innovateurs dans divers secteurs.</p>
                    </div>

                    <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 transition hover:shadow-xl hover:bg-white group">
                        <div className="w-14 h-14 bg-grandmax-blue/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-grandmax-blue transition-colors">
                            <Target className="text-grandmax-blue group-hover:text-white" size={28} />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Outils & Ressources</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">Améliorez continuellement vos pratiques commerciales et de production.</p>
                    </div>

                    <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 transition hover:shadow-xl hover:bg-white group">
                        <div className="w-14 h-14 bg-grandmax-blue/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-grandmax-blue transition-colors">
                            <BookOpen className="text-grandmax-blue group-hover:text-white" size={28} />
                        </div>
                        <h3 className="text-xl font-bold mb-3">Supports & Formations</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">Rester à la pointe du progrès technologique et commercial.</p>
                    </div>
                </div>
            </section>

            {/* Importance & Values */}
            <section className="py-20 bg-gray-900 text-white overflow-hidden relative">
                <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-grandmax-blue/20 rounded-full blur-3xl"></div>
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-black mb-8 tracking-tight">Importance de la Communauté</h2>
                            <p className="text-gray-400 text-lg mb-12 leading-relaxed">
                                Notre communauté est fondée sur des principes de développement durable, affirmant notre engagement envers une croissance qui respecte et valorise la biodiversité et la solidité des écosystèmes.
                            </p>
                            <div className="space-y-8">
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Leaf className="text-grandmax-blue" size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold mb-2">Développement durable</h4>
                                        <p className="text-gray-400">Nous œuvrons pour un avenir où le commerce et l'environnement prospèrent ensemble.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Globe className="text-grandmax-blue" size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold mb-2">Solidité des relations</h4>
                                        <p className="text-gray-400">Chaque membre contribue à un réseau robuste, capable de résister et s'adapter au marché.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center flex-shrink-0">
                                        <Heart className="text-grandmax-blue" size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold mb-2">Préservation de la biodiversité</h4>
                                        <p className="text-gray-400">Nos actions protègent et enrichissent notre planète sous toutes ses formes.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="aspect-square bg-white/5 rounded-3xl p-12 flex items-center justify-center border border-white/10">
                                <div className="text-center">
                                    <Users className="text-grandmax-blue mx-auto mb-6" size={120} />
                                    <p className="text-3xl font-black tracking-tighter">ÉCOSYSTÈME ROBUSTE</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Objectives Section */}
            <section className="py-20 max-w-7xl mx-auto px-4 text-center">
                <div className="max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-6">Objectif de la Communauté</h2>
                    <p className="text-gray-600 text-lg">
                        Créer un écosystème où chaque membre peut prospérer tout en contribuant activement au bien-être collectif.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="p-8 border border-gray-100 rounded-3xl">
                        <h4 className="font-bold text-lg mb-4">Innovation</h4>
                        <p className="text-gray-600">Favoriser l’innovation dans tous les aspects du commerce et de la production.</p>
                    </div>
                    <div className="p-8 border border-gray-100 rounded-3xl">
                        <h4 className="font-bold text-lg mb-4">Développement</h4>
                        <p className="text-gray-600">Soutenir le développement personnel et professionnel de chaque membre.</p>
                    </div>
                    <div className="p-8 border border-gray-100 rounded-3xl">
                        <h4 className="font-bold text-lg mb-4">Équilibre</h4>
                        <p className="text-gray-600">Croissance économique et responsabilité environnementale équilibrées.</p>
                    </div>
                </div>
            </section>

            {/* Members Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-black text-gray-900 tracking-tight mb-4">Membres de la Communauté</h2>
                        <p className="text-gray-600">Découvrez les différents acteurs qui font vivre notre réseau.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="flex gap-6 p-8 bg-white rounded-3xl shadow-sm border border-gray-100 transition hover:shadow-md">
                            <div className="w-14 h-14 bg-grandmax-blue/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                                <Handshake className="text-grandmax-blue" size={28} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Membres Fournisseurs</h3>
                                <p className="text-gray-600 text-sm">Entreprises et entrepreneurs fournissant des produits et services innovants, soutenant ainsi la chaîne de valeur.</p>
                            </div>
                        </div>

                        <div className="flex gap-6 p-8 bg-white rounded-3xl shadow-sm border border-gray-100 transition hover:shadow-md">
                            <div className="w-14 h-14 bg-grandmax-blue/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                                <Trophy className="text-grandmax-blue" size={28} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Membres de Challenge</h3>
                                <p className="text-gray-600 text-sm">Individus et groupes qui repoussent les limites de l’innovation, participant à des défis complexes.</p>
                            </div>
                        </div>

                        <div className="flex gap-6 p-8 bg-white rounded-3xl shadow-sm border border-gray-100 transition hover:shadow-md">
                            <div className="w-14 h-14 bg-grandmax-blue/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                                <Users className="text-grandmax-blue" size={28} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Membres de Solidarité</h3>
                                <p className="text-gray-600 text-sm">Acteurs engagés dans des initiatives de soutien mutuel et de développement communautaire.</p>
                            </div>
                        </div>

                        <div className="flex gap-6 p-8 bg-white rounded-3xl shadow-sm border border-gray-100 transition hover:shadow-md">
                            <div className="w-14 h-14 bg-grandmax-blue/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                                <Leaf className="text-grandmax-blue" size={28} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold mb-2">Membres Planète Verte</h3>
                                <p className="text-gray-600 text-sm">Partisans et défenseurs de pratiques écologiques intégrant la durabilité dans toutes les facettes.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-4xl font-black text-gray-900 mb-8 tracking-tighter">
                        DÉPASSEZ LES LIMITES DU POSSIBLE AVEC <span className="text-grandmax-blue uppercase tracking-widest">GRAND MAX INFINITY</span>
                    </h2>
                    <p className="text-xl text-gray-600 mb-12">Là où chaque achat propulse une vision infinie du commerce.</p>
                    <a href="/register" className="px-10 py-5 bg-grandmax-blue text-white font-black rounded-2xl shadow-xl shadow-grandmax-blue/20 hover:bg-grandmax-blue/90 transition transform hover:-translate-y-1">
                        REJOINDRE LA COMMUNAUTÉ
                    </a>
                </div>
            </section>
        </div>
    );
}
