import { createContext, useState, useEffect, useContext } from "react";
import {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
} from "../services/api";

// Default user ID for demo purposes
const DEFAULT_USER_ID = 1;

const CartContext = createContext();

export function useCart() {
  return useContext(CartContext);
}

export function CartProvider({ children }) {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch or create the cart on initial load
  useEffect(() => {
    const fetchCart = async () => {
      try {
        setLoading(true);
        const cartData = await getCart(DEFAULT_USER_ID);
        setCart(cartData);
        setError(null);
      } catch (err) {
        setError("Error loading cart. Please try again.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCart();
  }, []);

  // Add an item to the cart
  const addItem = async (productId, quantity = 1) => {
    if (!cart) return;

    try {
      setLoading(true);
      const newItem = await addToCart(cart.id, productId, quantity);

      // Update the local cart state
      setCart((prevCart) => ({
        ...prevCart,
        items: [
          ...prevCart.items.filter((item) => item.productId !== productId),
          newItem,
        ],
      }));

      setError(null);
    } catch (err) {
      setError("Error adding item to cart. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Update quantity of an item in the cart
  const updateItem = async (itemId, quantity) => {
    if (!cart) return;

    try {
      setLoading(true);
      const updatedItem = await updateCartItem(itemId, quantity);

      // Update the local cart state
      setCart((prevCart) => ({
        ...prevCart,
        items: prevCart.items.map((item) =>
          item.id === itemId ? updatedItem : item
        ),
      }));

      setError(null);
    } catch (err) {
      setError("Error updating cart. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Remove an item from the cart
  const removeItem = async (itemId) => {
    if (!cart) return;

    try {
      setLoading(true);
      await removeCartItem(itemId);

      // Update the local cart state
      setCart((prevCart) => ({
        ...prevCart,
        items: prevCart.items.filter((item) => item.id !== itemId),
      }));

      setError(null);
    } catch (err) {
      setError("Error removing item from cart. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Calculate the cart total
  const getCartTotal = () => {
    if (!cart || !cart.items || cart.items.length === 0) return 0;

    return cart.items.reduce((total, item) => {
      return total + item.product.price * item.quantity;
    }, 0);
  };

  // Get the number of items in the cart
  const getItemCount = () => {
    if (!cart || !cart.items) return 0;
    return cart.items.length;
  };

  const value = {
    cart,
    loading,
    error,
    addItem,
    updateItem,
    removeItem,
    getCartTotal,
    getItemCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
