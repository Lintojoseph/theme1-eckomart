import React from 'react';
import { statsData } from '../../data/about';

const AboutHero = () => {
    return (
        <div className="relative w-full">
            {/* Background Section */}
            <div
                className="relative w-full min-h-[400px] flex items-center justify-center bg-gray-900 bg-center bg-cover bg-no-repeat"
                style={{ backgroundImage: "url('/images/banner.png')" }}
            >
                <div className="absolute inset-0 bg-black/60 z-0"></div>

                <div className="relative z-10 text-center px-4 max-w-3xl pb-16 pt-10">
                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Do You Want To Know Us?
                    </h1>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed pulvinar id mi non vulputate nulla et
                        dignissim volutpat purus tempor, vel facilisis nisi efficitur nulla elit sit amet.
                    </p>
                    <button className="bg-primary hover:bg-green-600 text-white px-8 py-3 rounded-md font-semibold transition">
                        Contact Us
                    </button>
                </div>
            </div>

            {/* Floating Stats Bar */}
            <div className="max-w-5xl mx-auto px-4 relative z-20 -mt-16 md:-mt-20">
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 py-6 px-4 md:px-12 grid grid-cols-2 md:grid-cols-4 gap-6 divide-x divide-transparent md:divide-gray-200">
                    {statsData.map((stat, idx) => (
                        <div key={idx} className="flex items-center justify-center gap-3">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-800">{stat.title}</h2>
                            <p className="text-xs text-gray-500 font-semibold uppercase tracking-wider whitespace-pre-line">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default AboutHero;
