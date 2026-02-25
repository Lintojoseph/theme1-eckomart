import React from 'react';
import { MapPin } from 'lucide-react';

const ContactInfoMap = () => {
    const stores = [
        {
            city: "Berlin Germany Store",
            address: "253 Daniel Road, FKT 2588 Berlin, Germany.",
            phone: "+859 (76) 259 8328",
            email: "info@example.com"
        },
        {
            city: "Frankfurt Germany Store",
            address: "253 Daniel Road, FKT 2588 Berlin, Germany.",
            phone: "+859 (76) 259 8328",
            email: "info@example.com"
        }
    ];

    return (
        <div className="max-w-7xl mx-auto px-4 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Side: Contact Info */}
                <div className="lg:col-span-1 flex flex-col gap-6">
                    <div className="mb-4">
                        <h2 className="text-2xl font-bold text-gray-900 mb-2">You can ask us questions !</h2>
                        <p className="text-sm text-gray-500 leading-relaxed">
                            Contact us for all your questions and opinions, or you can solve your problems in a shorter time with our contract offices.
                        </p>
                    </div>

                    {stores.map((store, idx) => (
                        <div key={idx} className="bg-gray-50/80 p-6 rounded-xl border border-gray-100 flex gap-4 hover:shadow-sm transition-shadow">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm shrink-0">
                                <MapPin className="text-green-600" size={24} strokeWidth={1.5} />
                            </div>
                            <div>
                                <h3 className="text-sm font-bold text-gray-900 mb-2">{store.city}</h3>
                                <p className="text-xs text-gray-500 mb-2">{store.address}</p>
                                <p className="text-xs font-semibold text-gray-900 mb-1">{store.phone}</p>
                                <a href={`mailto:${store.email}`} className="text-xs text-green-600 hover:underline">{store.email}</a>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Right Side: Google Map Mockup */}
                <div className="lg:col-span-2 h-[400px] lg:h-auto rounded-xl overflow-hidden shadow-sm border border-gray-200 relative group">
                    {/* Mocking a map with an image */}
                    <div className="absolute inset-0 bg-gray-200 map-bg flex items-center justify-center">
                        <div className="absolute inset-0 opacity-70"
                            style={{
                                backgroundImage: "url('https://maps.googleapis.com/maps/api/staticmap?center=Berlin,Germany&zoom=13&size=800x600&maptype=roadmap&sensor=false')",
                                backgroundSize: 'cover',
                                backgroundPosition: 'center'
                            }}
                        />
                        <div className="absolute w-full h-full bg-blue-50/30"></div>

                        <div className="relative z-10 flex flex-col items-center gap-2 group-hover:scale-105 transition-transform duration-500">
                            <div className="bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full font-semibold text-sm shadow-md text-gray-700">
                                Use ctrl + scroll to zoom the map
                            </div>
                        </div>

                        {/* Fake UI map elements */}
                        <div className="absolute top-4 left-4 bg-white px-3 py-1.5 shadow text-blue-600 text-[10px] font-semibold cursor-pointer rounded">
                            View larger map
                        </div>

                        <div className="absolute bottom-4 right-4 flex flex-col gap-2">
                            <div className="w-8 h-8 bg-white flex items-center justify-center shadow text-gray-600 font-bold rounded cursor-pointer">+</div>
                            <div className="w-8 h-8 bg-white flex items-center justify-center shadow text-gray-600 font-bold rounded cursor-pointer">-</div>
                        </div>
                        <div className="absolute bottom-4 right-16 flex items-center gap-2 bg-white/70 px-2 py-1 text-[8px] text-gray-500 rounded">
                            <span>Map data ©2026 Google</span>
                            <span>Terms</span>
                            <span>Report a map error</span>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ContactInfoMap;
