import React from 'react';
import { Calendar, Folder, Plus, ChevronRight, ChevronsRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { blogs } from '../../data/blogs';

const BlogGrid = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 py-12">

            {/* Blog Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-16">
                {blogs.map((blog) => (
                    <div key={blog.id} className="bg-white border border-gray-100 rounded-xl overflow-hidden hover:shadow-lg transition-shadow duration-300 flex flex-col h-full group">

                        {/* Image */}
                        <div className="h-48 overflow-hidden w-full relative bg-gray-50">
                            <img
                                src={blog.image}
                                alt={blog.title}
                                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                                onError={(e) => { e.target.src = '/images/categories/fresh-vegetables.jpg'; }}
                            />
                        </div>

                        {/* Content */}
                        <div className="p-5 flex flex-col flex-1">

                            {/* Meta info */}
                            <div className="flex items-center gap-4 text-xs text-gray-500 mb-3 whitespace-nowrap overflow-hidden text-ellipsis">
                                <span className="flex items-center gap-1.5 hover:text-green-600 transition cursor-pointer">
                                    <Calendar size={14} className="text-gray-400" />
                                    {blog.date}
                                </span>
                                <span className="flex items-center gap-1.5 hover:text-green-600 transition cursor-pointer">
                                    <Folder size={14} className="text-gray-400" />
                                    {blog.category}
                                </span>
                            </div>

                            {/* Title */}
                            <h3 className="text-sm font-bold text-gray-800 leading-snug mb-5 flex-1 group-hover:text-green-600 transition">
                                {blog.title}
                            </h3>

                            {/* Read Details Button */}
                            <Link
                                to={`/blog/${blog.id}`}
                                className="bg-green-600 hover:bg-green-700 text-white font-semibold flex items-center gap-2 px-4 py-2 rounded text-xs transition self-start shadow-sm shadow-green-600/20 w-auto"
                            >
                                Read Details <Plus size={14} strokeWidth={3} />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center items-center gap-2">
                <button className="w-10 h-10 flex items-center justify-center rounded border border-transparent bg-green-600 text-white font-bold text-sm shadow-sm transition hover:bg-green-700">
                    01
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded border border-gray-200 text-gray-500 font-bold text-sm hover:border-green-600 hover:text-green-600 transition bg-white">
                    02
                </button>
                <button className="w-10 h-10 flex items-center justify-center rounded border border-gray-200 text-gray-400 hover:border-green-600 hover:text-green-600 transition bg-white">
                    <ChevronsRight size={18} />
                </button>
            </div>

        </div>
    );
};

export default BlogGrid;
