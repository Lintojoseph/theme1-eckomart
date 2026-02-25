import React, { useState } from 'react';
import { Search, LayoutGrid, List } from 'lucide-react';
import VendorCard from './VendorCard';
import { vendorsData } from '../../data/vendors';

const VendorList = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const filteredVendors = vendorsData.filter(v =>
        v.storeName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="max-w-7xl mx-auto px-4 py-16">

            {/* Title & Search bar */}
            <div className="flex flex-col items-center justify-center mb-16">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8 tracking-tight">Vendors List</h1>
                <div className="relative w-full max-w-lg flex items-center relative shadow-sm rounded-lg overflow-hidden">
                    <input
                        type="text"
                        placeholder="Search vendors by name (Ex: Food)..."
                        className="flex-1 px-4 py-3 bg-gray-50 text-sm text-gray-700 outline-none border border-transparent focus:bg-white focus:border-green-300 transition"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button className="absolute right-0 top-0 bottom-0 bg-green-600 text-white px-6 font-semibold text-sm hover:bg-green-700 transition flex items-center gap-2">
                        Search <Search size={16} />
                    </button>
                </div>
            </div>

            {/* Control bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 pb-4 border-b border-gray-100 gap-4">
                <span className="text-xs text-gray-500 font-semibold tracking-wider uppercase">Showing {filteredVendors.length} Products</span>

                <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded text-gray-500 font-semibold">
                        <span>Sort By :</span>
                        <select className="bg-transparent border-none outline-none font-bold text-gray-800 cursor-pointer">
                            <option>Top Rated Shop</option>
                            <option>Newest</option>
                            <option>Alphabetical</option>
                        </select>
                    </div>

                    {/* View toggles */}
                    <div className="flex items-center gap-1 border border-gray-200 rounded p-1">
                        <button className="p-1 rounded text-gray-400 hover:text-green-600 transition"><List size={16} /></button>
                        <button className="p-1 rounded bg-green-600 text-white shadow-sm"><LayoutGrid size={16} /></button>
                    </div>
                </div>
            </div>

            {/* Vendor Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                {filteredVendors.map((vendor, idx) => (
                    <VendorCard key={idx} vendor={vendor} />
                ))}
            </div>

            {/* Empty State */}
            {filteredVendors.length === 0 && (
                <div className="text-center py-20 text-gray-500">
                    No vendors found matching "{searchTerm}".
                </div>
            )}

        </div>
    );
};

export default VendorList;
