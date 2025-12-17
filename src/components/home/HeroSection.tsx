import Link from "next/link";
import Image from "next/image";

export default function HeroSection() {
    return (
        <section className="bg-white">
            {/* Main Hero Grid */}
            <div className="max-w-[1500px] mx-auto">
                <div className="relative h-[400px] md:h-[500px] w-full bg-gray-200 overflow-hidden">
                    {/* Placeholder for Hero Image */}
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-900/10 to-transparent z-10" />
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                        {/* Mock Image Background */}
                        <div className="w-full h-full bg-grandmax-blue/10 flex items-center justify-center">
                            <span className="text-4xl font-bold text-grandmax-blue/20">Banner Image Area</span>
                        </div>
                    </div>

                    <div className="absolute left-8 md:left-16 top-1/2 -translate-y-1/2 z-20 max-w-lg">
                        <h1 className="text-4xl md:text-6xl font-black text-grandmax-dark mb-4 leading-tight">
                            UNE VISION <span className="text-grandmax-blue">INFINIE</span> DU COMMERCE
                        </h1>
                        <p className="text-lg text-gray-700 mb-8 font-medium">Découvrez nos meilleures offres sur une large sélection de produits.</p>
                        <Link href="#" className="bg-grandmax-blue text-white px-8 py-3 rounded-full font-bold hover:bg-blue-600 transition shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                            Acheter Maintenant
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}
