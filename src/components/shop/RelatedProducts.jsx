import React from 'react';
import ProductCard from '../products/ProductCard';
import { products } from '../../data/products';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const RelatedProducts = () => {
    return (
        <div className="mt-20 py-12 bg-gray-50 -mx-4 md:-mx-8 px-4 md:px-8">
            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-gray-900">Related Product</h2>
                    <div className="flex gap-2">
                        <button className="w-8 h-8 rounded border border-gray-300 flex items-center justify-center text-gray-400 hover:text-green-600 transition hover:border-green-600 bg-white">
                            <ChevronLeft size={18} />
                        </button>
                        <button className="w-8 h-8 rounded border border-gray-300 flex items-center justify-center text-gray-400 hover:text-green-600 transition hover:border-green-600 bg-white">
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </div>

                {/* Products Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                    {products.slice(0, 5).map((p, idx) => (
                        <ProductCard key={idx} product={p} />
                    ))}
                </div>

            </div>
        </div>
    );
};

export default RelatedProducts;
