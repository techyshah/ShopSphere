
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

function Navbar() {
  const { cartCount } = useCart();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          Shop<span>Sphere</span>
        </Link>

        <div className="navbar-search">
          <input
            type="text"
            placeholder="Search for products..."
          />
          <button type="button">Search</button>
        </div>

        <nav className="navbar-links">
          {user ? (
            <>
              <span>Hi, {user.name}</span>
              <button type="button" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <Link to="/login">Account</Link>
          )}

          <Link to="/wishlist">Wishlist</Link>

          <Link to="/cart" className="cart-link">
            Cart <span className="cart-count">{cartCount}</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
