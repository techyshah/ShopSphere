
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/home/Footer';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import API from '../services/api';
import './ProductDetails.css';

function ProductDetails() {
  const { id } = useParams();

  const { addToCart, cart } = useCart();
  const { addToWishlist, isInWishlist } = useWishlist();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await API.get(`/products/${id}`);

        setProduct({
          ...response.data,
          id: response.data._id,
        });
      } catch (err) {
        console.error('Error fetching product:', err);
        setError('Product not found or unable to load.');
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="container">
          <h2>Loading product...</h2>
        </div>
        <Footer />
      </>
    );
  }

  if (error || !product) {
    return (
      <>
        <Navbar />
        <div className="container">
          <h2>Product Not Found</h2>
          <p>{error}</p>
          <Link to="/products">Back to Products</Link>
        </div>
        <Footer />
      </>
    );
  }

  const cartItem = cart.find(
    (item) => String(item.id || item._id) === String(product.id)
  );

  const quantityInCart = cartItem ? cartItem.quantity : 0;
  const remainingStock = Math.max(
    0,
    Number(product.stock || 0) - quantityInCart
  );

  const alreadyInWishlist = isInWishlist(product.id);

  const handleAddToCart = () => {
    if (remainingStock <= 0) {
      setMessage('Maximum available stock already reached.');
      return;
    }

    const added = addToCart(product);

    setMessage(
      added === false
        ? 'Unable to add this product.'
        : 'Product added to cart successfully!'
    );
  };

  return (
    <>
      <Navbar />

      <main className="product-details-page container">
        <div className="product-details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="product-details-info">
          <span className="product-category">
            {product.category}
          </span>

          <h1>{product.name}</h1>

          <p className="product-details-rating">
            ⭐ {product.rating} / 5
          </p>

          <div className="product-details-price">
            <strong>
              ₹{Number(product.price).toLocaleString('en-IN')}
            </strong>
          </div>

          <p className="product-description">
            {product.description}
          </p>

          <p>
            <strong>Brand:</strong> {product.brand}
          </p>

          <p>
            <strong>Available Stock:</strong> {product.stock}
          </p>

          <p>
            <strong>Remaining Stock:</strong> {remainingStock}
          </p>

          <div className="product-details-buttons">
            <button
              className="add-to-cart-btn"
              onClick={handleAddToCart}
              disabled={remainingStock <= 0}
            >
              {remainingStock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </button>

            <button
              className="add-to-wishlist-btn"
              onClick={() => addToWishlist(product)}
            >
              {alreadyInWishlist
                ? '♥ Added to Wishlist'
                : '♡ Add to Wishlist'}
            </button>
          </div>

          {message && <p>{message}</p>}

          <div className="delivery-info">
            <h3>Delivery Information</h3>
            <p>✓ Free delivery on eligible orders</p>
            <p>✓ Secure shopping experience</p>
            <p>✓ Easy returns on eligible products</p>
          </div>

          <Link to="/products" className="back-to-products">
            ← Back to Products
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default ProductDetails;