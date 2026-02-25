import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const AboutDestination = () => {
    const points = [
        "Continuously provide unparalled customer satisfaction",
        "Commitment internally operating safe in a green space.",
        "Unique menus available out safe expense execution delay",
        "Environmental and online business extraction costs",
        "Have any questions or are not sure what concerns",
        "Ultimate firm material dynamic version requires real"
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-20 md:py-28 flex flex-col md:flex-row items-center gap-12">
            {/* Target Image block */}
            <div className="w-full md:w-1/2 flex justify-center">
                <div className="relative w-full max-w-[450px]">
                    {/* using fallback image */}
                    <img
                        src="/images/categories/fresh-vegetables.jpg"
                        alt="Grocery Cart"
                        className="w-full rounded-2xl shadow-xl object-cover h-[500px]"
                    />
                    <div className="absolute top-10 -left-6 w-32 h-32 bg-primary rounded-full mix-blend-multiply opacity-20 filter blur-2xl"></div>
                    <div className="absolute bottom-10 -right-6 w-32 h-32 bg-yellow-400 rounded-full mix-blend-multiply opacity-20 filter blur-2xl"></div>
                </div>
            </div>

            {/* Text block */}
            <div className="w-full md:w-1/2">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-6 tracking-tight">
                    Your Destination for Quality Produce and Pantry Essentials
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-8">
                    We endeavor to continuously meet the high expectations of our clients through execution of the service at large.
                    Our team provides a seamless integration into any project development phase via business process execution of
                    software logic standards forming a consistent high-value assets base structure and operational process. Professionalism,
                    excellence and quality defines the internal structural process and services rendered with quality delivery.
                </p>

                <ul className="space-y-4">
                    {points.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                            <CheckCircle2 size={20} className="text-primary flex-shrink-0 mt-0.5" />
                            <span className="text-gray-600 text-sm">{point}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default AboutDestination;
