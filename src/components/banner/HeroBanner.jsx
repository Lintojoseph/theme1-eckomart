import React from 'react';
import { Link } from "react-router-dom";

const HeroBanner = () => {
    return (
        <div
            className="relative w-full text-white min-h-[400px] md:min-h-[500px] flex items-center px-4 md:px-16 overflow-hidden bg-slate-900 bg-center bg-cover bg-no-repeat"
            style={{ backgroundImage: "url('/images/banner.png')" }}
        >
            <div className="relative z-10 max-w-xl md:ml-12 lg:ml-24">
                <p className="text-yellow-400 text-sm font-semibold tracking-wider mb-2 uppercase">
                    Discover 50% off summer fruit selection
                </p>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4 text-white">
                    Don't miss our amazing grocery deals
                </h1>
                <p className="text-gray-300 mb-8 text-sm md:text-base max-w-md">
                    Get fresh farm produce directly to your door. We provide the best quality healthy food for your daily needs. sign up today to get massive discounts.
                </p>
                <Link
                    to="/shop"
                    className="inline-block bg-primary hover:bg-green-600 text-white px-8 py-3 rounded-md font-semibold transition shadow-lg transform hover:-translate-y-1"
                    >
                    Shop Now
                    </Link>
            </div>
        </div>
    );
};

export default HeroBanner;
