import React from "react";
import { useParams } from "react-router-dom";
import { dummydata } from "../../dummydata";

function ProductDetail() {
  const { id } = useParams();
  const product = dummydata.find(p => p.id === parseInt(id));

  if (!product) return <h2>Product not found</h2>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{product.name}</h2>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "300px", height: "300px", objectFit: "cover" }}
      />
      <p>Price: ₹{product.price}</p>
      <p>Category: {product.category}</p>
    </div>
  );
}

export default ProductDetail;
