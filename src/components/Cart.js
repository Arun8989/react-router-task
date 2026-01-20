function Cart({ cart, onRemoveFromCart, onUpdateQuantity }) {
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discountedTotal = total * 0.9;

  return (
    <div className="cart">
      <div className="cart-content">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img src={item.image} alt={item.title} className="cart-image" />
            <div className="cart-info">
              <h2>{item.title}</h2>
              <p>€{item.price}</p>
              <p>Quantity: {item.quantity}</p>
              <p>Total: €{(item.price * item.quantity).toFixed(2)}</p>
              <button className="quantity-btn" onClick={() => onUpdateQuantity(item.id, 1)}>+</button>
              <button  className="quantity-btn" onClick={() => onUpdateQuantity(item.id, -1)}>-</button>
              <button className="removebtn" onClick={() => onRemoveFromCart(item.id)}>
                Remove
              </button>
            </div>
          </div>
        ))}

        {cart.length > 0 ? (
          <>
        <h3>Total: €{total.toFixed(2)}</h3>
        <h3>Discounted : 10%</h3>
        <h3>Discounted Total: €{discountedTotal.toFixed(2)}</h3>
        </>
        ): (
         <h3 style={{ textAlign: "center" }}> Please add a product from the product page </h3>

        )}
      </div>
    </div>
  );
}

export default Cart;
