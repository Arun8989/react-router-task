import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Cart from "./components/Cart";

function RoutesPath() {
  <BrowserRouter>
    <Routes>
      <Route path="/cart" element={<Cart />} />
    </Routes>
  </BrowserRouter>;
}

export default RoutesPath;
