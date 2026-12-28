
import { useEffect, useState } from 'react';
import { Search, Users, ShieldCheck, UserRound } from 'lucide-react';
import API from '../../services/api';
import './UserManagement.css';

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await API.get('/users');
        setUsers(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load customers.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const filteredUsers = users.filter((user) => {
    const search = searchTerm.toLowerCase();

    return (
      user.name.toLowerCase().includes(search) ||
      user.email.toLowerCase().includes(search)
    );
  });

  const adminCount = users.filter(
    (user) => user.role === 'admin'
  ).length;

  const customerCount = users.filter(
    (user) => user.role === 'user'
  ).length;

  return (
    <section className="user-management">

      <div className="um-heading">
        <div>
          <h2>Customer Management</h2>
          <p>View and manage registered ShopSphere accounts.</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="um-stats">

        <div className="um-stat-card">
          <Users size={24} />
          <div>
            <p>Total Accounts</p>
            <h3>{users.length}</h3>
          </div>
        </div>

        <div className="um-stat-card">
          <UserRound size={24} />
          <div>
            <p>Customers</p>
            <h3>{customerCount}</h3>
          </div>
        </div>

        <div className="um-stat-card">
          <ShieldCheck size={24} />
          <div>
            <p>Administrators</p>
            <h3>{adminCount}</h3>
          </div>
        </div>

      </div>

      {/* Search */}
      <div className="um-search">
        <Search size={19} />

        <input
          type="text"
          placeholder="Search by customer name or email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <p>Loading customers...</p>
      ) : error ? (
        <div className="um-error">{error}</div>
      ) : filteredUsers.length === 0 ? (
        <p className="um-empty">No customers found.</p>
      ) : (
        <div className="um-table-wrapper">
          <table className="um-table">

            <thead>
              <tr>
                <th>Customer</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined Date</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user._id}>

                  <td>
                    <div className="um-user">
                      <div className="um-avatar">
                        {user.name.charAt(0).toUpperCase()}
                      </div>

                      <strong>{user.name}</strong>
                    </div>
                  </td>

                  <td>{user.email}</td>

                  <td>
                    <span
                      className={`um-role ${
                        user.role === 'admin' ? 'admin' : 'customer'
                      }`}
                    >
                      {user.role === 'admin' ? 'Admin' : 'Customer'}
                    </span>
                  </td>

                  <td>
                    {new Date(user.createdAt).toLocaleDateString('en-IN')}
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}

    </section>
  );
}

export default UserManagement;