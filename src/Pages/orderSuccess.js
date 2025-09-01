import React from "react";
import { useNavigate } from "react-router-dom";
import "../CSS/Style.css"

const OrderSuccess = () => {
  const navigate = useNavigate();

  const handleContinueShopping = () => {
    navigate("/");
  };

  return (
    <div className="container order-success-page">
      <div className="order-success">
        <h2>Order Placed Successfully!</h2>
        <p>Thank you for shopping with us. Your order will be processed shortly.</p>
        <button onClick={handleContinueShopping} className="btn-continue">Continue Shopping</button>
      </div>
    </div>
  );
};

export default OrderSuccess;
