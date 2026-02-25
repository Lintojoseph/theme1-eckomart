import React from 'react';
import { Search, Bell, Menu, AArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';

const Topnav = ({ onMenuClick }) => {
    return (
        <header className="h-16 bg-white border-b border-gray-100 flex items-center justify-between px-4 lg:px-8">
            <div className="flex items-center gap-4">
                <button
                    onClick={onMenuClick}
                    className="text-gray-500 hover:text-gray-700 lg:hidden p-1"
                >
                    <Menu size={24} />
                </button>
                <button className="hidden lg:block text-gray-500 p-1">
                    <Menu size={20} />
                </button>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                <button className="p-2 border border-gray-200 rounded-full text-gray-500 hover:bg-gray-50 hover:text-primary transition shrink-0">
                    <Search size={16} />
                </button>

                <button className="relative p-2 border border-gray-200 rounded-full text-gray-500 hover:bg-gray-50 hover:text-primary transition shrink-0">
                    <Bell size={16} />
                    <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </button>

                <button className="p-2 border border-gray-200 rounded-full text-gray-500 hover:bg-gray-50 hover:text-primary transition shrink-0">
                    <AArrowDown size={16} />
                </button>

                <div className="flex items-center gap-2 ml-2 cursor-pointer relative shrink-0">
                    <div className="w-8 h-8 rounded-full bg-gray-200 overflow-hidden border border-gray-200">
                        {/* Fake avatar */}
                        <img src="/images/categories/Organic Lemonade.jpg" alt="User" className="w-full h-full object-cover" />
                    </div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full"></span>
                </div>
            </div>
        </header>
    );
};

export default Topnav;
