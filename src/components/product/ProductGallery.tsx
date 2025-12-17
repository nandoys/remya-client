"use client";

import { useState } from "react";
import Image from "next/image";

interface ProductGalleryProps {
    images: string[];
    title: string;
}

export default function ProductGallery({ images, title }: ProductGalleryProps) {
    const [selectedImage, setSelectedImage] = useState(0);

    return (
        <div className="flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible">
                {images.map((img, idx) => (
                    <button
                        key={idx}
                        onClick={() => setSelectedImage(idx)}
                        className={`relative w-16 h-16 md:w-20 md:h-20 flex-shrink-0 border-2 rounded-md overflow-hidden ${selectedImage === idx ? "border-grandmax-blue" : "border-gray-200 hover:border-gray-300"
                            }`}
                    >
                        <Image src={img} alt={`${title} ${idx + 1}`} fill className="object-cover" />
                    </button>
                ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 relative aspect-square bg-gray-50 rounded-lg overflow-hidden border border-gray-100">
                <Image
                    src={images[selectedImage]}
                    alt={title}
                    fill
                    className="object-contain p-4"
                    priority
                />
            </div>
        </div>
    );
}
