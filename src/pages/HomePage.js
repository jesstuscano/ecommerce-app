import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import ProductList from "../components/ProductList";
import { addToCart } from "../cartSlice";

const products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mobile", price: 20000 },
  { id: 3, name: "Headphones", price: 3000 },
  { id: 4, name: "Smart Watch", price: 8000 },
  { id: 5, name: "Tablet", price: 25000 },
  { id: 6, name: "Keyboard", price: 2500 },
  { id: 7, name: "Mouse", price: 1500 },
  { id: 8, name: "Monitor", price: 15000 },
  { id: 9, name: "Speaker", price: 5000 },
  { id: 10, name: "Webcam", price: 4000 },
];

function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cartItems = useSelector((state) => state.cart.cartItems);

  function handleAddToCart(product) {
    dispatch(addToCart(product));
  }

  return (
    <div>
      <div style={{ textAlign: "center", padding: "20px" }}>
        <h2>Our Products</h2>
        <p style={{ color: "#666" }}>
          {cartItems.length === 0
            ? "No items in cart yet"
            : `${cartItems.reduce((sum, item) => sum + item.quantity, 0)} items in cart — `}
          {cartItems.length > 0 && (
            <span
              onClick={() => navigate("/cart")}
              style={{ color: "#e94560", cursor: "pointer", fontWeight: "bold" }}
            >
              View Cart
            </span>
          )}
        </p>
      </div>
      <ProductList products={products} addToCart={handleAddToCart} />
    </div>
  );
}

export default HomePage;