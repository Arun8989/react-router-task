import "./App.css";

import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import ProductCard from "./components/ProductCard";

function App() {
  const [product, setProduct] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [showToastMessage, setShowToastMessage] = useState("");
  const [showToastClass, setShowToastClass] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const productResponse = await fetch(
          "https://fakestoreapi.com/products"
        );
        const productData = await productResponse.json();
        setProduct(productData);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, []);

  if (loading) {
    return <h1>Data is loading please wait....</h1>;
  }
  if (error) {
    return <h1>{error}</h1>;
  }

  const onAddCart = (product) => {
    const isAlreadyInCart = cart.find((item) => item.id === product.id);

    if (isAlreadyInCart) {
      setShowToast(true);
      setShowToastMessage("Item is already added to the cart");
      setShowToastClass("toast-error");
    } else {
      setCart([...cart, product]);
      setShowToast(true);
      setShowToastMessage("Item has been added to the cart");
      setShowToastClass("toast-success");
    }
    setTimeout(() => {
      setShowToast(false);
      setShowToastMessage("");
    }, 2000);
  };

  const removeCart = (productId) => {
    setCart(cart.filter((item) => item.id !== productId));
  };

  const onCartClick = (product) => {
    setShowCart(true);
    console.log(showCart);
  };

  const onClose = (product) => {
    setShowCart(false);
  };

  const removeToast = (product) => {
    setShowToast(false);
  };

  return (
    <div className="App">
      <Navbar cartCount={cart.length} onCartClick={() => onCartClick(true)} />

      <h1>Products List</h1>
      <div className="product-list">
        {product.map((product) => (
          <ProductCard
            product={product}
            key={product.id}
            onAddCart={onAddCart}
          />
        ))}
      </div>

      {showCart && (
        <Cart
          cart={cart}
          onClose={() => setShowCart(false)}
          onRemoveFromCart={removeCart}
        />
      )}

      {showToast && (
        <div className="toast-container" id="toastContainer">
          <div className={showToastClass}>
            <div className="toast-message">{showToastMessage}</div>
            <button className="toast-close" onClick={() => removeToast()}>
              &times;
            </button>
            <div className="toast-progress"></div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
