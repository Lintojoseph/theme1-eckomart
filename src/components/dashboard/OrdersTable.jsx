import React from 'react';

const orders = [
    { img: '/images/categories/fresh-vegetables.jpg', title: 'Quaker Oats Healthy Meal...', items: '500 Items', price: '$88.00', date: '5 June 2024' },
    { img: '/images/categories/Organic Oranges.png', title: 'Quaker Oats Healthy Meal...', items: '500 Items', price: '$88.00', date: '5 June 2024' },
    { img: '/images/categories/Organic Lemonade.jpg', title: 'Quaker Oats Healthy Meal...', items: '500 Items', price: '$88.00', date: '5 Aug 2024' },
    { img: '/images/categories/Organic Almonds.png', title: 'Quaker Oats Healthy Meal...', items: '500 Items', price: '$49.00', date: '5 June 2023' },
    { img: '/images/categories/Organic Strawberries.webp', title: 'Quaker Oats Healthy Meal...', items: '500 Items', price: '$88.00', date: '5 June 2023' },
    { img: '/images/categories/soft-drinks.jpg', title: 'Quaker Oats Healthy Meal...', items: '500 Items', price: '$88.00', date: '5 June 2024' },
];

const OrdersTable = () => {
    return (
        <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm overflow-hidden flex-1">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <h3 className="text-lg font-bold text-gray-800">Orders</h3>
                </div>
                <button className="w-8 h-8 rounded border border-gray-200 hover:bg-gray-50 flex items-center justify-center"></button>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left text-sm whitespace-nowrap">
                    <tbody className="divide-y divide-gray-50">
                        {orders.map((o, idx) => (
                            <tr key={idx} className="hover:bg-gray-50/50 transition border-t border-transparent">
                                <td className="py-4 pr-4">
                                    <div className="flex items-center gap-3">
                                        <img src={o.img} alt={o.title} className="w-10 h-10 rounded-md object-cover border border-gray-100" />
                                        <div>
                                            <h4 className="font-bold text-gray-800 text-xs w-48 truncate">{o.title}</h4>
                                            <span className="text-[10px] text-gray-400">{o.items}</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="py-4 px-4 text-center hidden sm:table-cell w-1/4">
                                    <span className="text-xs font-bold text-gray-800">{o.price}</span>
                                </td>
                                <td className="py-4 pl-4 text-right w-1/4">
                                    <span className="text-[10px] text-gray-500 font-semibold">{o.date}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default OrdersTable;
