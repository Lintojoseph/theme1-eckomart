import React from 'react';
import { ArrowUpRight, ArrowDownRight, MoreHorizontal } from 'lucide-react';

const MetricCard = ({ title, value, status, rate, isPositive, index }) => {
    return (
        <div className="bg-white border text-left border-gray-100 rounded-xl p-5 shadow-sm">
            <div className="flex justify-between items-start mb-2">
                <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
            </div>

            <div className="flex items-center gap-3">
                <div className="text-2xl font-extrabold text-gray-800">{value}</div>
                <div className={`flex items-center text-xs font-semibold px-2 py-0.5 rounded-full ${isPositive ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'}`}>
                    {isPositive ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                    {rate}
                </div>
            </div>

            {/* Decorative sparkline mock */}
            <div className="mt-4 flex h-6 w-full items-end gap-1 overflow-hidden opacity-50">
                <svg viewBox="0 0 100 30" width="100%" height="30" preserveAspectRatio="none">
                    <path
                        d={isPositive ? "M0,30 C30,10 60,30 100,5" : "M0,5 C30,30 60,10 100,30"}
                        fill="none"
                        stroke={isPositive ? "#16a34a" : "#dc2626"}
                        strokeWidth="2"
                        vectorEffect="non-scaling-stroke"
                    />
                </svg>
            </div>
        </div>
    );
};

const OverviewCards = () => {
    const data = [
        { title: 'Revenue', value: '$1280', rate: '50.8%', isPositive: true },
        { title: 'Revenue', value: '158', rate: '50.8%', isPositive: false },
        { title: 'Revenue', value: '358', rate: '50.8%', isPositive: false },
        { title: 'Revenue', value: '$89k', rate: '50.8%', isPositive: true },
    ];

    return (
        <div className="mb-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold text-gray-900">Overview</h1>
                <button className="flex items-center border border-gray-200 px-3 py-1.5 rounded-md text-sm text-gray-600 hover:bg-gray-50 transition">
                    <MoreHorizontal size={16} className="text-gray-400" />
                </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                {data.map((item, idx) => (
                    <MetricCard key={idx} {...item} index={idx} />
                ))}
            </div>
        </div>
    );
};

export default OverviewCards;
