import { useParams, useNavigate } from "react-router-dom";
import { products } from "../data/products";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="not-found">
        <h2>Product not found</h2>
        <button onClick={() => navigate("/products")}>
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="product-details">
      <h2>{product.name}</h2>
      <p><b>Category:</b> {product.category}</p>
      <p><b>Price:</b> ${product.price}</p>
      <p>{product.description}</p>

      <button onClick={() => navigate(-1)}>Back</button>
    </div>
  );
}
