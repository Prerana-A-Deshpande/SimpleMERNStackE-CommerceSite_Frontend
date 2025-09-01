import { createContext, useContext, useState, useEffect } from "react";
import apiClient from "../apiClient";
// import { axios } from 'axios';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const fetchCart = async () => {
    try {
      const res = await apiClient.get("/cart", { withCredentials: true });
      setCart(res.data.products || []);
    } catch (err) {
      console.error("Fetch cart failed:", err);
      setCart([]);
    }

  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Add product to cart
  const addToCart = async (product, quantity = 1) => {
    if (!product?.productId) {
      console.error("Product is undefined!", product);
      return;
    }

    try {
      const res = await apiClient.post("/cart/add", {
        productId: product.productId.toString(), // ensure string
        quantity,
      }, {
        withCredentials: true, // <-- this makes Axios send cookies
      });



      // Update cart state with returned backend data
      setCart(res.data.products);
    } catch (err) {
      console.error("Add to cart failed:", err.response?.data || err.message);
    }
  };
  const removeFromCart = async (productId) => {
    try {
      const res = await apiClient.delete(`/cart/remove/${productId}`, { withCredentials: true });
      console.log("Cart response:", res.data.products);
      setCart(res.data.products);
    } catch (err) {
      console.error("Remove from cart failed", err.response?.data || err.message);
    }
  };
  // Clear cart
  const clearCart = async () => {
    try {
      await apiClient.delete("/cart/clear", { withCredentials: true });
      setCart([]);
    } catch (err) {
      console.error("Clear cart failed:", err.response?.data || err.message);
    }
  };


  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
