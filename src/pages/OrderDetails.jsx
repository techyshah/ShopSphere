
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/home/Footer';
import API from '../services/api';
import './OrderDetails.css';

const deliveryStages = [
  'Order Placed',
  'Processing',
  'Shipped',
  'Out for Delivery',
  'Delivered',
];

function OrderDetails() {
  const { id } = useParams();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await API.get(`/orders/${id}`);
        setOrder(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load order details.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [id]);

  const currentStatus = order?.status || 'Order Placed';
  const currentStage = deliveryStages.indexOf(currentStatus);

  return (
    <>
      <Navbar />

      <main className="order-details-page">
        <div className="order-details-container">
          {loading && <p>Loading order details...</p>}

          {error && (
            <div className="order-error">{error}</div>
          )}

          {order && (
            <>
              <div className="order-success">
                <h1>Thank you for your order!</h1>
                <p>Your order has been successfully placed.</p>
                <span>Order ID: {order._id}</span>
              </div>

              <section className="order-card">
                <h2>Delivery Tracking</h2>

                <div className="delivery-tracker">
                  {deliveryStages.map((stage, index) => (
                    <div
                      className={`delivery-stage ${
                        index <= currentStage ? 'completed' : ''
                      }`}
                      key={stage}
                    >
                      <div className="delivery-stage-icon">
                        {index < currentStage ? '✓' : index + 1}
                      </div>

                      <span>{stage}</span>
                    </div>
                  ))}
                </div>

                <p className="tracking-status">
                  Current Status: <strong>{currentStatus}</strong>
                </p>
              </section>

              <section className="order-card">
                <h2>Order Summary</h2>

                {order.orderItems.map((item, index) => (
                  <div className="order-product" key={index}>
                    <img src={item.image} alt={item.name} />

                    <div>
                      <h3>{item.name}</h3>
                      <p>Quantity: {item.quantity}</p>
                    </div>

                    <strong>
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </strong>
                  </div>
                ))}

                <div className="order-total">
                  <strong>Total Amount</strong>
                  <strong>
                    ₹{order.totalPrice.toLocaleString('en-IN')}
                  </strong>
                </div>
              </section>

              <section className="order-card">
                <h2>Shipping Address</h2>
                <p>{order.shippingAddress.address}</p>
                <p>{order.shippingAddress.city}</p>
                <p>{order.shippingAddress.postalCode}</p>
                <p>{order.shippingAddress.country}</p>
              </section>

              <section className="order-card">
                <h2>Payment Information</h2>
                <p><strong>Method:</strong> {order.paymentMethod}</p>
                <p>
                  <strong>Payment Status:</strong>{' '}
                  {order.isPaid ? 'Paid' : 'Not Paid'}
                </p>
                <p>
                  <strong>Delivery Status:</strong>{' '}
                  {order.isDelivered ? 'Delivered' : currentStatus}
                </p>
              </section>

              <Link to="/profile" className="back-profile-btn">
                Back to My Profile
              </Link>
            </>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default OrderDetails;
