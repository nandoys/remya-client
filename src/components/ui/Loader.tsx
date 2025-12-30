import React from 'react';

interface LoaderProps {
    fullScreen?: boolean;
    className?: string;
}

export default function Loader({ fullScreen = false, className = "" }: LoaderProps) {
    const loaderContent = (
        <div className={`flex flex-col items-center justify-center space-y-4 ${className}`}>
            <div className="relative w-16 h-16">
                {/* Outer pulsing ring */}
                <div className="absolute inset-0 rounded-full border-4 border-blue-200 opacity-25 animate-ping"></div>

                {/* Spinning gradient ring */}
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-600 border-l-blue-500 animate-spin"></div>

                {/* Inner dot */}
                <div className="absolute inset-0 m-auto w-4 h-4 bg-blue-600 rounded-full shadow-lg"></div>
            </div>
            <p className="text-gray-500 text-sm font-medium animate-pulse tracking-wider">CHARGEMENT</p>
        </div>
    );

    if (fullScreen) {
        return (
            <div className="fixed inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
                {loaderContent}
            </div>
        );
    }

    return loaderContent;
}
