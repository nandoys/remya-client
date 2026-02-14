"use client";

import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from "lucide-react";
import { grandmaxInfos } from "@/lib/constants/commont";
import { useEffect, useState } from "react";

export default function Footer() {

    const [isCa, setIsCa] = useState(false);
    const [info, setInfo] = useState(grandmaxInfos.com);

    useEffect(() => {
        setIsCa(window.location.hostname.endsWith('.ca'));
    }, []);

    useEffect(() => {
        setInfo(isCa ? grandmaxInfos.ca : grandmaxInfos.com);
    }, [isCa]);

    return (
        <footer className="bg-grandmax-dark text-white pt-16 pb-8 mt-16">
            <div className="max-w-[1400px] mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                {/* Brand */}
                <div>
                    <Link href="/" className="inline-block mb-6">
                        <div className="text-3xl font-black text-white tracking-tighter">
                            GRAND<span className="text-grandmax-blue">MAX</span><span className="text-grandmax-blue ml-1">∞</span>
                        </div>
                    </Link>

                    <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                        Votre destination numéro un pour tous vos besoins. Qualité, rapidité et fiabilité sont nos maîtres mots.
                    </p>
                    <div className="flex items-center gap-4">
                        <Link href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-grandmax-blue transition">
                            <Facebook size={18} />
                        </Link>
                        <Link href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-grandmax-blue transition">
                            <Twitter size={18} />
                        </Link>
                        <Link href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-grandmax-blue transition">
                            <Instagram size={18} />
                        </Link>
                        <Link href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-grandmax-blue transition">
                            <Linkedin size={18} />
                        </Link>
                    </div>
                </div>

                {/* Liens Rapides */}
                <div>
                    <h3 className="text-lg font-bold mb-6">Liens Rapides</h3>
                    <ul className="space-y-3 text-gray-400 text-sm">
                        <li><Link href="/a-propos" className="hover:text-grandmax-blue transition">À propos de nous</Link></li>
                        <li><Link href="/store" className="hover:text-grandmax-blue transition">Nos produits</Link></li>
                        <li><Link href="https://pro.grandmaxinfinity.com" className="hover:text-grandmax-blue transition">Devenir vendeur</Link></li>
                        <li><Link href="https://tmax.grandmaxinfinity.com" className="hover:text-grandmax-blue transition">Devenir livreur</Link></li>
                        <li><Link href="/communaute" className="hover:text-grandmax-blue transition">Communauté</Link></li>
                    </ul>
                </div>

                {/* Service Client */}
                <div>
                    <h3 className="text-lg font-bold mb-6">Service Client</h3>
                    <ul className="space-y-3 text-gray-400 text-sm">
                        <li><Link href="/account" className="hover:text-grandmax-blue transition">Mon Compte</Link></li>
                        <li><Link href="/orders" className="hover:text-grandmax-blue transition">Suivre ma commande</Link></li>
                        <li><Link href="/politique-de-retour" className="hover:text-grandmax-blue transition">Politique de retour</Link></li>
                        <li><Link href="#" className="hover:text-grandmax-blue transition">Garantie</Link></li>
                        <li><Link href="#" className="hover:text-grandmax-blue transition">Politique de confidentialité</Link></li>
                        <li><Link href="#" className="hover:text-grandmax-blue transition">Conditions d'utilisation</Link></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-lg font-bold mb-6">Contact</h3>
                    <ul className="space-y-4 text-gray-400 text-sm">
                        <li className="flex items-start gap-3">
                            <MapPin size={20} className="text-grandmax-blue mt-1" />
                            <span>{info.address},<br />{info.town}</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone size={20} className="text-grandmax-blue" />
                            <span>{info.phone}</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail size={20} className="text-grandmax-blue" />
                            <span>{info.email}</span>
                        </li>
                    </ul>
                </div>
            </div>

            <div className="border-t border-white/10 pt-8">
                <div className="max-w-[1400px] mx-auto px-4 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} GrandMax Infinity. Tous droits réservés.</p>
                    <div className="flex items-center gap-6 mt-4 md:mt-0">
                        <span className="font-bold text-lg text-white">VISA</span>
                        <span className="font-bold text-lg text-white">Mastercard</span>
                        <span className="font-bold text-lg text-white">Stripe</span>
                        <span className="font-bold text-lg text-white">Mobile Money</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
