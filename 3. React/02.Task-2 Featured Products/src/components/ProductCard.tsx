import type { Product } from "../data/products";
import "./productCard.css";
interface ProductProps {
  product: Product;
}

function ProductCard({ product }: ProductProps) {
  return (
    <div className="content">
      <img src={product.imageUrl} alt={product.name} />
      <h1>{product.name}</h1>
      {product.discountPrice !== null ? (
        <div className="content-price">
          <span className="oldPrice">{product.price}</span>
          <span className="newPrice">{product.discountPrice}</span>
        </div>
      ) : (
        <span>{product.price}</span>
      )}
      {product.isStock ? (
        <button className="addBtn">Add to cart</button>
      ) : (
        <button className="stokBtn" disabled>
          Stokda yoxdur
        </button>
      )}
    </div>
  );
}

export default ProductCard;
