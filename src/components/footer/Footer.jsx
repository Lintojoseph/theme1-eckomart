import React from 'react';
import { LayoutGrid, MapPin, Mail, Phone, Clock, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-dark text-gray-300 pt-16 pb-8 text-sm">
            <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 border-b border-gray-700 pb-12 mb-8">

                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center gap-2 text-white">
                        <div className="bg-primary p-1 rounded-md">
                            <LayoutGrid size={24} />
                        </div>
                        <span className="text-2xl font-bold tracking-tight">EKOMART</span>
                    </div>

                    <p className="text-gray-400">
                        EKOMART is a premium multi-vendor grocery template. High Quality products and fast delivery services.
                    </p>

                    <div className="space-y-3 mt-4">
                        <p className="flex items-center gap-2"><MapPin size={16} className="text-primary" /> 5800 Washington Blvd, Chicago, IL 60644</p>
                        <p className="flex items-center gap-2"><Phone size={16} className="text-primary" /> (+1) 234 567 890</p>
                        <p className="flex items-center gap-2"><Mail size={16} className="text-primary" /> youremail@domain.com</p>
                        <p className="flex items-center gap-2"><Clock size={16} className="text-primary" /> Mon - Sat 8:00 AM - 9:00 PM</p>
                    </div>

                    <div className="flex gap-4 pt-2">
                        <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition"><Facebook size={14} /></a>
                        <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition"><Twitter size={14} /></a>
                        <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition"><Linkedin size={14} /></a>
                        <a href="#" className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center hover:bg-primary hover:text-white transition"><Instagram size={14} /></a>
                    </div>
                </div>

                <div>
                    <h4 className="font-bold text-white text-lg mb-6">Our Stores</h4>
                    <ul className="space-y-3">
                        <li><a href="#" className="hover:text-primary transition">New York</a></li>
                        <li><a href="#" className="hover:text-primary transition">London Shop</a></li>
                        <li><a href="#" className="hover:text-primary transition">Los Angeles</a></li>
                        <li><a href="#" className="hover:text-primary transition">Chicago</a></li>
                        <li><a href="#" className="hover:text-primary transition">Las Vegas</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-white text-lg mb-6">Shop Categories</h4>
                    <ul className="space-y-3">
                        <li><a href="#" className="hover:text-primary transition">Fresh Vegetables</a></li>
                        <li><a href="#" className="hover:text-primary transition">Fresh Fruits</a></li>
                        <li><a href="#" className="hover:text-primary transition">Dairy, Bread & Eggs</a></li>
                        <li><a href="#" className="hover:text-primary transition">Meat & Seafood</a></li>
                        <li><a href="#" className="hover:text-primary transition">Cold Drinks & Juices</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold text-white text-lg mb-6">Need Help / Contact Us</h4>
                    <div className="flex gap-4 mb-6">
                        <div className="bg-gray-800 p-3 rounded-full h-fit text-primary">
                            <Phone size={24} />
                        </div>
                        <div>
                            <p className="text-xs text-gray-400">Got questions? Call us 24/7</p>
                            <p className="text-xl font-bold text-primary">+1 (234) 567 890</p>
                        </div>
                    </div>

                    <h5 className="font-bold text-white mb-4">Subscribe to Newsletter:</h5>
                    <div className="flex rounded-md overflow-hidden h-10 border border-gray-700 focus-within:border-primary transition relative">
                        <input type="email" placeholder="Email Address" className="w-full bg-gray-800 px-4 py-2 outline-none text-white text-sm" />
                        <button className="bg-primary text-white hover:bg-green-600 px-4 transition font-semibold absolute right-0 top-0 bottom-0">Subscribe</button>
                    </div>
                </div>

            </div>

            <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-400 text-xs">
                <p>Copyright © 2026 EKOMART. All rights reserved.</p>
                <div className="flex gap-2 items-center">
                    <span className="font-semibold text-gray-300">Payment Accepted:</span>
                    <div className="flex gap-1">
                        <div className="w-8 h-5 bg-purple-600 rounded text-black font-bold flex items-center justify-center text-[8px]">S</div>
                        <div className="w-8 h-5 bg-blue-400 rounded text-black font-bold flex items-center justify-center text-[8px]">V</div>
                        <div className="w-8 h-5 bg-orange-500 rounded text-black font-bold flex items-center justify-center text-[8px]">M</div>
                        <div className="w-8 h-5 bg-gray-300 rounded text-black font-bold flex items-center justify-center text-[8px]">P</div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
