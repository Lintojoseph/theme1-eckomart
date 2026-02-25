import React from 'react';
import { teamData } from '../../data/about';
import { PhoneCall } from 'lucide-react';

const TeamSection = () => {
    return (
        <div className="bg-gray-50 py-20 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-3xl font-bold text-gray-900 mb-4 tracking-tight">Meet Our Expert Team</h2>
                    <p className="text-gray-500 text-sm">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed pulvinar id mi non vulputate nulla et
                        dignissim volutpat purus tempor, vel facilisis nisi efficitur nulla elit sit amet.
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                    {teamData.map((member, idx) => (
                        <div key={idx} className="bg-white rounded-xl overflow-hidden group shadow-sm hover:shadow-xl transition-shadow duration-300 flex flex-col items-center text-center pb-8">
                            <div className="w-full h-64 overflow-hidden bg-gray-100 mb-6 relative">
                                <img
                                    src={member.image}
                                    alt={member.name}
                                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition duration-300"></div>
                            </div>

                            <h3 className="text-lg font-bold text-gray-900 mb-1">{member.name}</h3>
                            <p className="text-xs text-gray-500 mb-4">{member.role}</p>

                            <div className="flex items-center gap-2 text-primary font-semibold text-sm">
                                <PhoneCall size={14} /> <span>{member.phone}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default TeamSection;
