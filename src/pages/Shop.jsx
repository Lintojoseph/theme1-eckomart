import React from 'react';
import MainLayout from '../layouts/MainLayout';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import ProductGallery from '../components/shop/ProductGallery';
import ProductInfo from '../components/shop/ProductInfo';
import ProductSidebar from '../components/shop/ProductSidebar';
import ProductTabs from '../components/shop/ProductTabs';
import RelatedProducts from '../components/shop/RelatedProducts';

const Shop = () => {
    return (
        <MainLayout>

            {/* Breadcrumb banner */}
            <div className="bg-gray-50 border-b border-gray-100 w-full">
                <div className="max-w-7xl mx-auto px-4 py-8">
                    <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
                        <Link to="/" className="hover:text-green-600 transition">Home</Link>
                        <ChevronRight size={14} className="opacity-50" />
                        <span className="text-gray-900">Vendor Details</span>
                    </div>
                </div>
            </div>

            {/* Main product area */}
            <div className="max-w-7xl mx-auto px-4 py-12">

                {/* Top Split */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">

                    {/* Left: Gallery (4 cols) */}
                    <div className="lg:col-span-4">
                        <ProductGallery />
                    </div>

                    {/* Mid: Info (5 cols) */}
                    <div className="lg:col-span-5">
                        <ProductInfo />
                    </div>

                    {/* Right: Sidebar Offers (3 cols) */}
                    <div className="lg:col-span-3">
                        <ProductSidebar />
                    </div>

                </div>

                {/* Tabs */}
                <ProductTabs />

            </div>

            {/* Related Products slider */}
            <RelatedProducts />

        </MainLayout>
    );
};

export default Shop;
