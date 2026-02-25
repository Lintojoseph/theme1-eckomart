import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const countries = [
    { flag: '🇺🇸', name: 'USA', sales: '8,546', date: '04 Jul 2024' },
    { flag: '🇫🇷', name: 'France', sales: '8,546', date: '04 Jul 2024' },
    { flag: '🇮🇳', name: 'India', sales: '8,546', date: '04 Jul 2024' },
    { flag: '🇮🇹', name: 'Italy', sales: '8,546', date: '04 Jul 2024' },
    { flag: '🇯🇵', name: 'Japan', sales: '8,546', date: '04 Jul 2024' },
    { flag: '🇰🇷', name: 'Korea', sales: '8,546', date: '04 Jul 2024' },
    { flag: '🇮🇩', name: 'Indon...', sales: '8,546', date: '04 Jul 2024' },
    { flag: '🇻🇳', name: 'Vetan...', sales: '8,546', date: '04 Jul 2024' },
];

const CountriesSales = () => {
    return (
        <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm overflow-hidden flex-1 lg:max-w-xs xl:max-w-sm shrink-0">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-lg font-bold text-gray-800">Top Countries Sales</h3>
                    <p className="text-xs text-gray-500">Top Products List</p>
                </div>
                <button className="w-8 h-8 rounded border border-gray-200 hover:bg-gray-50 flex items-center justify-center"></button>
            </div>

            <div className="space-y-4">
                {countries.map((c, idx) => (
                    <div key={idx} className="flex items-center justify-between group cursor-pointer hover:bg-gray-50/50 p-1 -mx-1 rounded transition">
                        <div className="flex items-center gap-3 w-1/3">
                            <span className="text-xl shadow-sm rounded-full bg-gray-50 w-6 h-6 flex items-center justify-center overflow-hidden">{c.flag}</span>
                            <span className="text-xs font-bold text-gray-700">{c.name}</span>
                        </div>

                        <div className="w-10 flex items-center justify-center opacity-60">
                            <ArrowUpRight size={14} className="text-green-500" />
                        </div>

                        <div className="flex items-center justify-between flex-1">
                            <span className="text-xs font-bold text-gray-800">{c.sales}</span>
                            <span className="text-[10px] text-gray-400 font-medium">{c.date}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CountriesSales;
