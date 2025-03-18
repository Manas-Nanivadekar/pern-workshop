import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../services/api";
import { useCart } from "../context/CartContext";
import Loading from "../components/Loading";

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addItem } = useCart();

  // TODO: Implement useState hooks to manage the following state:
  // 1. product - to store product data fetched from the API
  // 2. quantity - to track the quantity the user wants to add to cart
  // 3. loading - to track if data is being loaded
  // 4. error - to store error messages
  // HINT: Use the useState hook with appropriate initial values

  // TODO: Implement useEffect hook to fetch product details from the API when the component mounts or id changes
  // The hook should:
  // 1. Call the getProductById function from the API service, passing the id from params
  // 2. Update the product state with the fetched data
  // 3. Set loading state appropriately (true while loading, false when done)
  // 4. Handle any errors and update the error state
  // HINT: Include id in the dependency array so the effect runs when the id changes

  const handleAddToCart = () => {
    addItem(product.id, quantity);
    navigate("/cart");
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0) {
      setQuantity(value);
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

  if (!product) {
    return (
      <div className="container">
        <div className="alert alert-error">Product not found</div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="product-detail">
        <div className="product-detail-image">
          <img
            src={product.image || "https://via.placeholder.com/500x500"}
            alt={product.name}
          />
        </div>

        <div className="product-detail-info">
          <h1 className="product-detail-title">{product.name}</h1>
          <p className="product-detail-price">${product.price.toFixed(2)}</p>
          <p className="product-detail-description">{product.description}</p>

          <div className="add-to-cart-form">
            <div>
              <label htmlFor="quantity">Quantity:</label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={quantity}
                onChange={handleQuantityChange}
                min="1"
              />
            </div>
            <button className="btn btn-primary" onClick={handleAddToCart}>
              Add to Cart
            </button>
          </div>

          <div>
            <p>
              <strong>Availability:</strong>{" "}
              {product.inventory > 0 ? "In Stock" : "Out of Stock"}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
