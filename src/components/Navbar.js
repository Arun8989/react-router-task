import { Link } from "react-router-dom";

function Navbar({ cartCount }) {
  return (
    <header className="navbar"> 
      <nav className="nav-links">
         <Link to="/" className="logo">
            <div className="logo">
              <span className="logo-icon">S</span>
              <span className="logo-text">Shopzy</span>
            </div>
         </Link>
        <div className="dropdown">
          
          <Link to="/"> <img
              src="https://cdn-icons-png.flaticon.com/128/10101/10101514.png"
              alt="Cart"
              style={{ width: "24px", height: "24px" }}
            /></Link>
          <Link to="/cart">
            <img
              src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/header_cart-eed150.svg"
              alt="Cart"
              style={{ width: "24px", height: "24px",marginLeft:"15px"}}
            />
            <span>{cartCount}</span>
          </Link>

           
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
