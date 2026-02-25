import React, { useRef } from 'react';
import { ChevronRight, ChevronLeft } from 'lucide-react';
import { categories } from '../../data/categories';
import CategoryCard from './CategoryCard';

const FeaturedCategories = () => {
    const scrollContainerRef = useRef(null);

    const scrollLeft = () => {
  scrollContainerRef.current?.scrollBy({ left: -260, behavior: "smooth" });
};

const scrollRight = () => {
  scrollContainerRef.current?.scrollBy({ left: 260, behavior: "smooth" });
};

    return (
        <div className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Featured Categories</h2>
                <div className="flex gap-2">
                    <button
                        onClick={scrollLeft}
                        className="p-2 rounded-full border border-gray-200 hover:bg-primary hover:text-white transition hover:border-primary"
                    >
                        <ChevronLeft size={20} />
                    </button>
                    <button
                        onClick={scrollRight}
                        className="p-2 rounded-full border border-gray-200 hover:bg-primary hover:text-white transition hover:border-primary"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>

            <div
                ref={scrollContainerRef}
                className="flex overflow-x-auto gap-4 hide-scrollbar snap-x scroll-smooth pb-4"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {categories.map((cat, idx) => (
                    <CategoryCard key={idx} category={cat} />
                ))}
            </div>
        </div>
    );
};

export default FeaturedCategories;
