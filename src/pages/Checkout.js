import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Checkout.css";

function Checkout() {
  const { cartItems, updateQuantity, getCartTotal } = useCart();

  const deliveryFee = 43;
  const platformFee = 5;
  const gstAndCharges = 79;
  const itemTotal = getCartTotal();
  const totalToPay = itemTotal + deliveryFee + platformFee + gstAndCharges;

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-left">
          {/* Account Section */}
          <div className="checkout-card">
            <h3>Account</h3>
            <p className="account-description">
              To place your order now, log in to your existing account or sign up
            </p>
            <div className="account-buttons">
              <button className="btn-outline">LOG IN</button>
              <button className="btn-primary">SIGN UP</button>
            </div>
            <div className="account-image">
              <img
                src="https://res.cloudinary.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_96,h_96/dfltxq3l7i4hxbntegcg"
                alt="Account"
              />
            </div>
          </div>

          {/* Delivery Address Section */}
          <div className="checkout-card">
            <h3>Delivery Address</h3>
            <div className="address-content">
              <p className="address-text">Add your delivery address</p>
              <button className="btn-add-address">ADD ADDRESS</button>
            </div>
          </div>

          {/* Payment Section */}
          <div className="checkout-card">
            <h3>Payment</h3>
            <p className="payment-description">
              To place your order now, log in to your existing account or sign up
            </p>
            <button className="btn-primary btn-pay">PAY NOW</button>
          </div>
        </div>

        <div className="checkout-right">
          {/* Items in Cart Section */}
          <div className="checkout-card">
            <h3>Items in Cart</h3>
            <div className="cart-items-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item-checkout">
                  <div className="item-info">
                    <span className="item-name">{item.name}</span>
                    <span className="item-price">₹{item.price}</span>
                  </div>
                  <div className="item-quantity">
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="qty-value">{item.quantity}</span>
                    <button
                      className="qty-btn"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bill Details Section */}
          <div className="checkout-card">
            <h3>Bill details</h3>
            <div className="bill-details">
              <div className="bill-row">
                <span>Item Total</span>
                <span>₹{itemTotal}</span>
              </div>
              <div className="bill-row">
                <span>Delivery Fee | 3.0 kms</span>
                <span>₹{deliveryFee}</span>
              </div>
              <div className="bill-row">
                <span>Platform fee</span>
                <span>₹{platformFee}</span>
              </div>
              <div className="bill-row">
                <span>GST and Restaurant Charges</span>
                <span>₹{gstAndCharges}</span>
              </div>
            </div>
          </div>

          {/* To Pay Section */}
          <div className="checkout-card to-pay-card">
            <div className="to-pay-row">
              <span className="to-pay-label">TO PAY</span>
              <span className="to-pay-amount">₹{totalToPay}</span>
            </div>
          </div>

          {/* Review Order Section */}
          <div className="checkout-card review-card">
            <h3>Review your order and address details to avoid cancellations</h3>
            <p className="review-text">
              If you cancel within 60 seconds of placing your order, a 100% refund
              will be issued. No refund for cancellations made after 60 seconds.
            </p>
            <p className="review-warning">
              Avoid cancellation as it leads to food wastage.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
