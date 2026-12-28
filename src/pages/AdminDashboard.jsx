
import { useEffect, useState } from 'react';

import Navbar from '../components/layout/Navbar';
import Footer from '../components/home/Footer';
import ProductManagement from '../components/admin/ProductManagement';
import UserManagement from '../components/admin/UserManagement';

import API from '../services/api';
import './AdminDashboard.css';

const deliveryStatuses = [
  'Order Placed',
  'Processing',
  'Shipped',
  'Out for Delivery',
  'Delivered',
];

function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await API.get('/orders/admin/all');
        setOrders(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load orders.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  const handleStatusChange = async (orderId, status) => {
    try {
      setUpdatingId(orderId);
      setError('');

      const response = await API.put(
        `/orders/${orderId}/status`,
        { status }
      );

      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order._id === orderId
            ? response.data.order
            : order
        )
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Unable to update delivery status.'
      );
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <>
      <Navbar />

      <main className="admin-page">
        <div className="admin-container">

          <h1>Admin Dashboard</h1>
          <p>Manage your store, orders, products and customers.</p>

          {error && (
            <div className="admin-error">
              {error}
            </div>
          )}

          {/* Order Management */}
          <section className="admin-order-section">
            <h2>Order Management</h2>
            <p>View customer orders and update delivery status.</p>

            {loading ? (
              <p>Loading orders...</p>
            ) : orders.length === 0 ? (
              <p>No orders found.</p>
            ) : (
              <div className="admin-orders">
                {orders.map((order) => (
                  <div
                    className="admin-order-card"
                    key={order._id}
                  >
                    <h3>Order #{order._id}</h3>

                    <p>
                      <strong>Customer:</strong>{' '}
                      {order.user?.name || 'Customer'}
                    </p>

                    <p>
                      <strong>Email:</strong>{' '}
                      {order.user?.email || 'Not available'}
                    </p>

                    <p>
                      <strong>Order Date:</strong>{' '}
                      {new Date(order.createdAt).toLocaleDateString('en-IN')}
                    </p>

                    <p>
                      <strong>Total:</strong> ₹
                      {Number(order.totalPrice).toLocaleString('en-IN')}
                    </p>

                    <p>
                      <strong>Payment:</strong>{' '}
                      {order.paymentMethod}
                    </p>

                    <p>
                      <strong>Current Status:</strong>{' '}
                      {order.status || 'Order Placed'}
                    </p>

                    <label>Update Delivery Status</label>

                    <select
                      value={order.status || 'Order Placed'}
                      disabled={updatingId === order._id}
                      onChange={(e) =>
                        handleStatusChange(
                          order._id,
                          e.target.value
                        )
                      }
                    >
                      {deliveryStatuses.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>

                    {updatingId === order._id && (
                      <p>Updating status...</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Product Management */}
          <ProductManagement />

          {/* Customer Management */}
          <UserManagement />

        </div>
      </main>

      <Footer />
    </>
  );
}

export default AdminDashboard;