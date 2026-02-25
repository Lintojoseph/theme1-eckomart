import { useState } from "react";
import { Popularproducts } from "../../data/popularProducts"; 
import PopularProductCard from "./popularProductCard";
import ProductFilters from "./ProductFilters";

const PopularProducts = () => {
  const [activeFilter, setActiveFilter] = useState("Frozen Foods");

  const filteredProducts = Popularproducts.filter(
    (product) => product.category === activeFilter
  );

  return (
    <section className="max-w-7xl mx-auto px-4 py-12">
      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <h2 className="text-3xl font-bold text-gray-900">
          Popular Products
        </h2>

        <ProductFilters
          active={activeFilter}
          onChange={setActiveFilter}
        />
      </div>

      {/* PRODUCTS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <PopularProductCard
            key={product.id}
            product={product}  
          />
        ))}
      </div>
    </section>
  );
};

export default PopularProducts;