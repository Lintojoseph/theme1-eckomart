import { X, Star, Heart, ShoppingCart } from "lucide-react";

const QuickViewModal = ({ product, onClose }) => {
  if (!product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* BACKDROP */}
      <div
        className="absolute inset-0 bg-black/60"
        onClick={onClose}
      />

      {/* MODAL */}
      <div className="relative bg-white rounded-2xl max-w-5xl w-full mx-4 p-8 z-10">
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-10 h-10 rounded-full border flex items-center justify-center hover:bg-gray-100"
        >
          <X />
        </button>

        <div className="grid md:grid-cols-2 gap-10">
          {/* LEFT: IMAGES */}
          <div>
            <div className="border rounded-xl p-6 flex items-center justify-center mb-4">
              <img
                src={product.image}
                alt={product.title}
                className="max-h-80 object-contain"
              />
            </div>

            <div className="flex gap-3">
              {[1, 2, 3].map((_, i) => (
                <div
                  key={i}
                  className="w-20 h-20 border rounded-lg flex items-center justify-center"
                >
                  <img
                    src={product.image}
                    alt=""
                    className="max-h-16 object-contain opacity-60"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: DETAILS */}
          <div>
            {/* CATEGORY + RATING */}
            <div className="flex items-center gap-3 mb-3">
              <span className="bg-green-600 text-white text-xs px-3 py-1 rounded">
                Dress
              </span>
              <div className="flex items-center gap-1 text-yellow-400">
                {[1, 2, 3, 4].map((i) => (
                  <Star key={i} size={16} fill="currentColor" />
                ))}
                <Star size={16} className="text-gray-300" />
              </div>
              <span className="text-sm text-green-600">
                10 Reviews
              </span>
            </div>

            {/* TITLE */}
            <h2 className="text-3xl font-bold mb-3">
              {product.title}
              <span className="ml-3 text-sm text-green-600 border border-green-600 px-2 py-1 rounded">
                In Stock
              </span>
            </h2>

            {/* PRICE */}
            <div className="flex items-center gap-4 mb-4">
              <span className="line-through text-gray-400 text-lg">
                ${product.oldPrice}.00
              </span>
              <span className="text-green-600 text-3xl font-bold">
                ${product.price}.00
              </span>
            </div>

            {/* DESCRIPTION */}
            <p className="text-gray-600 mb-6 leading-relaxed">
              Priyoshop has brought to you the Hijab 3 Pieces Combo
              Pack PS23. Priyoshop has brought to you the Hijab 3
              Pieces Combo Pack PS23.
            </p>

            {/* ACTIONS */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border rounded-lg">
                <button className="px-4 py-2">−</button>
                <span className="px-4">1</span>
                <button className="px-4 py-2">+</button>
              </div>

              <button className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700">
                Add To Cart <ShoppingCart size={18} />
              </button>

              <button className="w-12 h-12 border rounded-lg flex items-center justify-center hover:bg-gray-100">
                <Heart />
              </button>
            </div>

            {/* META */}
            <div className="text-sm text-gray-600 space-y-2">
              <p><strong>SKU:</strong> B01DOMX8SJ</p>
              <p><strong>Categories:</strong> T-Shirts, Tops, Mens</p>
              <p><strong>Tags:</strong> fashion, t-shirts, Men</p>
            </div>

            {/* SHARE */}
            <div className="flex items-center gap-4 mt-6 text-lg">
              <span className="text-sm font-semibold">Share:</span>
              <i className="fab fa-facebook"></i>
              <i className="fab fa-twitter"></i>
              <i className="fab fa-behance"></i>
              <i className="fab fa-youtube"></i>
              <i className="fab fa-linkedin"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;