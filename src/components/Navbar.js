function Navbar({ cartCount, onCartClick }) {
  return (
    <header class="navbar">
      <nav class="nav-links" onClick={() => onCartClick()}>
        <div class="logo">
          <span class="logo-icon">S</span>
          <span class="logo-text">Shopzy</span>
        </div>
        <div class="dropdown" style={{ position: "relative" }}>
          <img
            src="https://static-assets-web.flixcart.com/batman-returns/batman-returns/p/images/header_cart-eed150.svg"
            alt="Cart"
            style={{ width: "24px", height: "24px" }}
          />
          <span
            style={{
              position: "absolute",
              top: "-6px",
              right: "-6px",
              background: "red",
              color: "white",
              borderRadius: "50%",
              padding: "2px 6px",
              fontSize: "12px",
              fontWeight: "bold",
              lineHeight: "1",
            }}
          >
            {cartCount}
          </span>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
