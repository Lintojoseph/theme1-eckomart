import React from "react";
import { Plus } from "lucide-react";

const SaleSection = () => {
  const promos = [
    {
      subtitle: "Weekend Discount",
      title: "Drink Fresh Corn Juice",
      highlight: "Good Taste",
      image: "/images/products/salesection/Drink fresh corn juice.jpg",
      bgClass: "bg-gray-100",
    },
    {
      subtitle: "Weekend Discount",
      title: "Organic Lemon Flavored",
      highlight: "Banana Chips",
      image: "/images/products/salesection/Organic Oranges.png",
      bgClass: "bg-white-50",
    },
    {
      subtitle: "Weekend Discount",
      title: "Nozes Pecanera Brasil",
      highlight: "Chocolate Snacks",
      image: "/images/products/salesection/Nozes pencanera brasil.jpg",
      bgClass: "bg-gray-200",
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {promos.map((promo, index) => (
          <div
            key={index}
            className={`${promo.bgClass} relative rounded-2xl p-6 overflow-hidden flex flex-col justify-between`}
          >
            {/* TEXT CONTENT */}
            <div className="z-10 max-w-[65%]">
              <span className="inline-block bg-green-100 text-green-700 text-sm font-semibold px-4 py-1 rounded-md mb-4">
                {promo.subtitle}
              </span>

              <h3 className="text-2xl font-bold text-gray-900 leading-snug">
                {promo.title}
              </h3>
              <p className="text-green-600 text-xl font-medium mt-1">
                {promo.highlight}
              </p>

              <button className="flex items-center gap-3 mt-6 text-sm font-semibold text-gray-900 group">
                <span className="w-10 h-10 flex items-center justify-center rounded-full bg-green-600 text-white group-hover:scale-110 transition">
                  <Plus size={18} />
                </span>
                Shop Now
              </button>
            </div>

            {/* PRODUCT IMAGE */}
            <img
              src={promo.image}
              alt={promo.title}
              className="absolute bottom-0 right-0 max-h-[180px] object-contain"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default SaleSection;