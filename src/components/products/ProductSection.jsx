import React, { useState } from "react";
import ProductCard from "./ProductCard";
import { products as initialProducts } from "../../data/products";

const ProductSection = ({ title, showFilters = false }) => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = [
    "All",
    "Frozen Foods",
    "Diet Foods",
    "Healthy Foods",
    "Vitamin Items",
  ];

  // (Optional) filter logic placeholder
  const filteredProducts =
    activeFilter === "All"
      ? initialProducts
      : initialProducts.filter(
          (p) => p.category === activeFilter
        );

  return (
    <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 border-b border-gray-100 pb-4">
        <h2 className="text-2xl font-bold text-gray-800 tracking-tight">
          {title}
        </h2>

        {/* FILTERS (CONDITIONAL) */}
        {showFilters && (
          <div className="flex gap-4 md:gap-6 text-sm font-semibold text-gray-500">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`transition ${
                  activeFilter === filter
                    ? "text-white bg-green-600 px-4 py-1.5 rounded-full"
                    : "hover:text-green-600"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {filteredProducts.map((product, index) => (
          <ProductCard key={index} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductSection;