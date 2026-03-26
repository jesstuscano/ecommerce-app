import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.cartItems);
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="header">
      <h2 onClick={() => navigate("/")} style={{ cursor: "pointer" }}>
         My Shop
      </h2>
      <span
        className="cart-count"
        onClick={() => navigate("/cart")}
        style={{ cursor: "pointer" }}
      >
        Cart Items: {totalQuantity}
      </span>
    </div>
  );
}

export default Header;