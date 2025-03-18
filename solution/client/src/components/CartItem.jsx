import { useCart } from "../context/CartContext";

function CartItem({ item }) {
  const { updateItem, removeItem } = useCart();

  const handleIncreaseQuantity = () => {
    updateItem(item.id, item.quantity + 1);
  };

  const handleDecreaseQuantity = () => {
    if (item.quantity > 1) {
      updateItem(item.id, item.quantity - 1);
    }
  };

  const handleRemove = () => {
    removeItem(item.id);
  };

  return (
    <div className="cart-item">
      <img
        src={item.product.image || "https://via.placeholder.com/100x100"}
        alt={item.product.name}
        className="cart-item-image"
      />
      <div className="cart-item-details">
        <h3 className="cart-item-title">{item.product.name}</h3>
        <p className="cart-item-price">${item.product.price.toFixed(2)}</p>
        <div className="cart-item-actions">
          <div className="quantity-control">
            <button onClick={handleDecreaseQuantity}>-</button>
            <span>{item.quantity}</span>
            <button onClick={handleIncreaseQuantity}>+</button>
          </div>
          <button className="btn btn-danger" onClick={handleRemove}>
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
