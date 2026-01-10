"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
    images: string[];
    title: string;
}

const FALLBACK_IMAGE = "https://placehold.co/600x600?text=GrandMax";

export default function ProductGallery({ images = [], title }: ProductGalleryProps) {
    // Filter and sanitize images to ensure we only have valid strings
    const validImages = Array.isArray(images)
        ? images.filter(img => typeof img === 'string' && img.trim() !== '')
        : [];

    // If no valid images, use fallback
    const displayImages = validImages.length > 0 ? validImages : [FALLBACK_IMAGE];

    const [selectedImage, setSelectedImage] = useState(0);

    // Ensure selectedImage is always in range
    const currentIndex = selectedImage < displayImages.length ? selectedImage : 0;

    return (
        <div className="flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            {displayImages.length > 1 && (
                <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible">
                    {displayImages.map((img, idx) => (
                        <button
                            key={idx}
                            onClick={() => setSelectedImage(idx)}
                            className={`relative w-16 h-16 md:w-20 md:h-20 flex-shrink-0 border-2 rounded-md overflow-hidden ${currentIndex === idx ? "border-grandmax-blue" : "border-gray-200 hover:border-gray-300"
                                }`}
                        >
                            <Image src={img} alt={`${title} ${idx + 1}`} fill className="object-cover" />
                        </button>
                    ))}
                </div>
            )}

            {/* Main Image */}
            <div className="flex-1 relative aspect-square bg-gray-50 rounded-lg overflow-hidden border border-gray-100">
                <Image
                    src={displayImages[currentIndex]}
                    alt={title}
                    fill
                    className="object-contain p-4"
                    priority
                />
            </div>
        </div>
    );
}
