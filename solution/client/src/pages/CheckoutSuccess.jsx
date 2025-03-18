import { Link, useLocation } from "react-router-dom";

function CheckoutSuccess() {
  const location = useLocation();
  const order = location.state?.order;

  return (
    <div className="container">
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          padding: "2rem",
          backgroundColor: "white",
          borderRadius: "8px",
          boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
          textAlign: "center",
        }}
      >
        <h1 style={{ color: "var(--success-color)", marginBottom: "1.5rem" }}>
          Order Confirmed!
        </h1>

        <p style={{ fontSize: "1.1rem", marginBottom: "1.5rem" }}>
          Thank you for your purchase. Your order has been successfully placed.
        </p>

        {order && (
          <div style={{ textAlign: "left", marginBottom: "1.5rem" }}>
            <h2 style={{ fontSize: "1.3rem", marginBottom: "1rem" }}>
              Order Details
            </h2>
            <p>
              <strong>Order ID:</strong> {order.id}
            </p>
            <p>
              <strong>Total:</strong> ${order.total.toFixed(2)}
            </p>
            <p>
              <strong>Status:</strong> {order.status}
            </p>

            <h3 style={{ fontSize: "1.1rem", margin: "1rem 0" }}>Items</h3>
            <ul style={{ paddingLeft: "1.5rem" }}>
              {order.items.map((item) => (
                <li key={item.id} style={{ marginBottom: "0.5rem" }}>
                  {item.product.name} - Quantity: {item.quantity} - $
                  {item.price.toFixed(2)}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div>
          <Link to="/" className="btn btn-primary">
            Return to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CheckoutSuccess;
