
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/home/Footer';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import './Wishlist.css';
function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <>
      <Navbar />

      <main className="container wishlist-page">
        <h1>My Wishlist ❤️</h1>

        {wishlist.length === 0 ? (
          <div className="empty-wishlist">
            <h2>Your Wishlist is Empty!</h2>
            <p>Save your favourite products here.</p>

            <Link to="/products">
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlist.map((product) => (
              <div className="wishlist-card" key={product.id}>
                <Link to={`/product/${product.id}`}>
                  <img src={product.image} alt={product.name} />
                </Link>

                <div className="wishlist-card-info">
                  <h3>{product.name}</h3>

                  <p className="wishlist-price">
                    ₹{product.price}
                  </p>

                  <button
                    className="wishlist-cart-btn"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>

                  <button
                    className="wishlist-remove-btn"
                    onClick={() => removeFromWishlist(product.id)}
                  >
                    Remove ❤️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}

export default Wishlist;
