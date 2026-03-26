import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
} from "../cartSlice";

function CartPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.cartItems);

  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart">
      <button
        onClick={() => navigate("/")}
        style={{
          background: "none",
          border: "none",
          color: "#e94560",
          cursor: "pointer",
          fontSize: "16px",
          marginBottom: "16px",
          padding: "0",
        }}
      >
        ← Back to Products
      </button>

      <h3>Your Cart</h3>

      {cartItems.length === 0 && (
        <div style={{ textAlign: "center", padding: "40px" }}>
          <p className="cart-empty">Cart is empty</p>
          <button
            className="add-btn"
            style={{ width: "auto", padding: "10px 24px", marginTop: "16px" }}
            onClick={() => navigate("/")}
          >
            Shop Now
          </button>
        </div>
      )}

      {cartItems.map((item) => (
        <div key={item.id} className="cart-item">
          <p>{item.name} - ₹{item.price}</p>
          <div className="quantity-controls">
            <button onClick={() => dispatch(decreaseQuantity(item.id))}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => dispatch(increaseQuantity(item.id))}>+</button>
          </div>
          <button
            className="remove-btn"
            onClick={() => dispatch(removeFromCart(item.id))}
          >
            Remove
          </button>
        </div>
      ))}

      {cartItems.length > 0 && (
        <div className="total">
          Total: <span>₹{totalPrice}</span>
        </div>
      )}
    </div>
  );
}

export default CartPage;