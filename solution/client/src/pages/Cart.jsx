import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { createOrder } from "../services/api";
import CartItem from "../components/CartItem";
import Loading from "../components/Loading";

function Cart() {
  const { cart, loading, error, getCartTotal } = useCart();
  const [checkoutLoading, setCheckoutLoading] = useState(false);
  const [checkoutError, setCheckoutError] = useState(null);
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (!cart || cart.items.length === 0) return;

    try {
      setCheckoutLoading(true);
      // For demo purposes, we're using user ID 1
      const order = await createOrder(1, cart.id);
      navigate("/checkout-success", { state: { order } });
    } catch (err) {
      setCheckoutError("Failed to process checkout. Please try again.");
      console.error(err);
    } finally {
      setCheckoutLoading(false);
    }
  };

  if (loading) return <Loading />;

  if (error) {
    return (
      <div className="container">
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  if (!cart || cart.items.length === 0) {
    return (
      <div className="container cart-container">
        <h1 className="section-title">Shopping Cart</h1>
        <div className="empty-cart">
          <p>Your cart is empty.</p>
          <Link
            to="/products"
            className="btn btn-primary"
            style={{ marginTop: "1rem" }}
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container cart-container">
      <h1 className="section-title">Shopping Cart</h1>

      {checkoutError && (
        <div className="alert alert-error">{checkoutError}</div>
      )}

      <div className="cart-grid">
        <div className="cart-items">
          {cart.items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        <div className="cart-summary">
          <div className="cart-total">
            <span>Total:</span>
            <span>${getCartTotal().toFixed(2)}</span>
          </div>
          <button
            className="btn btn-primary btn-block"
            onClick={handleCheckout}
            disabled={checkoutLoading}
          >
            {checkoutLoading ? "Processing..." : "Proceed to Checkout"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Cart;
