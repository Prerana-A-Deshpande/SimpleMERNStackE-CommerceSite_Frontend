import React, { useState } from "react";
import { useCart } from "../Context/CartContext";
import { useNavigate } from "react-router-dom";
import "../CSS/Style.css"

const Payment = () => {
  const { cart, clearCart } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState("card");
  const [isPaid, setIsPaid] = useState(false);

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePayment = () => {
    // Here you can integrate real payment API if needed
    setIsPaid(true);

    // Clear cart after payment
    clearCart();

    // Redirect to Order Success after a short delay
    setTimeout(() => {
      navigate("/order-success");
    }, 1500);
  };
  const cancelPayment = () =>{
    navigate("/cart")
  }

  return (
    <div className="payment-page">
      <div className="payment-container">
        <h1 className="page-title">Payment</h1>
        <p className="payment-total">Total Amount: ${totalPrice}</p>

        <div className="payment-method">
          <label>
            <input
              type="radio"
              value="card"
              checked={paymentMethod === "card"}
              onChange={() => setPaymentMethod("card")}
            />
            Credit/Debit Card
          </label>
          <label>
            <input
              type="radio"
              value="upi"
              checked={paymentMethod === "upi"}
              onChange={() => setPaymentMethod("upi")}
            />
            UPI
          </label>
          <label>
            <input
              type="radio"
              value="cod"
              checked={paymentMethod === "cod"}
              onChange={() => setPaymentMethod("cod")}
            />
            Cash on Delivery
          </label>
        </div>

        {!isPaid && (
          <button onClick={handlePayment} className="btn-pay-now">Place Order</button>
        )}
        <button onClick={cancelPayment} className="cancel-pay-now">Cancel</button>

        {isPaid && <p className="payment-success">Payment Successful! Redirecting...</p>}
      </div>
    </div>
  );
};

export default Payment;
