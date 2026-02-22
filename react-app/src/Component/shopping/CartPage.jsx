import React from "react";
import cart from "./cart";
import order from "./order";
import payment from "./payment";
import customer from "./customer";

function CartPage() {
  return (
    <div>
      <h2>Cart & Order Details</h2>

      <div style={{ backgroundColor: cart.color, padding: "15px", margin: "10px" }}>
        <h3>Cart</h3>
        <p>Items: {cart.items}</p>
        <p>Total: ₹{cart.totalAmount}</p>
        <a href={cart.url} target="_blank" rel="noreferrer">View Cart</a>
      </div>

      <div style={{ backgroundColor: order.color, padding: "15px", margin: "10px" }}>
        <h3>Order</h3>
        <p>Order ID: {order.orderId}</p>
        <p>Status: {order.status}</p>
        <a href={order.url} target="_blank" rel="noreferrer">Track Order</a>
      </div>

      <div style={{ backgroundColor: payment.color, padding: "15px", margin: "10px" }}>
        <h3>Payment</h3>
        <p>Method: {payment.method}</p>
        <p>Amount: ₹{payment.amount}</p>
        <a href={payment.url} target="_blank" rel="noreferrer">Pay Now</a>
      </div>

      <div style={{ backgroundColor: customer.color, padding: "15px", margin: "10px" }}>
        <h3>Customer</h3>
        <p>Name: {customer.name}</p>
        <p>Email: {customer.email}</p>
        <a href={customer.url} target="_blank" rel="noreferrer">Visit Profile</a>
      </div>
    </div>
  );
}

export default CartPage;