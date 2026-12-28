
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingCart } from 'lucide-react';

import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import API from '../../services/api';

import {
  getAvailableStock,
  isOutOfStock,
  canAddToCart,
} from '../../utils/stockUtils';

import './Products.css';

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const { addToCart } = useCart();

  const {
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
  } = useWishlist();

  // Fetch products from MongoDB
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get('/products');

        const formattedProducts = response.data.map((product) => ({
          ...product,
          id: product._id,
        }));

        setProducts(formattedProducts.slice(0, 4));
      } catch (err) {
        console.error('Error loading trending products:', err);
        setError('Unable to load products. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Handle wishlist
  const handleWishlist = (product) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  // Handle add to cart
  const handleAddToCart = (product) => {
    if (!canAddToCart(product, 1)) {
      return;
    }

    addToCart(product);
  };

  return (
    <section className="products-section">
      <div className="container">

        <div className="section-header">
          <div>
            <span className="section-tag">OUR COLLECTION</span>
            <h2>Trending Products</h2>
            <p>Discover products you'll love at amazing prices.</p>
          </div>

          <Link to="/products" className="view-all-btn">
            View All Products →
          </Link>
        </div>

        {loading ? (
          <p>Loading trending products...</p>
        ) : error ? (
          <p>{error}</p>
        ) : products.length === 0 ? (
          <p>No products available yet.</p>
        ) : (
          <div className="products-grid">

            {products.map((product) => {
              const wishlisted = isInWishlist(product.id);
              const stock = getAvailableStock(product);
              const outOfStock = isOutOfStock(product);
              const canAdd = canAddToCart(product, 1);

              return (
                <div className="product-card" key={product.id}>

                  <div className="product-image-wrapper">

                    {product.discount && (
                      <span className="discount-badge">
                        {product.discount}
                      </span>
                    )}

                    {outOfStock && (
                      <span className="discount-badge">
                        Out of Stock
                      </span>
                    )}

                    <button
                      type="button"
                      className={`wishlist-icon ${wishlisted ? 'active' : ''}`}
                      onClick={() => handleWishlist(product)}
                      aria-label={
                        wishlisted
                          ? 'Remove from wishlist'
                          : 'Add to wishlist'
                      }
                      title="Wishlist"
                    >
                      <Heart
                        size={21}
                        strokeWidth={2}
                        fill={wishlisted ? 'currentColor' : 'none'}
                      />
                    </button>

                    <Link to={`/product/${product.id}`}>
                      <img
                        src={product.image}
                        alt={product.name}
                        className="product-image"
                      />
                    </Link>

                  </div>

                  <div className="product-info">

                    <span className="product-category">
                      {product.category}
                    </span>

                    <Link
                      to={`/product/${product.id}`}
                      className="product-title"
                    >
                      {product.name}
                    </Link>

                    <div className="product-rating">
                      <span className="rating-star">★</span>
                      <span>{product.rating || 0}</span>
                      <span className="rating-text">
                        (Customer rating)
                      </span>
                    </div>

                    <div className="product-price">
                      <span className="current-price">
                        ₹{Number(product.price).toLocaleString('en-IN')}
                      </span>

                      {product.oldPrice && (
                        <span className="old-price">
                          ₹{Number(product.oldPrice).toLocaleString('en-IN')}
                        </span>
                      )}
                    </div>

                    {!outOfStock && stock <= 5 && (
                      <p className="product-stock-warning">
                        Only {stock} left in stock!
                      </p>
                    )}

                    {!outOfStock && stock > 5 && (
                      <p className="product-stock-available">
                        In Stock
                      </p>
                    )}

                    <button
                      type="button"
                      className="add-to-cart-btn"
                      onClick={() => handleAddToCart(product)}
                      disabled={!canAdd}
                    >
                      <ShoppingCart size={18} />

                      <span>
                        {outOfStock ? 'Out of Stock' : 'Add to Cart'}
                      </span>
                    </button>

                  </div>
                </div>
              );
            })}

          </div>
        )}

      </div>
    </section>
  );
}

export default Products;