
import { useEffect, useState } from 'react';
import {
  Pencil,
  Trash2,
  Plus,
  X,
  Search,
  Package,
  AlertTriangle,
  Ban,
  Boxes,
} from 'lucide-react';

import API from '../../services/api';
import './ProductManagement.css';

const initialForm = {
  name: '',
  description: '',
  price: '',
  category: '',
  image: '',
  brand: 'ShopSphere',
  stock: '',
  rating: '0',
};

function ProductManagement() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await API.get('/products');
      setProducts(response.data);
      setError('');
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load products.'
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const openAddForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setMessage('');
    setError('');
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setEditingId(product._id);

    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category,
      image: product.image,
      brand: product.brand || 'ShopSphere',
      stock: product.stock,
      rating: product.rating || 0,
    });

    setMessage('');
    setError('');
    setShowForm(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError('');
      setMessage('');

      const productData = {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock),
        rating: Number(form.rating),
      };

      if (editingId) {
        await API.put(`/products/${editingId}`, productData);
        setMessage('Product updated successfully!');
      } else {
        await API.post('/products', productData);
        setMessage('Product added successfully!');
      }

      setShowForm(false);
      setForm(initialForm);
      setEditingId(null);

      await fetchProducts();
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to save product.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this product?'
    );

    if (!confirmed) return;

    try {
      setError('');
      setMessage('');

      await API.delete(`/products/${id}`);

      setProducts((previous) =>
        previous.filter((product) => product._id !== id)
      );

      setMessage('Product deleted successfully!');
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to delete product.'
      );
    }
  };

  // Dashboard statistics
  const totalProducts = products.length;

  const totalStock = products.reduce(
    (total, product) => total + Number(product.stock || 0),
    0
  );

  const lowStockProducts = products.filter(
    (product) => product.stock > 0 && product.stock <= 5
  ).length;

  const outOfStockProducts = products.filter(
    (product) => product.stock === 0
  ).length;

  const categories = [
    'All',
    ...new Set(products.map((product) => product.category)),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      categoryFilter === 'All' ||
      product.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  // Stock status
  const getStockStatus = (stock) => {
    if (stock === 0) {
      return { label: 'Out of Stock', className: 'out' };
    }

    if (stock <= 5) {
      return { label: 'Low Stock', className: 'low' };
    }

    return { label: 'In Stock', className: 'in' };
  };

  return (
    <section className="product-management">

      <div className="pm-heading">
        <div>
          <h2>Product Management</h2>
          <p>Manage your store inventory and products.</p>
        </div>

        <button className="pm-add-btn" onClick={openAddForm}>
          <Plus size={18} />
          Add Product
        </button>
      </div>

      {message && <div className="pm-success">{message}</div>}
      {error && <div className="pm-error">{error}</div>}

      {/* Statistics */}
      <div className="pm-stats-grid">

        <div className="pm-stat-card">
          <div className="pm-stat-icon blue">
            <Package size={22} />
          </div>
          <div>
            <p>Total Products</p>
            <h3>{totalProducts}</h3>
          </div>
        </div>

        <div className="pm-stat-card">
          <div className="pm-stat-icon purple">
            <Boxes size={22} />
          </div>
          <div>
            <p>Total Inventory</p>
            <h3>{totalStock}</h3>
          </div>
        </div>

        <div className="pm-stat-card">
          <div className="pm-stat-icon orange">
            <AlertTriangle size={22} />
          </div>
          <div>
            <p>Low Stock</p>
            <h3>{lowStockProducts}</h3>
          </div>
        </div>

        <div className="pm-stat-card">
          <div className="pm-stat-icon red">
            <Ban size={22} />
          </div>
          <div>
            <p>Out of Stock</p>
            <h3>{outOfStockProducts}</h3>
          </div>
        </div>

      </div>

      {/* Add/Edit Form */}
      {showForm && (
        <form className="pm-form" onSubmit={handleSubmit}>
          <div className="pm-form-heading">
            <h3>{editingId ? 'Edit Product' : 'Add New Product'}</h3>

            <button
              type="button"
              className="pm-close-btn"
              onClick={() => setShowForm(false)}
            >
              <X size={20} />
            </button>
          </div>

          <div className="pm-form-grid">
            <input
              name="name"
              placeholder="Product name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              name="brand"
              placeholder="Brand"
              value={form.brand}
              onChange={handleChange}
              required
            />

            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              placeholder="Price"
              value={form.price}
              onChange={handleChange}
              required
            />

            <input
              name="category"
              placeholder="Category"
              value={form.category}
              onChange={handleChange}
              required
            />

            <input
              name="image"
              type="url"
              placeholder="Product image URL"
              value={form.image}
              onChange={handleChange}
              required
            />

            <input
              name="stock"
              type="number"
              min="0"
              placeholder="Stock quantity"
              value={form.stock}
              onChange={handleChange}
              required
            />

            <input
              name="rating"
              type="number"
              min="0"
              max="5"
              step="0.1"
              placeholder="Rating (0-5)"
              value={form.rating}
              onChange={handleChange}
            />
          </div>

          <textarea
            name="description"
            placeholder="Product description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <div className="pm-form-actions">
            <button
              type="button"
              className="pm-cancel-btn"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="pm-save-btn"
              disabled={saving}
            >
              {saving ? 'Saving...' : editingId ? 'Update Product' : 'Save Product'}
            </button>
          </div>
        </form>
      )}

      {/* Product Table */}
      {loading ? (
        <p>Loading products...</p>
      ) : (
        <>
          <div className="pm-filters">
            <div className="pm-search">
              <Search size={19} />

              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === 'All' ? 'All Categories' : category}
                </option>
              ))}
            </select>
          </div>

          <p className="pm-count">
            Showing {filteredProducts.length} of {products.length} products
          </p>

          {filteredProducts.length === 0 ? (
            <p className="pm-empty">No matching products found.</p>
          ) : (
            <div className="pm-table-wrapper">
              <table className="pm-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredProducts.map((product) => {
                    const stockStatus = getStockStatus(
                      Number(product.stock)
                    );

                    return (
                      <tr key={product._id}>
                        <td>
                          <div className="pm-product-info">
                            <img
                              src={product.image}
                              alt={product.name}
                            />
                            <span>{product.name}</span>
                          </div>
                        </td>

                        <td>{product.category}</td>

                        <td>
                          ₹{product.price.toLocaleString('en-IN')}
                        </td>

                        <td>{product.stock}</td>

                        <td>
                          <span className={`pm-stock-badge ${stockStatus.className}`}>
                            {stockStatus.label}
                          </span>
                        </td>

                        <td>
                          <div className="pm-actions">
                            <button
                              className="pm-edit-btn"
                              title="Edit product"
                              onClick={() => openEditForm(product)}
                            >
                              <Pencil size={17} />
                            </button>

                            <button
                              className="pm-delete-btn"
                              title="Delete product"
                              onClick={() => handleDelete(product._id)}
                            >
                              <Trash2 size={17} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default ProductManagement;