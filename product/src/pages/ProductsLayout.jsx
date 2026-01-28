import { Outlet } from "react-router-dom";

export default function ProductsLayout() {
  return (
    <div className="page">
      <div className="products-header">
        <h1>Products</h1>
      </div>
      <Outlet />
    </div>
  );
}
