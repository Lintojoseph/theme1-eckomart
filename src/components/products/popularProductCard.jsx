import {
  ShoppingCart,
  Heart,
  RefreshCcw,
  Eye,
} from "lucide-react";
import { useState } from "react";
import QuickViewModal from "./QuickViewModal";
import { useWishlist } from "../../context/WishlistContext";
import { useCart } from "../../context/CartContext";

const PopularProductCard = ({ product }) => {
  const [hoverAction, setHoverAction] = useState("quick");
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);

  const { addToWishlist } = useWishlist();
  const { addToCart } = useCart(); // ✅ CART CONTEXT

  if (!product) return null;

  return (
    <>
      <div className="bg-white rounded-2xl p-4 border hover:shadow-lg transition flex flex-col h-full group">
        {/* IMAGE */}
        <div className="relative h-48 flex items-center justify-center mb-4 overflow-hidden rounded-xl">
          <span className="absolute top-2 left-2 bg-yellow-400 text-xs font-bold px-2 py-1 z-10">
            25% Off
          </span>

          <img
            src={product.image}
            alt={product.title}
            className="max-h-40 object-contain transition-transform duration-300 group-hover:scale-105"
          />

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center gap-3">
            
            {/* DYNAMIC LABEL */}
            <button
              onClick={() =>
                hoverAction === "quick" && setIsQuickViewOpen(true)
              }
              className="bg-green-600 text-white px-6 py-2 rounded-md text-sm font-semibold transition"
            >
              {hoverAction === "wishlist" && "Add to Wishlist"}
              {hoverAction === "compare" && "Add to Compare"}
              {hoverAction === "view" && "View Product"}
              {hoverAction === "quick" && "Quick View"}
            </button>

            {/* ICON ACTIONS */}
            <div className="flex gap-3">
              <IconButton
                icon={<Heart size={18} />}
                onClick={() => addToWishlist(product)}
                onEnter={() => setHoverAction("wishlist")}
                onLeave={() => setHoverAction("quick")}
              />
              <IconButton
                icon={<RefreshCcw size={18} />}
                onEnter={() => setHoverAction("compare")}
                onLeave={() => setHoverAction("quick")}
              />
              <IconButton
                icon={<Eye size={18} />}
                onEnter={() => setHoverAction("view")}
                onLeave={() => setHoverAction("quick")}
                onClick={() => setIsQuickViewOpen(true)}
              />
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2 min-h-[3rem]">
          {product.title}
        </h3>

        <p className="text-sm text-gray-500 mb-2">{product.weight}</p>

        <div className="flex items-center gap-2 mb-4">
          <span className="text-red-600 font-bold text-lg">
            ${product.price}.00
          </span>
          <span className="line-through text-gray-400 text-sm">
            ${product.oldPrice}.00
          </span>
        </div>

        {/* ADD TO CART */}
        <div className="mt-auto flex items-center justify-between">
          <input
            type="number"
            min="1"
            defaultValue="1"
            className="w-16 border rounded px-2 py-1"
          />
          <button
            onClick={() => addToCart(product)} // ✅ ADD TO CART
            className="flex items-center gap-2 border border-green-600 text-green-600 px-4 py-2 rounded-lg hover:bg-green-600 hover:text-white transition"
          >
            Add <ShoppingCart size={16} />
          </button>
        </div>
      </div>

      {/* QUICK VIEW MODAL */}
      {isQuickViewOpen && (
        <QuickViewModal
          product={product}
          onClose={() => setIsQuickViewOpen(false)}
        />
      )}
    </>
  );
};

/* ICON BUTTON */
const IconButton = ({ icon, onEnter, onLeave, onClick }) => (
  <button
    onMouseEnter={onEnter}
    onMouseLeave={onLeave}
    onClick={onClick}
    className="w-10 h-10 rounded-full border border-white/60 text-white flex items-center justify-center hover:bg-green-600 hover:border-green-600 transition"
  >
    {icon}
  </button>
);

export default PopularProductCard;