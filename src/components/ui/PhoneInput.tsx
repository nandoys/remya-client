"use client";

import { useState, useRef, useEffect } from "react";
import { ChevronDown, Phone } from "lucide-react";
import { COUNTRIES } from "@/lib/constants/country";


interface PhoneInputProps {
    name: string;
    value: string; // Full phone number with dial code
    onChange: (fullNumber: string) => void;
    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
    className?: string;
    label?: string;
    defaultCountryCode?: string;
}

export default function PhoneInput({
    name,
    value,
    onChange,
    placeholder = "Numéro de téléphone",
    required = false,
    disabled = false,
    className = "",
    label,
    defaultCountryCode = "CD"
}: PhoneInputProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [selectedCountry, setSelectedCountry] = useState(
        COUNTRIES.find(c => c.code === defaultCountryCode) || COUNTRIES[0]
    );
    const [localNumber, setLocalNumber] = useState("");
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

    // Parse initial value to extract dial code and number
    useEffect(() => {
        if (value) {
            // Try to find the country from the value
            const matchedCountry = COUNTRIES.find(c => value.startsWith(c.dialCode));
            if (matchedCountry) {
                setSelectedCountry(matchedCountry);
                setLocalNumber(value.replace(matchedCountry.dialCode, "").trim());
            } else {
                // If no match, assume the value is just the local number
                setLocalNumber(value.startsWith("+") ? value : value);
            }
        }
    }, [value]);

    // Close dropdown when clicking outside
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

    // Prevent scrolling when bottom sheet is open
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

    const handleCountrySelect = (country: typeof COUNTRIES[0]) => {
        setSelectedCountry(country);
        setIsOpen(false);
        // Update the full number with new dial code
        onChange(`${country.dialCode}${localNumber}`);
    };

    const handleNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newNumber = e.target.value.replace(/[^\d]/g, ""); // Only allow digits
        setLocalNumber(newNumber);
        onChange(`${selectedCountry.dialCode}${newNumber}`);
    };

    return (
        <div className={className}>
            {label && (
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    {label}
                </label>
            )}
            <div className="relative flex" ref={dropdownRef}>
                {/* Country Selector */}
                <button
                    type="button"
                    onClick={() => !disabled && setIsOpen(!isOpen)}
                    disabled={disabled}
                    className="flex items-center gap-1 px-2 md:px-3 py-2 border border-r-0 border-gray-300 rounded-l-md bg-gray-50 hover:bg-gray-100 focus:outline-none focus:ring-1 focus:ring-grandmax-blue disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <span className="text-base md:text-lg">{selectedCountry.flag}</span>
                    <span className="text-xs md:text-sm text-gray-600 font-medium">{selectedCountry.dialCode}</span>
                    <ChevronDown className="h-3 w-3 md:h-4 md:w-4 text-gray-400" />
                </button>

                {/* Phone Number Input */}
                <div className="relative flex-1">
                    <input
                        type="tel"
                        name={name}
                        value={localNumber}
                        onChange={handleNumberChange}
                        required={required}
                        disabled={disabled}
                        placeholder={placeholder}
                        className="block w-full border border-gray-300 rounded-r-md shadow-sm py-2 px-2 md:px-3 focus:outline-none focus:ring-grandmax-blue focus:border-grandmax-blue text-sm disabled:bg-gray-100 disabled:text-gray-500"
                    />
                </div>

                {/* Desktop Dropdown */}
                {!isMobile && isOpen && (
                    <div className="absolute top-full left-0 z-40 mt-1 w-64 max-h-60 overflow-auto bg-white border border-gray-200 rounded-md shadow-lg">
                        {COUNTRIES.map((country) => (
                            <button
                                key={country.code}
                                type="button"
                                onClick={() => handleCountrySelect(country)}
                                className={`w-full flex items-center gap-3 px-3 py-2 text-left hover:bg-gray-50 ${selectedCountry.code === country.code ? "bg-blue-50" : ""
                                    }`}
                            >
                                <span className="text-lg">{country.flag}</span>
                                <span className="flex-1 text-sm">{country.name}</span>
                                <span className="text-sm text-gray-500">{country.dialCode}</span>
                            </button>
                        ))}
                    </div>
                )}

                {/* Mobile Bottom Sheet Overlay */}
                {isMobile && isOpen && (
                    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 animate-in fade-in duration-200">
                        {/* Backdrop to close */}
                        <div className="absolute inset-0" onClick={() => setIsOpen(false)} />

                        {/* Bottom Sheet */}
                        <div className="relative w-full max-h-[70vh] bg-white rounded-t-2xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-300 flex flex-col">
                            {/* Header */}
                            <div className="flex items-center justify-between p-4 border-b sticky top-0 bg-white">
                                <h3 className="font-bold text-gray-900">Choisir un pays</h3>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-1 hover:bg-gray-100 rounded-full"
                                >
                                    <Phone className="h-5 w-5 rotate-45 text-gray-400" />
                                    {/* Using Phone rotated just for a quick 'X' visual, or I could use X from lucide-react if I import it */}
                                </button>
                            </div>

                            {/* Search or List */}
                            <div className="overflow-y-auto flex-1 pb-8">
                                {COUNTRIES.map((country) => (
                                    <button
                                        key={country.code}
                                        type="button"
                                        onClick={() => handleCountrySelect(country)}
                                        className={`w-full flex items-center gap-4 px-6 py-4 text-left border-b border-gray-50 active:bg-gray-100 ${selectedCountry.code === country.code ? "bg-blue-50 font-bold" : ""
                                            }`}
                                    >
                                        <span className="text-2xl">{country.flag}</span>
                                        <div className="flex-1">
                                            <p className="text-sm text-gray-900">{country.name}</p>
                                            <p className="text-xs text-gray-500">{country.dialCode}</p>
                                        </div>
                                        {selectedCountry.code === country.code && (
                                            <div className="w-2 h-2 bg-grandmax-blue rounded-full" />
                                        )}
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
