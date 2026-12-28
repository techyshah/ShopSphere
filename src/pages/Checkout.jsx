
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Navbar from '../components/layout/Navbar';
import Footer from '../components/home/Footer';
import { useCart } from '../context/CartContext';
import API from '../services/api';

import './Checkout.css';

function Checkout() {
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();

  const [shippingAddress, setShippingAddress] = useState({
    address: '',
    city: '',
    postalCode: '',
    country: 'India',
  });

  const [paymentMethod, setPaymentMethod] = useState(
    'Cash on Delivery'
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Calculate cart total for display only.
  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity),
    0
  );

  // Handle shipping form changes
  const handleChange = (e) => {
    setShippingAddress({
      ...shippingAddress,
      [e.target.name]: e.target.value,
    });
  };

  // Place order
  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    setError('');

    if (cartItems.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    try {
      setLoading(true);

      const orderItems = cartItems.map((item) => {
        const productId =
          item.product?._id ||
          item._id ||
          item.id ||
          item.product;

        if (!productId) {
          throw new Error(
            'A product is missing its ID. Please remove it from your cart and add it again.'
          );
        }

        return {
          product: productId,
          quantity: Number(item.quantity),
        };
      });

      const response = await API.post('/orders', {
        orderItems,
        shippingAddress,
        paymentMethod,
      });

      clearCart();

      navigate(`/order/${response.data._id}`);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        err.message ||
        'Unable to place your order. Please try again.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="checkout-page">
        <div className="checkout-container">

          <div className="checkout-header">
            <h1>Checkout</h1>
            <p>Complete your purchase securely.</p>
          </div>

          {error && (
            <div className="checkout-error">
              {error}
            </div>
          )}

          {cartItems.length === 0 ? (
            <div className="checkout-empty">
              <h2>Your cart is empty</h2>
              <p>Add some products before proceeding to checkout.</p>

              <button
                type="button"
                onClick={() => navigate('/products')}
              >
                Explore Products
              </button>
            </div>
          ) : (
            <div className="checkout-layout">

              {/* Shipping and Payment Form */}
              <form
                className="checkout-form"
                onSubmit={handlePlaceOrder}
              >
                <section className="checkout-section">
                  <h2>1. Shipping Address</h2>

                  <div className="checkout-fields">

                    <div className="checkout-field">
                      <label>Full Address</label>

                      <input
                        type="text"
                        name="address"
                        placeholder="House number, street and area"
                        value={shippingAddress.address}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="checkout-field">
                      <label>City</label>

                      <input
                        type="text"
                        name="city"
                        placeholder="Enter your city"
                        value={shippingAddress.city}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="checkout-field">
                      <label>Postal Code</label>

                      <input
                        type="text"
                        name="postalCode"
                        placeholder="Enter postal code"
                        value={shippingAddress.postalCode}
                        onChange={handleChange}
                        required
                      />
                    </div>

                    <div className="checkout-field">
                      <label>Country</label>

                      <input
                        type="text"
                        name="country"
                        value={shippingAddress.country}
                        onChange={handleChange}
                        required
                      />
                    </div>

                  </div>
                </section>

                <section className="checkout-section">
                  <h2>2. Payment Method</h2>

                  <div className="checkout-field">
                    <label>Select Payment Method</label>

                    <select
                      value={paymentMethod}
                      onChange={(e) =>
                        setPaymentMethod(e.target.value)
                      }
                      required
                    >
                      <option value="Cash on Delivery">
                        Cash on Delivery
                      </option>
                    </select>
                  </div>
                </section>

                <button
                  type="submit"
                  className="checkout-place-order"
                  disabled={loading}
                >
                  {loading ? 'Placing Order...' : 'Place Order'}
                </button>

              </form>

              {/* Order Summary */}
              <aside className="checkout-summary">
                <h2>Order Summary</h2>

                <div className="checkout-products">
                  {cartItems.map((item) => (
                    <div
                      className="checkout-product"
                      key={item._id || item.id || item.product?._id}
                    >
                      <img
                        src={item.image || item.product?.image}
                        alt={item.name || item.product?.name}
                      />

                      <div className="checkout-product-info">
                        <h4>
                          {item.name || item.product?.name}
                        </h4>

                        <p>Quantity: {item.quantity}</p>

                        <strong>
                          ₹{(
                            Number(item.price) *
                            Number(item.quantity)
                          ).toLocaleString('en-IN')}
                        </strong>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="checkout-total">
                  <div>
                    <span>Subtotal</span>
                    <span>
                      ₹{totalPrice.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div>
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>

                  <div className="checkout-grand-total">
                    <strong>Total</strong>
                    <strong>
                      ₹{totalPrice.toLocaleString('en-IN')}
                    </strong>
                  </div>
                </div>

                <p className="checkout-note">
                  Your final order amount is calculated and
                  verified securely by our server.
                </p>

              </aside>

            </div>
          )}

        </div>
      </main>

      <Footer />
    </>
  );
}

export default Checkout;