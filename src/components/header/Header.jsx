import React from 'react';
import { useState } from "react";
import { Search, User, Heart, ShoppingCart, LayoutGrid, MapPin, Repeat } from 'lucide-react';
import TopBar from './TopBar';
import Navbar from './Navbar';
import WishlistDropdown from "./WishlistDropdown";
import { useWishlist } from "../../context/WishlistContext";
import CartDropdown from "./CartDropdown";
import { useCart } from "../../context/CartContext";

const Header = () => {
    const { wishlist, toast } = useWishlist();
const [openWishlist, setOpenWishlist] = useState(false);
const { cart, cartToast } = useCart();
const [openCart, setOpenCart] = useState(false);
    return (
        <header className="w-full">
            <TopBar />

            {/* Main Header */}
            <div className="py-4 px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4 bg-white border-b border-gray-100">
                {/* Logo */}
                <div className="flex items-center gap-2">
                    <div className="bg-primary text-white p-1 rounded-md">
                        <LayoutGrid size={32} />
                    </div>
                    <span className="text-2xl font-bold tracking-tight">EKOMART</span>
                </div>

                {/* Search */}
                <div className="flex-1 w-full max-w-2xl flex border border-gray-300 rounded-md overflow-hidden bg-white">
                    <select className="bg-gray-100 px-4 py-2 text-sm border-r border-gray-300 outline-none w-40 text-gray-600 hidden md:block">
                        <option>All Categories</option>
                        <option>Vegetables</option>
                        <option>Fruits</option>
                    </select>
                    <input
                        type="text"
                        placeholder="Search for products, categories..."
                        className="flex-1 px-4 py-2 outline-none text-sm w-full"
                    />
                    <button className="bg-primary text-white px-6 py-2 hover:bg-green-600 transition flex items-center gap-2">
                        <Search size={16} /> <span className="hidden sm:inline">Search</span>
                    </button>
                </div>

                {/* Icons */}
                <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 text-gray-600 hover:text-primary transition group">
                        <div className="relative border border-gray-200 p-2 rounded-full group-hover:border-primary">
                            <User size={20} />
                        </div>
                        <div className="hidden lg:flex flex-col text-left text-xs">
                            <span className="text-gray-400">Account</span>
                            <span className="font-semibold text-gray-800">Login / Register</span>
                        </div>
                    </button>

                    <div className="relative">
                    <button
                        onClick={() => setOpenWishlist(!openWishlist)}
                        className="flex items-center gap-2 text-gray-600 hover:text-primary transition group"
                    >
                        <div className="relative border border-gray-200 p-2 rounded-full group-hover:border-primary">
                        <Heart size={20} />
                        {wishlist.length > 0 && (
                            <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                            {wishlist.length}
                            </span>
                        )}
                        </div>
                        <div className="hidden lg:flex flex-col text-left text-xs">
                        <span className="text-gray-400">Wishlist</span>
                        <span className="font-semibold text-gray-800">My Items</span>
                        </div>
                    </button>

                    {openWishlist && <WishlistDropdown />}
                    </div>

                    {/* ✅ TOAST MESSAGE */}
                    {toast && (
                    <div className="fixed top-6 right-6 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg z-50">
                        {toast}
                    </div>
                    )}

                    <div className="relative">
                    <button
                        onClick={() => setOpenCart(!openCart)}
                        className="flex items-center gap-2 text-gray-600 hover:text-primary transition group"
                    >
                        <div className="relative border border-gray-200 p-2 rounded-full">
                        <ShoppingCart size={20} />
                        {cart.length > 0 && (
                            <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                            {cart.length}
                            </span>
                        )}
                        </div>
                    </button>

                    {openCart && <CartDropdown />}
                    </div>

                    {cartToast && (
                    <div className="fixed top-6 right-6 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg z-50">
                        {cartToast}
                    </div>
                    )}
                </div>
            </div>

            <Navbar />

            {/* Benefits Bar */}
            <div className="py-4 px-4 md:px-8 flex flex-wrap justify-between gap-4 border-b border-gray-100 bg-white">
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="text-primary"><Repeat size={24} /></div>
                    <div>
                        <h4 className="font-bold text-sm text-gray-800">Free Returns Without Cost</h4>
                        <p className="text-xs text-gray-500">Easy Return In 30 Days</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="text-primary"><MapPin size={24} /></div>
                    <div>
                        <h4 className="font-bold text-sm text-gray-800">Track Your Order Online</h4>
                        <p className="text-xs text-gray-500">Always Secure Checkout</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="text-primary"><User size={24} /></div>
                    <div>
                        <h4 className="font-bold text-sm text-gray-800">100% Secure Payments</h4>
                        <p className="text-xs text-gray-500">Enjoy Reliable Purchase</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                    <div className="text-primary"><ShoppingCart size={24} /></div>
                    <div>
                        <h4 className="font-bold text-sm text-gray-800">Free Delivery From $50</h4>
                        <p className="text-xs text-gray-500">Deliver To Home & Office</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
