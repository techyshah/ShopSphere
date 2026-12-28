
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/home/Footer';
import API from '../services/api';
import './ProductsPage.css';

function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [sort, setSort] = useState('default');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch products from MongoDB through Express API
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await API.get('/products');
        setProducts(response.data);
        setError('');
      } catch (err) {
        console.error('Error fetching products:', err);
        setError('Unable to load products. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Search and category filtering
  const filteredProducts = products
    .filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === 'All' || product.category === category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sort === 'low-high') return a.price - b.price;
      if (sort === 'high-low') return b.price - a.price;

      return new Date(b.createdAt) - new Date(a.createdAt);
    });

  return (
    <>
      <Navbar />

      <main className="products-page">
        <div className="products-page-heading">
          <span>EXPLORE OUR COLLECTION</span>
          <h1>All Products</h1>
          <p>Find your favourite products at amazing prices.</p>
        </div>

        <div className="products-controls">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="All">All Categories</option>
            {[...new Set(products.map((product) => product.category))]
              .map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Default Sorting</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>

        {loading ? (
          <p className="products-count">Loading products...</p>
        ) : error ? (
          <div className="no-products">
            <h2>Something went wrong</h2>
            <p>{error}</p>
          </div>
        ) : (
          <>
            <p className="products-count">
              Showing {filteredProducts.length} products
            </p>

            <div className="products-page-grid">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <div className="listing-product-card" key={product._id}>
                    <Link to={`/product/${product._id}`}>
                      <img src={product.image} alt={product.name} />
                    </Link>

                    <div className="listing-product-info">
                      <span>{product.category}</span>

                      <h3>
                        <Link to={`/product/${product._id}`}>
                          {product.name}
                        </Link>
                      </h3>

                      <p>⭐ {product.rating}</p>

                      <div className="listing-product-price">
                        <strong>
                          ₹{product.price.toLocaleString('en-IN')}
                        </strong>
                      </div>

                      <Link
                        to={`/product/${product._id}`}
                        className="view-product-btn"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                ))
              ) : (
                <div className="no-products">
                  <h2>No products found</h2>
                  <p>Try another search or category.</p>
                </div>
              )}
            </div>
          </>
        )}
      </main>

      <Footer />
    </>
  );
}

export default ProductsPage;
