import React from 'react';
import { ArrowUpRight } from 'lucide-react';

const products = [
    { img: '/images/categories/fresh-vegetables.jpg', title: 'Quaker Oats Healthy Meal...', items: '500 Items', code: '2415', logo: 'FOOD', rate: '5.29%', price: '$79.00', positive: true },
    { img: '/images/categories/Organic Oranges.png', title: 'Quaker Oats Healthy Meal...', items: '500 Items', code: '2415', logo: 'Fresh', rate: '5.29%', price: '$79.00', positive: true },
    { img: '/images/categories/Organic Lemonade.jpg', title: 'Quaker Oats Healthy Meal...', items: '500 Items', code: '2415', logo: 'FOOD', rate: '5.29%', price: '$79.00', positive: true },
    { img: '/images/categories/Organic Almonds.png', title: 'Quaker Oats Healthy Meal...', items: '500 Items', code: '2415', logo: 'Organic', rate: '5.29%', price: '$79.00', positive: true },
    { img: '/images/categories/Organic Strawberries.webp', title: 'Quaker Oats Healthy Meal...', items: '500 Items', code: '2415', logo: 'Grocery', rate: '5.29%', price: '$79.00', positive: true },
];

const TopProductsTable = () => {
    return (
        <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm overflow-hidden flex-1">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-lg font-bold text-gray-800">Top Products</h3>
                    <p className="text-xs text-gray-500">Top Products List</p>
                </div>
                <button className="w-8 h-8 rounded border border-gray-200 hover:bg-gray-50 flex items-center justify-center"></button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                    <tbody className="divide-y divide-gray-50 border-t border-gray-50">
                        {products.map((p, idx) => (
                            <tr key={idx} className="hover:bg-gray-50/50 transition">
                                <td className="py-4 pr-4">
                                    <div className="flex items-center gap-3">
                                        <img src={p.img} alt={p.title} className="w-10 h-10 rounded-md object-cover border border-gray-100" />
                                        <div>
                                            <h4 className="font-bold text-gray-800 text-xs w-40 truncate">{p.title}</h4>
                                            <span className="text-[10px] text-gray-400">{p.items}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-4 px-4 hidden md:table-cell">
                                    <div className="flex flex-col">
                                        <span className="text-xs font-semibold text-gray-800">Coupon Code</span>
                                        <span className="text-[10px] text-gray-400">{p.code}</span>
                                    </div>
                                </td>
                                <td className="py-4 px-4 hidden sm:table-cell">
                                    <div className="flex items-center gap-1 font-bold text-xs text-orange-500 italic">
                                        {p.logo}
                                    </div>
                                </td>
                                <td className="py-4 pl-4 text-right">
                                    <div className="flex flex-col items-end">
                                        <span className={`text-xs font-bold flex items-center gap-1 ${p.positive ? 'text-green-500' : 'text-red-500'}`}>
                                            {p.rate} <ArrowUpRight size={12} strokeWidth={3} />
                                        </span>
                                        <span className="text-[10px] text-gray-400 font-semibold">{p.price}</span>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TopProductsTable;
