import React from 'react';

const sellers = [
    { img: '/images/categories/fresh-vegetables.jpg', name: 'Robert', purchases: '75 Purchases', category: 'Food, Grocery', amount: '$2,000' },
    { img: '/images/categories/Organic Oranges.png', name: 'Jack Henri', purchases: '75 Purchases', category: 'Juice, Grocery', amount: '$1,000' },
    { img: '/images/categories/Organic Lemonade.jpg', name: 'Krisab Kadri', purchases: '75 Purchases', category: 'Food, Grocery', amount: '$1,999' },
    { img: '/images/categories/Organic Almonds.png', name: 'Kariana Joe', purchases: '75 Purchases', category: 'Food, Grocery', amount: '$1,25' },
    { img: '/images/categories/Organic Strawberries.webp', name: 'Marlee', purchases: '75 Purchases', category: 'Food, Grocery', amount: '$5,853' },
    { img: '/images/categories/soft-drinks.jpg', name: 'John Brush', purchases: '75 Purchases', category: 'Food, Grocery', amount: '$2,600' },
    { img: '/images/categories/musk-melon.webp', name: 'Robert', purchases: '75 Purchases', category: 'Food, Grocery', amount: '$1,899' },
];

const BestSellers = () => {
    return (
        <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm overflow-hidden flex-1 lg:max-w-sm xl:max-w-md shrink-0">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-lg font-bold text-gray-800">Best Shop Sellers</h3>
                </div>
                <button className="w-8 h-8 rounded border border-gray-200 hover:bg-gray-50 flex items-center justify-center"></button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                    <tbody className="divide-y divide-gray-50">
                        {sellers.map((s, idx) => (
                            <tr key={idx} className="hover:bg-gray-50/50 transition">
                                <td className="py-3 pr-2">
                                    <div className="flex items-center gap-3">
                                        <img src={s.img} alt={s.name} className="w-8 h-8 rounded-full object-cover border border-gray-100" />
                                        <div>
                                            <h4 className="font-bold text-gray-800 text-[11px] truncate w-24">{s.name}</h4>
                                            <span className="text-[9px] text-gray-400">{s.purchases}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-3 px-2 text-center text-[10px] text-gray-600 font-semibold hidden md:table-cell">
                                    {s.category}
                                </td>
                                <td className="py-3 px-2 text-center text-xs font-bold text-gray-800">
                                    {s.amount}
                                </td>
                                <td className="py-3 pl-2 text-right opacity-60 w-12 hidden sm:table-cell">
                                    {/* Faked green sparkline chart icon */}
                                    <svg width="40" height="15" viewBox="0 0 100 30" preserveAspectRatio="none">
                                        <path d="M0,25 C20,10 40,25 60,5 S80,25 100,5" fill="none" stroke="#22c55e" strokeWidth="4" />
                                    </svg>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default BestSellers;
