import React from 'react';
import { Search, Calendar } from 'lucide-react';

const BlogSidebar = () => {
    const categories = [
        "Honey & Liquid",
        "Bread and Juice",
        "Trending & Bakery",
        "Hand Made Juice",
        "Fresh Seafood",
        "Wine and Drinks",
        "Meat & Drinks"
    ];

    const recentPosts = [
        { title: 'Sample blog title 1', date: 'Sep 25, 2024', img: '/images/products/product/Firebase business makes your profit.jpg' },
        { title: 'Sample blog title 2', date: 'Sep 25, 2024', img: '/images/products/product/healthyfood-1.jpg' },
        { title: 'Sample blog title 3', date: 'Sep 25, 2024', img: '/images/products/product/vitamin-1.jpg' },
    ];

    const tags = ['Shampoo', 'Barber', 'Birthday', 'Gifts', 'Detail', 'Dress', 'Ladies', 'Classy'];

    return (
        <div className="flex flex-col gap-8">

            {/* Search Bar */}
            <div className="flex bg-white rounded-md border border-gray-200 overflow-hidden shadow-sm">
                <input
                    type="text"
                    placeholder="Search Here"
                    className="flex-1 outline-none px-4 py-3 text-sm text-gray-600 bg-gray-50"
                />
                <button className="bg-green-600 text-white px-4 hover:bg-green-700 transition">
                    <Search size={16} />
                </button>
            </div>

            {/* Categories */}
            <div className="bg-white rounded border border-gray-100 shadow-sm overflow-hidden">
                <h3 className="text-sm font-bold text-gray-900 px-6 py-4 border-b border-gray-100 bg-gray-50/50">Categories</h3>
                <div className="p-6">
                    <ul className="space-y-3 relative">
                        <div className="absolute left-[3px] top-4 bottom-4 w-px bg-gray-200 z-0"></div>
                        {categories.map((cat, idx) => (
                            <li key={idx} className="bg-gray-50/70 border border-gray-100 hover:border-green-300 hover:bg-green-50 rounded-md transition cursor-pointer px-4 py-2.5 text-xs text-gray-600 font-semibold relative z-10 flex items-center">
                                {cat}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Latest Post */}
            <div className="bg-white rounded border border-gray-100 shadow-sm overflow-hidden">
                <h3 className="text-sm font-bold text-gray-900 px-6 py-4 border-b border-gray-100 bg-gray-50/50">Latest Post</h3>
                <div className="p-6 space-y-5">
                    {recentPosts.map((post, idx) => (
                        <div key={idx} className="flex items-center gap-4 group cursor-pointer">
                            <img src={post.img} alt={post.title} className="w-14 h-14 rounded-md object-cover shadow-sm group-hover:scale-105 transition-transform" onError={(e) => { e.target.src = '/images/categories/fresh-vegetables.jpg'; }} />
                            <div>
                                <span className="flex items-center gap-1.5 text-[10px] text-gray-400 font-medium mb-1.5"><Calendar size={12} /> {post.date}</span>
                                <h5 className="text-xs font-bold text-gray-800 leading-snug group-hover:text-green-600 transition w-32 truncate">{post.title}</h5>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Tags */}
            <div className="bg-white rounded border border-gray-100 shadow-sm overflow-hidden">
                <h3 className="text-sm font-bold text-gray-900 px-6 py-4 border-b border-gray-100 bg-gray-50/50">Tags</h3>
                <div className="p-6 flex flex-wrap gap-2">
                    {tags.map((tag, idx) => (
                        <span key={idx} className="border border-gray-100 text-gray-600 font-semibold hover:border-green-600 hover:text-green-600 bg-white transition cursor-pointer px-4 py-2 rounded text-[10px] shadow-sm">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default BlogSidebar;
