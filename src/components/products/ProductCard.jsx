import React, { useState } from "react";
import {
  Star,
  ShoppingCart,
  Heart,
  RefreshCcw,
  Eye,
} from "lucide-react";
import { useWishlist } from "../../context/WishlistContext";
import QuickViewModal from "./QuickViewModal";
import { useCart } from "../../context/CartContext";

const ProductCard = ({ product }) => {
  const {
    title,
    weight,
    price,
    oldPrice,
    rating,
    image,
  } = product;

  const { addToWishlist } = useWishlist();
  const [hoverAction, setHoverAction] = useState("quick");
  const [openQuickView, setOpenQuickView] = useState(false);
  const { addToCart } = useCart();

  return (
    <>
      <div className="bg-white border rounded-xl p-4 hover:shadow-lg transition flex flex-col h-full group relative">
        {/* ON SALE */}
        <span className="inline-block bg-green-600 text-white text-[10px] font-bold px-3 py-1 rounded mb-3 w-fit z-10">
          ON SALE
        </span>

        {/* IMAGE + OVERLAY */}
        <div className="relative h-40 flex items-center justify-center mb-4 overflow-hidden rounded-lg">
          <img
            src={image}
            alt={title}
            className="max-h-36 object-contain transition-transform duration-300 group-hover:scale-105"
          />

          {/* OVERLAY */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center gap-3">
            {/* DYNAMIC LABEL */}
            <button
              onClick={() =>
                hoverAction === "quick" && setOpenQuickView(true)
              }
              className="bg-green-600 text-white px-5 py-2 rounded-md text-sm font-semibold transition"
            >
              {hoverAction === "wishlist" && "Add to Wishlist"}
              {hoverAction === "compare" && "Add to Compare"}
              {hoverAction === "view" && "View Product"}
              {hoverAction === "quick" && "Quick View"}
            </button>

            {/* ICONS */}
            <div className="flex gap-3">
              <IconButton
                icon={<Heart size={18} />}
                onEnter={() => setHoverAction("wishlist")}
                onLeave={() => setHoverAction("quick")}
                onClick={() => addToWishlist(product)}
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
                onClick={() => setOpenQuickView(true)}
              />
            </div>
          </div>
        </div>

        {/* RATING */}
        <div className="flex items-center text-yellow-400 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={14}
              fill={i < Math.round(rating) ? "currentColor" : "none"}
              className={i < Math.round(rating) ? "" : "text-gray-300"}
            />
          ))}
        </div>

        {/* TITLE */}
        <h3 className="text-sm font-bold text-gray-900 mb-1 line-clamp-2 min-h-[40px]">
          {title}
        </h3>

        {/* WEIGHT */}
        <p className="text-xs text-gray-500 mb-2">{weight}</p>

        {/* PRICE */}
        <div className="flex items-center gap-2 mb-4">
          <span className="text-red-600 font-bold text-lg">
            ${price.toFixed(2)}
          </span>
          {oldPrice && (
            <span className="text-gray-400 line-through text-sm">
              ${oldPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* ADD TO CART */}
        <button
            onClick={() => addToCart(product)}
            className="mt-auto w-full bg-green-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-green-700 transition font-semibold text-sm"
            >
            Add <ShoppingCart size={16} />
            </button>
      </div>

      {/* QUICK VIEW MODAL */}
      {openQuickView && (
        <QuickViewModal
          product={product}
          onClose={() => setOpenQuickView(false)}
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

export default ProductCard;