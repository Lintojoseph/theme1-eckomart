import React from 'react';
import { Star, MapPin, Phone, ArrowRight } from 'lucide-react';

const VendorCard = ({ vendor }) => {
    const isClosed = vendor.status.toLowerCase() === 'closed';

    return (
        <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 hover:shadow-lg transition-shadow duration-300">

            {/* Brand logo */}
            <div className="mb-6 h-16 w-32 flex items-center justify-start overflow-hidden relative">
                {/* using image mapping */}
                <img
                    src={vendor.storeLogo}
                    alt="Vendor logo"
                    className="w-16 h-16 rounded-full object-cover border border-gray-100 shadow-sm shrink-0"
                />
                <div className="ml-3 font-extrabold text-xl text-green-700 leading-tight italic overflow-hidden whitespace-nowrap text-ellipsis max-w-full hidden">
                    Brand Logo
                </div>
            </div>

            {/* Header */}
            <div className="flex items-center gap-3 mb-3">
                <h3 className="text-xl font-bold text-gray-900">{vendor.storeName}</h3>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded text-white ${isClosed ? 'bg-red-500' : 'bg-green-600'}`}>
                    {isClosed ? 'Closed' : 'Open'}
                </span>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-1 text-yellow-500 mb-6">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} fill={i < Math.floor(vendor.rating) ? 'currentColor' : 'none'} className={i >= Math.floor(vendor.rating) ? 'text-gray-300' : ''} />
                ))}
                <span className="text-xs text-gray-500 ml-2 font-medium">{vendor.rating} out of 5</span>
                <span className="text-xs text-gray-400 ml-1">({vendor.reviews})</span>
            </div>

            {/* Contact info grid */}
            <div className="space-y-3 mb-8">
                <div className="flex items-start gap-3 text-gray-500 text-sm">
                    <MapPin size={16} className="mt-0.5 shrink-0" />
                    <p className="leading-snug">{vendor.address}</p>
                </div>
                <div className="flex items-center gap-3 text-gray-500 text-sm">
                    <Phone size={16} className="shrink-0" />
                    <p>{vendor.phone}</p>
                </div>
            </div>

            {/* Action */}
            <button className="bg-green-600 hover:bg-green-700 text-white font-semibold flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm transition">
                Visit Store <ArrowRight size={16} />
            </button>

        </div>
    );
};

export default VendorCard;
