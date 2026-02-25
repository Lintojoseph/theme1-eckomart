import React from 'react';
import { Tag, CreditCard, Truck } from 'lucide-react';

const ProductSidebar = () => {
    return (
        <div className="flex flex-col gap-6">
            {/* Available Offers */}
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                <h3 className="font-bold text-gray-800 text-sm mb-4">Available offers</h3>

                <div className="space-y-4">
                    <div className="flex items-start gap-3">
                        <div className="p-1.5 bg-white border border-gray-200 rounded text-gray-500 shrink-0">
                            <Tag size={16} />
                        </div>
                        <p className="text-xs text-gray-600 leading-snug">Get 5% instant discount for the 1st Flipkart Order using Ekomart UPI</p>
                    </div>

                    <div className="flex items-start gap-3">
                        <div className="p-1.5 bg-white border border-gray-200 rounded text-gray-500 shrink-0">
                            <CreditCard size={16} />
                        </div>
                        <p className="text-xs text-gray-600 leading-snug">Flat $250 off on CITI Credit Card EMI Transactions on orders over $50</p>
                    </div>

                    <div className="flex items-start gap-3">
                        <div className="p-1.5 bg-white border border-gray-200 rounded text-gray-500 shrink-0">
                            <Truck size={16} />
                        </div>
                        <p className="text-xs text-gray-600 leading-snug">Free Worldwide Shipping on all orders over $100</p>
                    </div>
                </div>
            </div>

            {/* Guaranteed Safe Checkout */}
            <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
                <h3 className="font-bold text-gray-800 text-sm mb-4">Guaranteed Safe Checkout</h3>
                {/* Fake Payment Icons */}
                <div className="flex gap-2 items-center flex-wrap">
                    <div className="w-10 h-6 bg-blue-800 rounded flex items-center justify-center text-[8px] text-white font-bold italic">VISA</div>
                    <div className="w-10 h-6 bg-orange-500 rounded flex items-center justify-center text-[8px] text-white font-bold">MC</div>
                    <div className="w-10 h-6 bg-blue-500 rounded flex items-center justify-center text-[8px] text-white font-bold">PP</div>
                    <div className="w-10 h-6 bg-blue-400 rounded flex items-center justify-center text-[8px] text-white font-bold">AMEX</div>
                    <div className="w-10 h-6 bg-gray-800 rounded flex items-center justify-center text-[8px] text-white font-bold">JCB</div>
                </div>
            </div>
        </div>
    );
};

export default ProductSidebar;
