import "./ProductCard.css";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.title} />

        {product.onSale && <span className="sale-badge">Sale</span>}
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>

        <h3 className="product-title">{product.title}</h3>

        <p className="product-price">
          {product.price.toLocaleString("en-IN", {
            style: "currency",
            currency: "USD",
          })}
        </p>
      </div>
    </div>
  );
}

export default ProductCard;
