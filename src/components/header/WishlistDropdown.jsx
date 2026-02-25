import { X } from "lucide-react";
import { useWishlist } from "../../context/WishlistContext";

const WishlistDropdown = ({ onClose }) => {
  const { wishlist, removeFromWishlist, subtotal } = useWishlist();

  return (
    <div className="absolute right-0 top-14 w-96 bg-white shadow-xl rounded-xl p-6 z-50">
      <h3 className="font-bold text-lg mb-4">
        Wishlist ({wishlist.length.toString().padStart(2, "0")})
      </h3>

      {wishlist.length === 0 ? (
        <p className="text-gray-500 text-sm">Your wishlist is empty</p>
      ) : (
        <>
          <div className="space-y-4 max-h-64 overflow-auto">
            {wishlist.map((item) => (
              <div key={item.id} className="flex items-center gap-4">
                <button
                  onClick={() => removeFromWishlist(item.id)}
                  className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"
                >
                  <X size={14} />
                </button>

                <img
                  src={item.image}
                  alt={item.title}
                  className="w-12 h-12 object-contain"
                />

                <div className="flex-1">
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="text-sm">
                    1 × <span className="text-red-500">${item.price}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t mt-4 pt-4">
            <div className="flex justify-between font-semibold mb-2">
              <span>Sub Total:</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <p className="text-sm text-gray-500 mb-4">
              Spend More <strong>$56.00</strong> to reach{" "}
              <strong>Free Shipping</strong>
            </p>

            <button className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold">
              View Wishlist
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default WishlistDropdown;