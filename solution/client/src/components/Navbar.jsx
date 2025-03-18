import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Navbar() {
  const { getItemCount } = useCart();

  return (
    <header>
      <div className="container">
        <nav className="navbar">
          <Link to="/" className="logo">
            ShopEasy
          </Link>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/products">Products</Link>
            </li>
            <li className="cart-icon">
              <Link to="/cart">
                Cart
                {getItemCount() > 0 && (
                  <span className="cart-count">{getItemCount()}</span>
                )}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
