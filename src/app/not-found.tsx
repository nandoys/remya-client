import Link from 'next/link';
import { ShoppingBag, Home, Search } from 'lucide-react';

export default function NotFound() {
    return (
        <div className="min-h-[70vh] flex items-center justify-center px-4 bg-white">
            <div className="max-w-md w-full text-center">
                <div className="mb-8 flex justify-center">
                    <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center text-grandmax-blue">
                        <ShoppingBag size={48} strokeWidth={1.5} />
                    </div>
                </div>

                <h1 className="text-4xl font-black text-grandmax-dark mb-4 tracking-tight">
                    PAGE INTROUVABLE
                </h1>

                <p className="text-gray-500 text-lg mb-10 leading-relaxed">
                    Désolé, mais le produit ou la page que vous recherchez n'existe plus ou a été déplacé.
                </p>

                <div className="grid grid-cols-1 gap-4">
                    <Link
                        href="/"
                        className="flex items-center justify-center gap-2 bg-grandmax-blue text-white py-4 px-6 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                        <Home size={20} />
                        Retour à l'accueil
                    </Link>

                    <div className="flex items-center gap-4 py-2">
                        <div className="h-px bg-gray-100 flex-1"></div>
                        <span className="text-sm text-gray-400 font-medium uppercase tracking-widest">Ou</span>
                        <div className="h-px bg-gray-100 flex-1"></div>
                    </div>

                    <Link
                        href="/cart"
                        className="flex items-center justify-center gap-2 bg-white text-gray-700 border-2 border-gray-100 py-4 px-6 rounded-xl font-bold hover:bg-gray-50 hover:border-gray-200 transition-all"
                    >
                        <Search size={20} />
                        Continuer mes achats
                    </Link>
                </div>

                <div className="mt-12 text-sm text-gray-400">
                    <p>© {new Date().getFullYear()} GrandMax Infinity - Tous droits réservés.</p>
                </div>
            </div>
        </div>
    );
}
