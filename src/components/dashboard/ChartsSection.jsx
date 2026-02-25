import React from 'react';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    BarChart, Bar
} from 'recharts';

const saleStatsData = [
    { name: 'Feb', sales: 4000, visitors: 2400, products: 2400 },
    { name: 'Mar', sales: 3000, visitors: 1398, products: 2210 },
    { name: 'Apr', sales: 2000, visitors: 9800, products: 2290 },
];

const earningsData = [
    { name: 'Jan', value: 400 },
    { name: 'Feb', value: 700 },
    { name: 'Mar', value: 300 },
    { name: 'Apr', value: 900 },
    { name: 'May', value: 500 },
    { name: 'Jun', value: 800 },
    { name: 'Jul', value: 400 },
    { name: 'Aug', value: 600 },
];

const ChartsSection = () => {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Sale Statistics */}
            <div className="lg:col-span-2 bg-white border border-gray-100 rounded-xl p-6 shadow-sm flex flex-col">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                    <div>
                        <h3 className="text-lg font-bold text-gray-800">Sale Statistics</h3>
                        <p className="text-xs text-gray-500">Top traffic channels metrics.</p>
                    </div>

                    <div className="flex gap-2 text-xs font-semibold border border-gray-200 rounded-md p-1">
                        <button className="px-3 py-1 bg-green-600 text-white rounded">Week</button>
                        <button className="px-3 py-1 text-gray-500 hover:text-gray-800">Month</button>
                        <button className="px-3 py-1 text-gray-500 hover:text-gray-800">Year</button>
                    </div>
                </div>

                <div className="flex gap-4 mb-4 text-xs font-medium text-gray-500">
                    <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-green-500"></span> Sales</div>
                    <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-gray-600"></span> Visitors</div>
                    <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-orange-400"></span> Products</div>
                </div>

                <div className="h-64 w-full flex-1">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={saleStatsData} margin={{ top: 5, right: 0, left: 0, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#6B7280' }} dy={10} />
                            {/* Not showing YAxis based on screenshot, it seems hidden or very faded */}
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', fontSize: '12px' }}
                            />
                            <Line type="monotone" dataKey="sales" stroke="#22c55e" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="visitors" stroke="#4b5563" strokeWidth={2} dot={false} />
                            <Line type="monotone" dataKey="products" stroke="#ca8a04" strokeWidth={2} dot={false} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Earnings */}
            <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm flex flex-col">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h3 className="text-lg font-bold text-gray-800">Earnings</h3>
                        <p className="text-xs text-gray-500">Top traffic channels metrics.</p>
                    </div>
                    <button className="w-8 h-8 rounded border border-gray-200 hover:bg-gray-50 flex items-center justify-center">
                        {/* simple icon spacing */}
                    </button>
                </div>

                <div className="h-64 w-full flex-1 mt-auto">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={earningsData} margin={{ top: 5, right: 0, left: 0, bottom: 5 }}>
                            <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '8px', border: '1px solid #E5E7EB', fontSize: '12px' }} />
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#6B7280' }} dy={10} />
                            <Bar dataKey="value" fill="#65a30d" radius={[2, 2, 0, 0]} barSize={8} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default ChartsSection;
