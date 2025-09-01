import React from "react";
import { useCart } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";
import "../CSS/Style.css"

const Cart = () => {
  const { cart, removeFromCart } = useCart();
  const navigate = useNavigate();

  if (!cart || cart.length === 0) return <p className="empty-cart">Your cart is empty</p>;

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  console.log("Cart key pairs", cart);
  return (
    <div className="cart-bg">
      <div className="container cart-page">
        <h1 className="page-title">Your Cart</h1>
        <div className="cart-items">
          {cart.map(item => (
            <div key={item.productId} className="cart-item">
              <img src={item.images} alt={item.name} className="cart-item-image" />
              <div className="cart-item-info">
                <p>{item.name}</p>
                <p>Qty: {item.quantity}</p>
                <p>{item.currency}{item.price}</p>
              </div>
              <button onClick={() => removeFromCart(item.productId)} className="btn-remove">Remove</button>
            </div>
          ))}
        </div>
        <div className="cart-total">
          <p>Total: {totalPrice}</p>
          <button onClick={() => navigate("/payment")} className="btn-checkout">Proceed to Payment</button>
        </div>
      </div>
    </div>

  );
};

export default Cart;
