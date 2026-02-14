import React from 'react';
import { Metadata } from 'next';
import { RefreshCcw, Package, Clock, ShieldCheck, PhoneCall, Send } from 'lucide-react';

export const metadata: Metadata = {
    title: 'Politique de Retour | GrandMax Infinity',
    description: 'Consultez notre politique de retour pour faciliter le processus de retour de vos produits achetés sur GrandMax Infinity.',
};

export default function ReturnPolicyPage() {
    return (
        <div className="bg-white min-h-screen">
            {/* Header Section */}
            <section className="bg-grandmax-dark py-16 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-20 -mr-20 w-80 h-80 bg-grandmax-blue/10 rounded-full blur-3xl"></div>
                <div className="max-w-7xl mx-auto px-4 relative z-10">
                    <h1 className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-4">
                        POLITIQUE DE <span className="text-grandmax-blue">RETOUR</span><span className="text-grandmax-blue ml-1">∞</span>
                    </h1>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">
                        Chez GRAND MAX Infinity, nous nous engageons à vous offrir une expérience d'achat exceptionnelle.
                    </p>
                </div>
            </section>

            <div className="max-w-5xl mx-auto px-4 py-16">
                <div className="prose prose-lg max-w-none text-gray-600 mb-16 text-center">
                    <p>
                        Nous comprenons que parfois, vous pouvez avoir besoin de retourner un produit.
                        Pour faciliter ce processus, veuillez prendre connaissance de notre politique de retour suivante :
                    </p>
                </div>

                {/* Conditions Section */}
                <div className="mb-20">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-10 h-10 bg-grandmax-blue/10 rounded-lg flex items-center justify-center">
                            <ShieldCheck className="text-grandmax-blue" size={24} />
                        </div>
                        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Conditions de Retour</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
                            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-grandmax-blue text-white text-xs flex items-center justify-center font-bold">1</span>
                                État de l'Article
                            </h3>
                            <p className="text-sm">Les articles retournés doivent être dans leur état d'origine, non utilisés, non endommagés et non altérés.</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
                            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-grandmax-blue text-white text-xs flex items-center justify-center font-bold">2</span>
                                Emballage
                            </h3>
                            <p className="text-sm">L'emballage d'origine du produit doit être intact, sans signes d'utilisation. Tout retour avec un emballage endommagé ou absent ne sera pas accepté.</p>
                        </div>
                        <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
                            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-grandmax-blue text-white text-xs flex items-center justify-center font-bold">3</span>
                                Délais de 2 Jours
                            </h3>
                            <p className="text-sm">Les retours doivent être effectués dans les <strong>2 jours</strong> suivant la réception de la marchandise. Passé ce délai, les retours ne seront plus acceptés.</p>
                        </div>
                    </div>
                </div>

                {/* Specific Deadlines Section */}
                <div className="bg-gray-900 rounded-3xl p-8 md:p-12 mb-20 text-white relative overflow-hidden">
                    <div className="absolute bottom-0 right-0 -mb-10 -mr-10 w-64 h-64 bg-grandmax-blue/20 rounded-full blur-3xl"></div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                        <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                            <Clock className="text-grandmax-blue" size={40} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-black mb-4 tracking-tight">Délais Spécifiques</h2>
                            <p className="text-gray-400 text-lg leading-relaxed">
                                <strong>Délais Dépassant 5 Jours :</strong> Pour les retours effectués dans les 5 jours suivant la réception du produit, une autorisation préalable de la direction des garanties est requise. Merci de contacter notre service client pour obtenir cette autorisation.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Procedure Section */}
                <div className="mb-20">
                    <div className="flex items-center gap-3 mb-10">
                        <div className="w-10 h-10 bg-grandmax-blue/10 rounded-lg flex items-center justify-center">
                            <RefreshCcw className="text-grandmax-blue" size={24} />
                        </div>
                        <h2 className="text-2xl font-black text-gray-900 tracking-tight">Procédure de Retour</h2>
                    </div>

                    <div className="space-y-6">
                        <div className="flex gap-6 items-start p-8 rounded-2xl bg-gray-50 border border-gray-100 transition hover:bg-white hover:shadow-xl">
                            <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                                <PhoneCall className="text-grandmax-blue" size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">1. Contactez notre Service Client</h3>
                                <p>Avant de retourner un produit, veuillez contacter notre service client pour signaler votre intention de retour et obtenir un numéro de retour.</p>
                            </div>
                        </div>

                        <div className="flex gap-6 items-start p-8 rounded-2xl bg-gray-50 border border-gray-100 transition hover:bg-white hover:shadow-xl">
                            <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                                <Package className="text-grandmax-blue" size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">2. Préparez votre Retour</h3>
                                <p>Assurez-vous que le produit est dans son état d'origine avec son emballage intact. Incluez la preuve d'achat et le numéro de retour fourni par notre service client.</p>
                            </div>
                        </div>

                        <div className="flex gap-6 items-start p-8 rounded-2xl bg-gray-50 border border-gray-100 transition hover:bg-white hover:shadow-xl">
                            <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center flex-shrink-0">
                                <Send className="text-grandmax-blue" size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">3. Expédiez le Produit</h3>
                                <p>Envoyez le produit à l'adresse fournie par notre service client. Les frais de retour sont à la charge du client, sauf si le retour est dû à une erreur de notre part.</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Specific Conditions Section */}
                <div className="p-8 rounded-3xl border-2 border-dashed border-gray-200">
                    <h2 className="text-xl font-bold text-gray-900 mb-6">Conditions Spécifiques</h2>
                    <ul className="space-y-4 text-gray-600">
                        <li className="flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-grandmax-blue mt-2 flex-shrink-0"></div>
                            <span>Les retours sont effectués selon les conditions prescrites dans ce présent protocole.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-grandmax-blue mt-2 flex-shrink-0"></div>
                            <span>Les produits endommagés, utilisés ou altérés ne seront pas acceptés.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-grandmax-blue mt-2 flex-shrink-0"></div>
                            <span>Les retours sans autorisation préalable, lorsque requis, ne seront pas acceptés.</span>
                        </li>
                    </ul>
                </div>

                <div className="mt-20 text-center">
                    <p className="text-gray-500 italic mb-8">
                        Nous vous remercions pour votre compréhension et votre coopération. Si vous avez des questions ou des préoccupations concernant notre politique de retour, n'hésitez pas à contacter notre service client.
                    </p>
                    <p className="font-black text-2xl text-grandmax-dark tracking-tighter">
                        Merci d'avoir choisi GRAND <span className="text-grandmax-blue">MAX</span> Infinity.
                    </p>
                </div>
            </div>
        </div>
    );
}
