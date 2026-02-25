import React from 'react';

const ContactHero = () => {
    return (
        <div className="relative w-full">
            {/* Background Section */}
            <div
                className="relative w-full h-[300px] md:h-[400px] flex items-center justify-center bg-gray-900 bg-center bg-cover bg-no-repeat"
                style={{ backgroundImage: "url('/images/banner.png')" }}
            >
                <div className="absolute inset-0 bg-black/60 z-0"></div>

                <div className="relative z-10 text-center px-4 max-w-2xl">
                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
                        Ask Us Question
                    </h1>
                    <p className="text-gray-300 text-sm md:text-base leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque pretium mollis ex, vel
                        interdum augue faucibus sit amet. Proin tempor purus ac suscipit...
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ContactHero;
