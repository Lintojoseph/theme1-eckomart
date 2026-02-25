import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [cartToast, setCartToast] = useState("");

  const addToCart = (product) => {
    setCart((prev) => [...prev, { ...product, qty: 1 }]);
    setCartToast("sucessfully Added to cart");
    setTimeout(() => setCartToast(""), 2000);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{ cart, addToCart, removeFromCart, subtotal, cartToast }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);