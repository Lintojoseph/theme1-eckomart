import React from 'react';
import { Star, ShoppingCart, Heart, Share2, RefreshCcw } from 'lucide-react';

const ProductInfo = () => {
    return (
        <div className="flex flex-col">
            {/* Badges & Rating */}
            <div className="flex items-center gap-3 mb-3">
                <span className="bg-green-600 text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded">New</span>
                <div className="flex text-yellow-400 items-center">
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} className="text-gray-300" />
                    <span className="text-gray-400 text-xs ml-2">(10 Reviews)</span>
                </div>
            </div>

            {/* Title */}
            <h1 className="text-2xl lg:text-3xl font-bold text-gray-900 leading-tight mb-3">
                Firebase business makes your profit
            </h1>

            {/* Short Description */}
            <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                Priyashop has brought to you the Hijab 2 Pieces Combo Pack PS23...
            </p>

            {/* Pricing */}
            <div className="flex items-end gap-3 mb-6">
                <span className="text-3xl font-bold text-red-500">$50.00</span>
                <span className="text-lg text-gray-400 line-through mb-1">$68.35</span>
            </div>

            {/* Add To Cart */}
            <div className="mb-8">
                <button className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-md font-semibold flex items-center gap-2 transition duration-300">
                    Add to Cart <ShoppingCart size={18} />
                </button>
            </div>

            {/* Meta Info */}
            <div className="space-y-3 border-t border-gray-100 pt-6 mb-6">
                <div className="text-sm"><span className="font-semibold text-gray-800">SKU:</span> <span className="text-gray-500">BO1D0MX8SJ</span></div>
                <div className="text-sm"><span className="font-semibold text-gray-800">Categories:</span> <span className="text-gray-500">T-Shirts, Tops, Mens</span></div>
                <div className="text-sm"><span className="font-semibold text-gray-800">Tags:</span> <span className="text-gray-500">fashion, t-shirts, Men</span></div>
                <div className="text-sm"><span className="font-semibold text-gray-800">LIFE:</span> <span className="text-gray-500">6 Months</span></div>
                <div className="text-sm"><span className="font-semibold text-gray-800">Type:</span> <span className="text-gray-500">original</span></div>
                <div className="text-sm"><span className="font-semibold text-gray-800">Category:</span> <span className="text-gray-500">Beverages, Dairy & Bakery</span></div>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-4 md:gap-6 border-t border-gray-100 pt-6">
                <button className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-green-600 transition">
                    <Heart size={16} /> Add To Wishlist
                </button>
                <button className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-green-600 transition">
                    <Share2 size={16} /> Share On social
                </button>
                <button className="flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-green-600 transition">
                    <RefreshCcw size={16} /> Compare
                </button>
            </div>
        </div>
    );
};

export default ProductInfo;
