import React, { useState } from 'react';
import Sidebar from '../components/dashboard/Sidebar';
import Topnav from '../components/dashboard/Topnav';

const DashboardLayout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
            {/* Sidebar background overlay on mobile */}
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-20 bg-black/50 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            {/* Sidebar */}
            <div className={`fixed inset-y-0 left-0 z-30 w-64 bg-white border-r border-gray-200 transform transition-transform duration-300 lg:translate-x-0 lg:static lg:block ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <Sidebar className="h-full" onClose={() => setSidebarOpen(false)} />
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col overflow-hidden">
                <Topnav onMenuClick={() => setSidebarOpen(true)} />
                <main className="flex-1 overflow-y-auto bg-white p-4 lg:p-8">
                    {children}
                    {/* Footer */}
                    <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
                        <p>Copyright © 2025 All Right Reserved.</p>
                        <div className="flex space-x-6">
                            <a href="#" className="hover:text-green-600">Terms</a>
                            <a href="#" className="hover:text-green-600">Privacy</a>
                            <a href="#" className="hover:text-green-600">Help</a>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
