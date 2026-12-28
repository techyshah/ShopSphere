
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

import Navbar from '../components/layout/Navbar';
import Footer from '../components/home/Footer';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';

function Profile() {
  const { user } = useAuth();

  const [profile, setProfile] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfileAndOrders = async () => {
      try {
        const [profileResponse, ordersResponse] = await Promise.all([
          API.get('/auth/profile'),
          API.get('/orders/myorders'),
        ]);

        setProfile(profileResponse.data);
        setOrders(ordersResponse.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load profile or orders.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfileAndOrders();
  }, []);

  return (
    <>
      <Navbar />

      <main className="container">
        <h1>My Profile</h1>

        {loading && <p>Loading your information...</p>}

        {error && <p>{error}</p>}

        {profile && (
          <section>
            <h2>Account Details</h2>

            <p>
              <strong>Name:</strong> {profile.name}
            </p>

            <p>
              <strong>Email:</strong> {profile.email}
            </p>

            <p>
              <strong>Role:</strong> {profile.role}
            </p>
          </section>
        )}

        {!loading && !error && (
          <section>
            <h2>My Orders</h2>

            {orders.length === 0 ? (
              <p>You haven't placed any orders yet.</p>
            ) : (
              orders.map((order) => (
                <article
                  key={order._id}
                  style={{
                    border: '1px solid #ddd',
                    borderRadius: '10px',
                    padding: '20px',
                    marginBottom: '20px',
                  }}
                >
                  <p>
                    <strong>Order ID:</strong> {order._id}
                  </p>

                  <p>
                    <strong>Order Date:</strong>{' '}
                    {new Date(order.createdAt).toLocaleDateString('en-IN')}
                  </p>

                  <h3>Products</h3>

                  {order.orderItems.map((item, index) => (
                    <p key={index}>
                      {item.name} × {item.quantity} — ₹
                      {(item.price * item.quantity).toLocaleString('en-IN')}
                    </p>
                  ))}

                  <p>
                    <strong>Total:</strong> ₹
                    {order.totalPrice.toLocaleString('en-IN')}
                  </p>

                  <p>
                    <strong>Payment:</strong> {order.paymentMethod}
                  </p>

                  <p>
                    <strong>Payment Status:</strong>{' '}
                    {order.isPaid ? 'Paid' : 'Not Paid'}
                  </p>

                  <p>
                    <strong>Delivery Status:</strong>{' '}
                    {order.isDelivered ? 'Delivered' : 'Processing'}
                  </p>

                  <Link
                    to={`/order/${order._id}`}
                    style={{
                      display: 'inline-block',
                      marginTop: '10px',
                      padding: '10px 18px',
                      background: '#172554',
                      color: '#fff',
                      textDecoration: 'none',
                      borderRadius: '6px',
                    }}
                  >
                    View Order Details
                  </Link>
                </article>
              ))
            )}
          </section>
        )}
      </main>

      <Footer />
    </>
  );
}

export default Profile;
