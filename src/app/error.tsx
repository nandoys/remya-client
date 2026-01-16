'use client';

import { useEffect } from 'react';
import { RefreshCcw, Home, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error('Application error:', error);
    }, [error]);

    return (
        <div className="min-h-[70vh] flex items-center justify-center px-4 bg-white">
            <div className="max-w-md w-full text-center">
                <div className="mb-8 flex justify-center">
                    <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center text-red-500">
                        <AlertCircle size={48} strokeWidth={1.5} />
                    </div>
                </div>

                <h1 className="text-4xl font-black text-grandmax-dark mb-4 tracking-tight uppercase">
                    Oups ! Une erreur
                </h1>

                <p className="text-gray-500 text-lg mb-10 leading-relaxed">
                    Une erreur inattendue s'est produite. Nos équipes techniques ont été informées.
                </p>

                <div className="grid grid-cols-1 gap-4">
                    <button
                        onClick={() => reset()}
                        className="flex items-center justify-center gap-2 bg-grandmax-blue text-white py-4 px-6 rounded-xl font-bold hover:bg-blue-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                    >
                        <RefreshCcw size={20} />
                        Réessayer
                    </button>

                    <Link
                        href="/"
                        className="flex items-center justify-center gap-2 bg-white text-gray-700 border-2 border-gray-100 py-4 px-6 rounded-xl font-bold hover:bg-gray-50 hover:border-gray-200 transition-all"
                    >
                        <Home size={20} />
                        Retour à l'accueil
                    </Link>
                </div>

                <div className="mt-12 p-4 bg-gray-50 rounded-lg text-left">
                    <p className="text-xs text-gray-400 font-mono break-all line-clamp-2">
                        ID d'erreur: {error.digest || 'no-digest-available'}
                    </p>
                </div>
            </div>
        </div>
    );
}
