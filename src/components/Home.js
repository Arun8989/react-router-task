import ProductCard from "./ProductCard";

function Home({ products, onAddCart }) {
  return (
    <div> 
      <h1 className="product-heading">Products List</h1>
      <div className="product-list">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddCart={onAddCart} />
        ))}
      </div>
    </div>
  );
}

export default Home;
