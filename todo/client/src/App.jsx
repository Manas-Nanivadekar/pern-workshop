import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import "./assets/css/App.css";

function App() {
  return (
    <Router>
      <CartProvider>
        <div className="app">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products/:id" element={<ProductDetail />} />
            </Routes>
          </main>
          <footer>
            <div className="container">
              <p style={{ textAlign: "center", padding: "2rem 0" }}>
                &copy; {new Date().getFullYear()} ShopEasy. All rights reserved.
              </p>
            </div>
          </footer>
        </div>
      </CartProvider>
    </Router>
  );
}

export default App;
