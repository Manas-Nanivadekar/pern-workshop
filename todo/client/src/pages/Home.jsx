import { Link } from "react-router-dom";
import { getProducts } from "../services/api";
import ProductCard from "../components/ProductCard";
import Loading from "../components/Loading";

function Home() {
  // TODO: Implement useState hooks to manage the following state:
  // 1. products - an array to store products fetched from the API
  // 2. loading - a boolean to track if data is being loaded
  // 3. error - a string to store error messages
  // HINT: Use the useState hook with appropriate initial values

  // TODO: Implement useEffect hook to fetch products from the API when the component mounts
  // The hook should:
  // 1. Call the getProducts function from the API service
  // 2. Update the products state with the fetched data
  // 3. Set loading state appropriately (true while loading, false when done)
  // 4. Handle any errors and update the error state
  // HINT: Remember to include an empty dependency array to run the effect only once on mount

  return (
    <div className="container">
      <section className="hero">
        <h1 className="section-title">Welcome to ShopEasy</h1>
        <p style={{ textAlign: "center", marginBottom: "2rem" }}>
          Discover amazing products at great prices!
        </p>
      </section>

      <section className="products-container">
        <h2 className="section-title">Featured Products</h2>

        {/* Display loading spinner, error message, or products based on state */}
        {loading ? (
          <Loading />
        ) : error ? (
          <div className="alert alert-error">{error}</div>
        ) : (
          <div className="products-grid">
            {products.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}

        <div style={{ textAlign: "center", marginTop: "2rem" }}>
          <Link to="/products" className="btn btn-primary">
            View All Products
          </Link>
        </div>
      </section>
    </div>
  );
}

export default Home;
