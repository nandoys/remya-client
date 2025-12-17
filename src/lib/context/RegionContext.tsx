"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type Region = "CA" | "GLOBAL";

interface RegionContextType {
    region: Region;
    setRegion: (region: Region) => void;
}

const RegionContext = createContext<RegionContextType | undefined>(undefined);

export function RegionProvider({ children, initialRegion = "GLOBAL" }: { children: React.ReactNode, initialRegion?: Region }) {
    const [region, setRegion] = useState<Region>(initialRegion);

    return (
        <RegionContext.Provider value={{ region, setRegion }}>
            {children}
        </RegionContext.Provider>
    );
}

export function useRegion() {
    const context = useContext(RegionContext);
    if (context === undefined) {
        throw new Error("useRegion must be used within a RegionProvider");
    }
    return context;
}
