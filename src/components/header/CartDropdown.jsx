import { X } from "lucide-react";
import { useCart } from "../../context/CartContext";

const CartDropdown = () => {
  const { cart, removeFromCart, subtotal } = useCart();

  return (
    <div className="absolute right-0 top-14 w-96 bg-white shadow-xl rounded-xl p-6 z-50">
      <h3 className="font-bold text-lg mb-4">
        Shopping Cart ({cart.length.toString().padStart(2, "0")})
      </h3>

      <div className="space-y-4 max-h-64 overflow-auto">
        {cart.map((item) => (
          <div key={item.id} className="flex items-center gap-4">
            <button
              onClick={() => removeFromCart(item.id)}
              className="w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center"
            >
              <X size={14} />
            </button>

            <img src={item.image} className="w-12 h-12 object-contain" />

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
        <div className="flex justify-between font-semibold mb-4">
          <span>Sub Total:</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex gap-3">
          <button className="flex-1 bg-green-600 text-white py-2 rounded-lg font-semibold">
            View Cart
          </button>
          <button className="flex-1 border border-green-600 text-green-600 py-2 rounded-lg font-semibold">
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartDropdown;