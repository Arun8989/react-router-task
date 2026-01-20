import { Routes, Route } from "react-router-dom";
import Home from "./Home";
import Cart from "./Cart";

function RoutesPath({ products, cart, onAddCart, onRemoveFromCart, onUpdateQuantity }) {
  return (
    <Routes> 
      <Route
        path="/"
        element={<Home products={products} onAddCart={onAddCart} />}
      />
      <Route
        path="/cart"
        element={
          <Cart
            cart={cart}
            onRemoveFromCart={onRemoveFromCart}
            onUpdateQuantity={onUpdateQuantity}
          />
        }
      />
    </Routes>
  );
}

export default RoutesPath;
