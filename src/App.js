import "./App.css";
import { useEffect, useState } from "react";
import { BrowserRouter } from "react-router-dom";
import Navbar from "./components/Navbar";
import RoutesPath from "./components/RoutesPath";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  const [loading, setLoading] = useState(true); const [error, setError] = useState(null); 
  const [showToast, setShowToast] = useState(false); 
  const [showToastMessage, setShowToastMessage] = useState(""); 
  const [showToastClass, setShowToastClass] = useState("");


  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []); 

  const onAddCart = (product) => {
    const isAlreadyInCart = cart.find((item) => item.id === product.id);

    if (isAlreadyInCart) {
      setShowToast(true);
      setShowToastMessage("Item is already in the cart");
      setShowToastClass("toast-error");
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
      setShowToast(true);
      setShowToastMessage("Item added to cart");
      setShowToastClass("toast-success");
    }
    setTimeout(() => {
      setShowToast(false);
      setShowToastMessage("");
    }, 2000);
  };


  const onRemoveFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const onUpdateQuantity = (id, delta) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

 return (
  <>
    <BrowserRouter>
      <Navbar cartCount={cart.length} />
      <RoutesPath
        products={products}
        cart={cart}
        onAddCart={onAddCart}
        onRemoveFromCart={onRemoveFromCart}
        onUpdateQuantity={onUpdateQuantity}
      />
    </BrowserRouter>

    {showToast && (
      <div className="toast-container">
        <div className={showToastClass}>
          <div className="toast-message">{showToastMessage}</div>
          <button className="toast-close" onClick={() => setShowToast(false)}>
            &times;
          </button>
        </div>
      </div>
    )}
  </>
);


}

export default App;
