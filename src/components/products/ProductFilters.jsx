const filters = [
  "Frozen Foods",
  "Diet Foods",
  "Healthy Foods",
  "Vitamin Items",
];

const ProductFilters = ({ active, onChange }) => {
  return (
    <div className="flex gap-6 text-sm font-semibold">
      {filters.map((filter) => (
        <button
          key={filter}
          onClick={() => onChange(filter)}
          className={`pb-1 border-b-2 transition ${
            active === filter
              ? "border-green-600 text-green-600"
              : "border-transparent text-gray-600 hover:text-green-600"
          }`}
        >
          {filter}
        </button>
      ))}
    </div>
  );
};

export default ProductFilters;