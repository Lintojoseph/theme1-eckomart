import React from "react";

const CategoryCard = ({ category }) => {
  return (
    <div
      className={`
        ${category.color}
        group
        rounded-2xl
        p-6
        flex flex-col
        items-center
        justify-center
        text-center
        cursor-pointer
        hover:shadow-lg
        transition-all
        duration-300
        border
        border-gray-200
        hover:border-green-500
        min-w-[190px]
        h-[200px]
        flex-shrink-0
        snap-center
        bg-white
      `}
    >
      {/* IMAGE */}
      <div className="w-24 h-24 bg-white rounded-full mb-4 shadow flex items-center justify-center transform group-hover:scale-110 transition overflow-hidden">
        {category.image ? (
          <img
            src={category.image}
            alt={category.name}
            className="w-20 h-20 object-contain"
          />
        ) : (
          <div className="w-20 h-20 bg-gray-200 rounded-full animate-pulse" />
        )}
      </div>

      {/* TITLE */}
      <h3 className="text-base font-semibold text-gray-800">
        {category.name}
      </h3>

      {/* COUNT */}
      {category.items && (
        <p className="text-sm text-gray-500 mt-1">
          {category.items}
        </p>
      )}
    </div>
  );
};

export default CategoryCard;