import React, { useState } from 'react';
import {
    LayoutGrid,
    ShoppingCart,
    Package,
    Store,
    CreditCard,
    MessageSquare,
    Tag,
    DollarSign,
    User,
    ChevronDown,
    ChevronRight,
    X
} from 'lucide-react';
import { Link } from 'react-router-dom';

const SidebarItem = ({ icon: Icon, label, submenu, isActive, onToggle, isExpanded }) => {
    return (
        <div className="mb-1">
            <button
                onClick={onToggle}
                className={`w-full flex items-center justify-between px-4 py-2.5 rounded-md transition-colors ${isActive ? 'bg-green-600 text-white' : 'text-gray-600 hover:bg-gray-100'}`}
            >
                <div className="flex items-center gap-3">
                    <Icon size={18} className={isActive ? 'text-white' : 'text-gray-500'} />
                    <span className="font-medium text-sm">{label}</span>
                </div>
                {submenu && (
                    <ChevronDown size={14} className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                )}
            </button>

            {submenu && isExpanded && (
                <div className="mt-1 flex flex-col pl-[42px] pr-4 space-y-1">
                    {submenu.map((item, idx) => (
                        <Link
                            key={idx}
                            to={item.path || '#'}
                            className={`text-xs block py-2 px-2 rounded-md ${item.status === 'active' ? 'bg-green-600 text-white' : 'text-gray-500 hover:text-green-600'}`}
                        >
                            <div className="flex items-center gap-2">
                                <span className={`w-1.5 h-1.5 rounded-full ${item.status === 'active' ? 'bg-white' : 'bg-gray-400'}`}></span>
                                {item.label}
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

const Sidebar = ({ onClose }) => {
    const [expandedItem, setExpandedItem] = useState('Dashboard');

    const navItems = [
        {
            label: 'Dashboard',
            icon: LayoutGrid,
            isActive: true,
            submenu: [
                { label: 'Main Demo', status: 'active' },
                { label: 'Coming Soon', status: '' }
            ]
        },
        { label: 'Order', icon: ShoppingCart, submenu: [] },
        { label: 'Product', icon: Package, submenu: [] },
        { label: 'Vendor', icon: Store, submenu: [] },
        { label: 'Transactions', icon: DollarSign },
        { label: 'Reviews', icon: MessageSquare },
        { label: 'Brand', icon: Tag },
        { label: 'Payment', icon: CreditCard },
        { label: 'User Profile', icon: User, submenu: [] },
    ];

    return (
        <aside className="h-full flex flex-col bg-white overflow-y-auto">
            {/* Brand area */}
            <div className="h-16 flex items-center justify-between px-6 border-b border-gray-100">
                <Link to="/" className="flex items-center gap-2 text-green-700">
                    <div className="bg-green-100 p-1.5 rounded-md">
                        <LayoutGrid size={24} className="text-green-700" />
                    </div>
                    <span className="text-xl font-extrabold tracking-tight text-gray-800">EKOMART</span>
                </Link>
                <button onClick={onClose} className="lg:hidden text-gray-400 hover:text-gray-700">
                    <X size={20} />
                </button>
            </div>

            {/* Nav links */}
            <div className="flex-1 py-6 px-3">
                {navItems.map((item, idx) => (
                    <SidebarItem
                        key={idx}
                        icon={item.icon}
                        label={item.label}
                        submenu={item.submenu}
                        isActive={item.isActive && expandedItem === item.label}
                        isExpanded={expandedItem === item.label}
                        onToggle={() => setExpandedItem(expandedItem === item.label ? null : item.label)}
                    />
                ))}
            </div>
        </aside>
    );
};

export default Sidebar;
