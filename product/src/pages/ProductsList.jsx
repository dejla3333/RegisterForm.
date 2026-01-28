import { Link } from "react-router-dom";
import { products } from "../data/products";

export default function ProductsList() {
  return (
    <div className="product-list">
      {products.map(product => (
        <div className="product-card" key={product.id}>
          <h3>{product.name}</h3>
          <p>${product.price}</p>
          <Link to={product.id}>View Details</Link>
        </div>
      ))}
    </div>
  );
}
