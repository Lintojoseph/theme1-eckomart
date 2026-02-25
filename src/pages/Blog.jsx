import React from 'react';
import MainLayout from '../layouts/MainLayout';
import BlogGrid from '../components/blog/BlogGrid';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog = () => {
    return (
        <MainLayout>
            {/* Breadcrumb banner */}
            <div className="bg-gray-50 border-b border-gray-100 w-full mb-8">
                <div className="max-w-7xl mx-auto px-4 py-8">
                    <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                        <Link to="/" className="hover:text-green-600 transition">Home</Link>
                        <ChevronRight size={14} className="opacity-50" />
                        <span className="text-gray-900">Blog Grid</span>
                    </div>
                </div>
            </div>

            {/* Blog Main Section */}
            <BlogGrid />

        </MainLayout>
    );
};

export default Blog;
