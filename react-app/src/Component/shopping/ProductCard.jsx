import React from "react";
import products from "./product";

function ProductCard() {
  return (
    <div>
      <h2>Products</h2>

      {products.map((item) => (
        <div
          key={item.id}
          style={{
            backgroundColor: item.color,
            padding: "20px",
            margin: "15px",
            borderRadius: "10px"
          }}
        >
          <h3>{item.name}</h3>
          <p>Price: ₹{item.price}</p>
          <a href={item.url} target="_blank" rel="noreferrer">
            Buy Now
          </a>
        </div>
      ))}
    </div>
  );
}

export default ProductCard;