import React from 'react';
import { reasonsData } from '../../data/about';
import { Sprout } from 'lucide-react';

const WhyChooseUs = () => {
    return (
        <div className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
                <h2 className="text-3xl font-bold text-gray-900 mb-4 tracking-tight">Why You Choose Us?</h2>
                <p className="text-gray-500 text-sm">
                    There ipsum dolor sit amet, consectetur expenience in the layout dolor sit amet. Sed non
                    vulputate pura dolor efficitur nisi. Nulla tempor purus amet non elit..
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {reasonsData.map((reason, idx) => (
                    <div key={idx} className="bg-white border border-gray-100 shadow-sm hover:shadow-lg transition-shadow duration-300 rounded-2xl p-8 flex flex-col items-center text-center">

                        <div className="relative mb-6">
                            <div className="w-20 h-20 flex items-center justify-center relative z-10 text-primary">
                                <Sprout size={48} strokeWidth={1.5} />
                            </div>

                            {/* Background numeral styling */}
                            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[100px] font-bold text-gray-50 opacity-50 select-none z-0">
                                {reason.id}
                            </span>
                        </div>

                        <h3 className="text-lg font-bold text-gray-900 mb-4 relative z-10">{reason.title}</h3>
                        <p className="text-sm text-gray-500 leading-relaxed relative z-10">
                            {reason.text}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default WhyChooseUs;
