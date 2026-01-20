function ProductCard({ product, onAddCart }) { 
  return (
    <div className="product-card">
      <img src={product.image} alt={product.title} className="product-image" />
      <div className="product-info">{product.title}</div>
      <div className="product-price">€{product.price}</div>
      <button className="btn" onClick={() => onAddCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
