import React from 'react';
import MainLayout from '../layouts/MainLayout';
import { ChevronRight } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import BlogArticle from '../components/blog/BlogArticle';
import BlogSidebar from '../components/blog/BlogSidebar';
import BlogComments from '../components/blog/BlogComments';

const BlogDetails = () => {
    const { id } = useParams();

    return (
        <MainLayout>
            {/* Breadcrumb banner */}
            <div className="bg-gray-50 border-b border-gray-100 w-full mb-8">
                <div className="max-w-7xl mx-auto px-4 py-8">
                    <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                        <Link to="/" className="hover:text-green-600 transition">Home</Link>
                        <ChevronRight size={14} className="opacity-50" />
                        <span className="text-gray-900">Blog Details</span>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                    {/* Main Article (Left) */}
                    <div className="lg:col-span-8 space-y-8">
                        <BlogArticle id={id} />
                        <BlogComments />
                    </div>

                    {/* Sidebar (Right) */}
                    <div className="lg:col-span-4 space-y-8">
                        <BlogSidebar />
                    </div>

                </div>
            </div>
        </MainLayout>
    );
};

export default BlogDetails;
