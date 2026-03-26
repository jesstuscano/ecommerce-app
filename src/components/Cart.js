function Cart({ cartItems, removeFromCart, increaseQuantity, decreaseQuantity }) {
  const totalPrice = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="cart">
      <h3>Your Cart</h3>
      {cartItems.length === 0 && (
        <p className="cart-empty">Cart is empty</p>
      )}
      {cartItems.map((item) => (
        <div key={item.id} className="cart-item">
          <p>{item.name} - ₹{item.price}</p>
          <div className="quantity-controls">
            <button onClick={() => decreaseQuantity(item.id)}>-</button>
            <span>{item.quantity}</span>
            <button onClick={() => increaseQuantity(item.id)}>+</button>
          </div>
          <button className="remove-btn" onClick={() => removeFromCart(item.id)}>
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

export default Cart;