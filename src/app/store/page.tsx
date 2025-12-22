"use client";

import Link from "next/link";
import { Star } from "lucide-react";
import { useState } from "react";
import CustomSelect from "@/components/ui/CustomSelect";

export default function StorePage() {
    const [sortBy, setSortBy] = useState("featured");

    const sortOptions = [
        { key: "featured", label: "Sort by: Featured" },
        { key: "low-high", label: "Price: Low to High" },
        { key: "high-low", label: "Price: High to Low" },
        { key: "review", label: "Avg. Customer Review" }
    ];

    return (
        <div className="flex max-w-[1500px] mx-auto p-4 gap-6">
            {/* Sidebar Filters */}
            <div className="w-[200px] hidden md:block flex-shrink-0 text-sm">
                <h3 className="font-bold mb-2">Department</h3>
                <div className="flex flex-col gap-1 mb-4 text-gray-700">
                    <Link href="#" className="hover:text-amazon-orange hover:underline font-bold">Electronics</Link>
                    <Link href="#" className="hover:text-amazon-orange hover:underline ml-2">Computers</Link>
                    <Link href="#" className="hover:text-amazon-orange hover:underline ml-2">Camera & Photo</Link>
                    <Link href="#" className="hover:text-amazon-orange hover:underline ml-2">Headphones</Link>
                </div>

                <h3 className="font-bold mb-2">Avg. Customer Review</h3>
                <div className="flex flex-col gap-1 mb-4">
                    {[4, 3, 2, 1].map((stars) => (
                        <div key={stars} className="flex items-center gap-1 cursor-pointer hover:text-amazon-orange">
                            <div className="flex text-amber-500">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} size={16} fill={i < stars ? "currentColor" : "none"} strokeWidth={i < stars ? 0 : 2} />
                                ))}
                            </div>
                            <span className="text-xs">& Up</span>
                        </div>
                    ))}
                </div>

                <h3 className="font-bold mb-2">Price</h3>
                <div className="flex flex-col gap-1 mb-4 text-gray-700">
                    <Link href="#" className="hover:text-amazon-orange hover:underline">Under $25</Link>
                    <Link href="#" className="hover:text-amazon-orange hover:underline">$25 to $50</Link>
                    <Link href="#" className="hover:text-amazon-orange hover:underline">$50 to $100</Link>
                    <Link href="#" className="hover:text-amazon-orange hover:underline">$100 & Above</Link>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1">
                <h1 className="text-2xl font-bold mb-4">Electronics</h1>
                <div className="bg-white p-2 mb-4 border rounded flex flex-col md:flex-row justify-between items-start md:items-center gap-4 text-sm shadow-sm">
                    <span>1-24 of over 100,000 results</span>
                    <div className="w-full md:w-64">
                        <CustomSelect
                            name="sort"
                            value={sortBy}
                            onChange={setSortBy}
                            options={sortOptions}
                            className="bg-gray-50 md:bg-white"
                        />
                    </div>
                </div>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                        <div key={i} className="bg-white border text-left p-4 hover:bg-gray-50 flex flex-col h-full rounded-sm">
                            <div className="h-[200px] bg-gray-100 flex items-center justify-center p-4 mb-2 mix-blend-multiply">
                                {/* Image */}
                            </div>
                            <h2 className="text-base font-medium line-clamp-3 hover:text-amazon-orange cursor-pointer">
                                <Link href={`/product/sample-product-${i}`}>
                                    Sample High Performance Product {i} Description That Is Quite Long
                                </Link>
                            </h2>
                            <div className="flex items-center gap-1 mt-1">
                                <div className="flex text-amber-500">
                                    {[...Array(4)].map((_, j) => <Star key={j} size={14} fill="currentColor" strokeWidth={0} />)}
                                    <Star size={14} strokeWidth={2} />
                                </div>
                                <span className="text-xs text-blue-600 hover:underline cursor-pointer">1,234</span>
                            </div>
                            <div className="mt-2 text-2xl font-medium">
                                <span className="text-xs align-top top-1 relative">$</span>99<span className="text-xs align-top top-1 relative">00</span>
                            </div>
                            <div className="text-xs text-gray-500 mb-2">Delivery <span className="font-bold text-gray-800">Tue, Dec 21</span></div>
                            <button className="mt-auto bg-[#FFD814] hover:bg-[#F7CA00] text-black text-sm py-1 rounded-full px-4 border border-[#FCD200]">
                                Add to Cart
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
