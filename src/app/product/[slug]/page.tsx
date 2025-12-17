import { Star, MapPin } from "lucide-react";
import Link from "next/link";

export default function ProductPage({ params }: { params: { slug: string } }) {
    return (
        <div className="max-w-[1500px] mx-auto p-4 bg-white">
            <div className="flex items-center text-xs text-gray-500 mb-4 gap-1">
                Example {'>'} Electronics {'>'} Computers {'>'} Laptops
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[100px_1fr_300px] gap-8">
                {/* Thumbnails (Left) */}
                <div className="hidden md:flex flex-col gap-2">
                    {[1, 2, 3, 4].map(i => (
                        <div key={i} className="border hover:border-amazon-orange rounded cursor-pointer p-1">
                            <div className="w-full aspect-square bg-gray-100"></div>
                        </div>
                    ))}
                </div>

                {/* Main Image */}
                <div className="aspect-square bg-gray-100 flex items-center justify-center">
                    Main Image
                </div>

                {/* Product Details (Middle - Wait, layout above is weird. Usually Thumbnails -> Main Image -> Details -> Buy Box) */}
            </div>

            {/* Fixing the grid for better Amazon layout */}
            <div className="grid grid-cols-1 lg:grid-cols-[4fr_5fr_3fr] gap-8 mt-4">
                {/* Left Column: Image Stack (Simplified for now) */}
                <div className="flex gap-4">
                    <div className="hidden md:flex flex-col gap-2 w-[50px]">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="border hover:border-amazon-orange rounded cursor-pointer p-1">
                                <div className="w-full aspect-square bg-gray-100"></div>
                            </div>
                        ))}
                    </div>
                    <div className="flex-1 bg-gray-100 aspect-[3/4] flex items-center justify-center border rounded">
                        Product Image Area
                    </div>
                </div>

                {/* Middle Column: Info */}
                <div>
                    <h1 className="text-2xl font-medium mb-1">
                        Sample Product Title {params.slug} - High Quality 4K Support
                    </h1>
                    <Link href="#" className="text-teal-700 text-sm hover:underline">Visit the GrandMax Store</Link>
                    <div className="flex items-center gap-2 mt-1 mb-2">
                        <div className="flex text-amber-500 text-sm">
                            {[...Array(4)].map((_, i) => <Star key={i} size={14} fill="currentColor" strokeWidth={0} />)}
                            <Star size={14} strokeWidth={2} />
                        </div>
                        <span className="text-teal-700 text-sm hover:underline">12,345 ratings</span>
                    </div>
                    <hr className="my-2" />

                    <div className="mt-2">
                        <div className="flex items-start gap-2">
                            <span className="text-3xl font-medium">
                                <span className="text-sm align-top relative top-1">$</span>
                                499
                                <span className="text-sm align-top relative top-1">00</span>
                            </span>
                        </div>
                    </div>

                    <div className="mt-4">
                        <h3 className="font-bold mb-2 text-sm">About this item</h3>
                        <ul className="list-disc pl-5 text-sm space-y-1">
                            <li>High performance processor for all your tasks.</li>
                            <li>Crystal clear display with vivid colors.</li>
                            <li>Long lasting battery life up to 12 hours.</li>
                            <li>Lightweight and portable design.</li>
                            <li>Includes 1 year warranty.</li>
                        </ul>
                    </div>
                </div>

                {/* Right Column: Buy Box */}
                <div className="border rounded-md p-4 h-fit shadow-sm bg-white">
                    <div className="text-2xl font-medium text-red-700 mb-2">$499.00</div>
                    <div className="text-sm mb-4">
                        Delivery <span className="font-bold">Thursday, Dec 23</span>
                    </div>
                    <div className="text-lg text-emerald-700 font-medium mb-4">In Stock</div>

                    <div className="flex flex-col gap-2">
                        <button className="bg-[#FFD814] border border-[#FCD200] hover:bg-[#F7CA00] rounded-full py-2 text-sm">Add to Cart</button>
                        <button className="bg-[#FFA41C] border border-[#FF8F00] hover:bg-[#FA8900] rounded-full py-2 text-sm">Buy Now</button>
                    </div>

                    <div className="mt-4 text-xs text-gray-500 space-y-2">
                        <div className="flex justify-between">
                            <span>Ships from</span><span>GrandMax</span>
                        </div>
                        <div className="flex justify-between">
                            <span>Sold by</span><span>GrandMax</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}


