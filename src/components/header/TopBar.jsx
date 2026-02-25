import React from 'react';
import { PhoneCall } from 'lucide-react';

const TopBar = () => {
    return (
        <div className="bg-primary text-white text-xs py-2 px-4 md:px-8 flex justify-between items-center">
            <div className="flex gap-4">
                <span>Free delivery of $50 over! (Standard Product: Free outside London)</span>
            </div>
            <div className="flex gap-4 items-center">
                <span className="flex items-center gap-1"><PhoneCall size={12} /> Call Us: +1 (234) 567 890</span>
                <select className="bg-transparent border-none text-white outline-none text-xs">
                    <option className="text-black">English</option>
                    <option className="text-black">Spanish</option>
                </select>
                <select className="bg-transparent border-none text-white outline-none text-xs">
                    <option className="text-black">USD</option>
                    <option className="text-black">EUR</option>
                </select>
            </div>
        </div>
    );
};

export default TopBar;
