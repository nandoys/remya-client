"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check, X, AlertCircle } from "lucide-react";

export interface SelectionOption {
    key: string;
    label: string;
    price?: number;
    available?: boolean;
    description?: string;
    icon?: React.ReactNode;
}

interface CustomSelectProps {
    name: string;
    label?: string;
    value: string;
    onChange: (value: string) => void;
    options: SelectionOption[];
    placeholder?: string;
    className?: string;
    disabled?: boolean;
}

export default function CustomSelect({
    name,
    label,
    value,
    onChange,
    options,
    placeholder = "Sélectionner une option",
    className = "",
    disabled = false
}: CustomSelectProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Detect mobile view
    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    const selectedOption = options.find(opt => opt.key === value);

    const handleSelect = (key: string, available: boolean = true) => {
        if (available === false) return;
        onChange(key);
        setIsOpen(false);
    };

    // Close on click outside for desktop
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        if (!isMobile) {
            document.addEventListener("mousedown", handleClickOutside);
        }
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [isMobile]);

    // Prevent scroll on mobile when open
    useEffect(() => {
        if (isMobile && isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isMobile, isOpen]);

    return (
        <div className={`w-full ${className}`}>
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                </label>
            )}

            <div className="relative" ref={dropdownRef}>
                {/* Trigger Button */}
                <button
                    type="button"
                    name={name}
                    onClick={() => !disabled && setIsOpen(!isOpen)}
                    disabled={disabled}
                    className={`w-full flex items-center justify-between px-3 py-2 border border-gray-300 rounded-md bg-white text-left shadow-sm transition-all focus:outline-none focus:ring-1 focus:ring-grandmax-blue focus:border-grandmax-blue sm:text-sm ${disabled ? "bg-gray-50 text-gray-400 cursor-not-allowed opacity-60" : "text-gray-900 hover:border-gray-400"
                        }`}
                >
                    <span className="truncate">
                        {selectedOption ? (
                            <span className="flex items-center gap-2">
                                {selectedOption.icon && <span className="flex-shrink-0">{selectedOption.icon}</span>}
                                <span className="font-medium text-gray-900">{selectedOption.label}</span>
                                {selectedOption.price !== undefined && (
                                    <span className="text-gray-500 font-normal">
                                        - {selectedOption.price > 0 ? `${selectedOption.price}$` : "Gratuit"}
                                    </span>
                                )}
                            </span>
                        ) : (
                            <span className="text-gray-400">{placeholder}</span>
                        )}
                    </span>
                    <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                </button>

                {/* Desktop Dropdown */}
                {!isMobile && isOpen && (
                    <div className="absolute z-40 mt-1 w-full bg-white border border-gray-200 rounded-md shadow-lg max-h-60 overflow-auto animate-in fade-in slide-in-from-top-1 duration-200">
                        {options.map((opt) => (
                            <button
                                key={opt.key}
                                type="button"
                                disabled={opt.available === false}
                                onClick={() => handleSelect(opt.key, opt.available)}
                                className={`w-full flex items-center justify-between px-4 py-3 text-left text-sm transition-colors border-b border-gray-50 last:border-0 ${value === opt.key
                                    ? "bg-blue-50 text-grandmax-blue font-bold px-4"
                                    : "text-gray-700 hover:bg-gray-50"
                                    } ${opt.available === false ? "opacity-50 cursor-not-allowed bg-gray-50" : ""}`}
                            >
                                <div className="flex flex-col">
                                    <span className="flex items-center gap-2">
                                        {opt.icon && <span className="flex-shrink-0">{opt.icon}</span>}
                                        {opt.label}
                                        {opt.available === false && (
                                            <span className="text-[10px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded leading-none font-bold uppercase tracking-wider">
                                                Indisponible
                                            </span>
                                        )}
                                    </span>
                                    {opt.price !== undefined && (
                                        <span className={`text-xs mt-0.5 ${value === opt.key ? "text-blue-500" : "text-gray-500"}`}>
                                            {opt.price > 0 ? `${opt.price}$ / 3 mois` : "Gratuit à vie"}
                                        </span>
                                    )}
                                </div>
                                {value === opt.key && <Check size={16} className="text-grandmax-blue" />}
                            </button>
                        ))}
                    </div>
                )}

                {/* Mobile Bottom Sheet Overlay */}
                {isMobile && isOpen && (
                    <div className="fixed inset-0 z-[150] flex items-end justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
                        {/* Backdrop to close */}
                        <div className="absolute inset-0" onClick={() => setIsOpen(false)} />

                        {/* Bottom Sheet */}
                        <div className="relative w-full max-h-[85vh] bg-white rounded-t-[32px] shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-400 flex flex-col pt-1 pb-safe">
                            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto my-3 shrink-0" />

                            <div className="flex items-center justify-between px-6 pb-4 border-b">
                                <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight">{label || "Sélectionner"}</h3>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors active:scale-90"
                                >
                                    <X className="h-5 w-5 text-gray-500" />
                                </button>
                            </div>

                            <div className="overflow-y-auto flex-1 px-4 py-6 space-y-3">
                                {options.map((opt) => (
                                    <button
                                        key={opt.key}
                                        type="button"
                                        disabled={opt.available === false}
                                        onClick={() => handleSelect(opt.key, opt.available)}
                                        className={`w-full flex items-center gap-4 p-4 text-left rounded-2xl transition-all border-2 ${value === opt.key
                                            ? "bg-blue-50 border-grandmax-blue shadow-sm"
                                            : opt.available === false
                                                ? "bg-gray-50 border-gray-100 opacity-60 grayscale-[0.3]"
                                                : "bg-white border-gray-100 active:scale-95 active:bg-gray-50"
                                            }`}
                                    >
                                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${value === opt.key ? "border-grandmax-blue bg-grandmax-blue" : "border-gray-300 bg-white"
                                            }`}>
                                            {value === opt.key && <Check size={14} className="text-white" />}
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-0.5">
                                                <p className={`font-black tracking-tight ${value === opt.key ? "text-grandmax-blue text-base" : "text-gray-900 text-sm"}`}>
                                                    {opt.label}
                                                </p>
                                                {opt.price !== undefined && (
                                                    <p className={`font-black ${value === opt.key ? "text-grandmax-blue text-base" : "text-gray-900 text-sm"}`}>
                                                        {opt.price > 0 ? `${opt.price}$` : "Gratuit"}
                                                    </p>
                                                )}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <p className="text-xs text-gray-500">
                                                    {opt.description || (opt.price !== undefined ? (opt.price > 0 ? "Abonnement trimestriel (90 jours)" : "Accès standard illimité") : "")}
                                                </p>
                                                {opt.available === false && (
                                                    <span className="bg-red-100 text-red-600 text-[9px] font-black px-1.5 py-0.5 rounded leading-none flex items-center gap-0.5">
                                                        <AlertCircle size={10} /> INDISPONIBLE
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
