import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// You should use your actual API endpoint here.
const apiClient = axios.create({
  baseURL: 'http://localhost:5000/api/admin', // Make sure this matches your backend URL
  withCredentials: true, // This is crucial for sending cookies
});

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formProduct, setFormProduct] = useState({ name: '', description: '', price: 0, category: '', image_url: '' });

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
  }, []);
  // Fetch all products from the backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await apiClient.get('/products');
        setProducts(res.data);
        setLoading(false);
      } catch (err) {
        setLoading(false);
        if (err.response && err.response.status === 401) {
          setError('Authorization denied. Please log in again.');
          localStorage.removeItem('adminToken');
          navigate('/admin');
        } else {
          setError('Failed to fetch products');
        }
        console.error('Failed to fetch products:', err.response ? err.response.data : err.message);
      }
    };
    fetchProducts();
  }, [navigate]);

  const handleLogout = async () => {
    localStorage.removeItem('adminToken');
    // delete apiClient.defaults.headers.common['Authorization'];
    navigate('/admin');
  };

  const handleAddProduct = () => {
    // You would navigate to a form to add a new product here
    setEditingProduct(null);
    setFormProduct({ name: '', description: '', price: 0, category: '', image_url: ''});
    setIsAdding(true);
    console.log('Add new product');
  };

  const handleEditProduct = (product) => {
    // Navigate to an edit form for the specific product
    setEditingProduct(product);
    setFormProduct(product);
    setIsAdding(true);
    console.log('Edit product with ID:', product);
  };

  const handleDeleteProduct = async (productId) => {
    try {
      await apiClient.delete(`/products/${productId}`);
      setProducts(products.filter(product => product._id !== productId));
      console.log('Product deleted successfully');
    } catch (err) {
      console.error('Failed to delete product:', err);
      setError('Failed to delete product.');
    }
  };
  const handleFormChange = (e) => {
    const { name, value } = e.target;
    const newValue = name === 'price' ? Number(value) : value;
    setFormProduct(prev => ({ ...prev, [name]: newValue }));
    // setFormProduct(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingProduct) {
        // Update existing product
        await apiClient.put(`/products/${editingProduct._id}`, formProduct);
        setProducts(products.map(p => p._id === editingProduct._id ? { ...p, ...formProduct } : p));
      } else {
        // Add new product
         const newProductId = 'prod_' + Date.now() + Math.random().toString(36).substring(2, 8);
        const newProductWithId = { ...formProduct, product_id: newProductId };
        const res = await apiClient.post('/products', newProductWithId);
        setProducts([...products, res.data]);
      }
      setIsAdding(false);
      setEditingProduct(null);
      setFormProduct({ name: '', description: '', price: 0, category: '', image_url: ''});
    } catch (err) {
      console.error('Failed to save product:', err);
      setError('Failed to save product.');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
        <p className="text-xl font-medium text-gray-700">Loading products...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
        <p className="text-xl font-medium text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="outer-admin-login flex flex-col min-h-screen bg-gray-100 p-8 font-sans">
      <div className="w-full max-w-6xl mx-auto bg-white rounded-xl shadow-2xl p-8">
        <div className="outer-admin-logout flex justify-between items-center mb-6">
          <h2 className="text-4xl font-extrabold text-gray-900">Admin Dashboard</h2>
          <button
            onClick={handleLogout}
            className="admin-logout px-6 py-3 bg-red-600 text-white font-bold rounded-full shadow-lg hover:bg-red-700 transition duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-opacity-50"
          >
            Logout
          </button>
        </div>
        {isAdding ? (
          <div className="p-6 bg-gray-50 rounded-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
            <form onSubmit={handleSubmit} className="additem-form space-y-4">
              <input
                type="text"
                name="name"
                value={formProduct.name}
                onChange={handleFormChange}
                placeholder="Product Name"
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
              <textarea
                name="description"
                value={formProduct.description}
                onChange={handleFormChange}
                placeholder="Description"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
              <input
                type="number"
                name="price"
                value={formProduct.price}
                onChange={handleFormChange}
                placeholder="Price"
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
              <input
                type="text"
                name="category"
                value={formProduct.category}
                onChange={handleFormChange}
                placeholder="Category"
                required
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
              <input
                type="text"
                name="image_url"
                value={formProduct.images}
                onChange={handleFormChange}
                placeholder="Image URL"
                className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              />
              <div className="flex space-x-4">
                <button
                  type="submit"
                  className="admin-save px-6 py-3 bg-indigo-600 text-white font-bold rounded-full shadow-lg hover:bg-indigo-700 transition duration-200"
                >
                  Save Product
                </button>
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="admin-cancel px-6 py-3 bg-gray-400 text-white font-bold rounded-full shadow-lg hover:bg-gray-500 transition duration-200"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        ) : (
          <>
            <div className="flex justify-end mb-6">
              <button
                onClick={handleAddProduct}
                className="admin-add-item add-items px-6 py-3 bg-blue-600 text-white font-bold rounded-full shadow-lg hover:bg-blue-700 transition duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
              >
                Add New Product
              </button>
            </div>
            <div className="overflow-x-auto rounded-lg shadow-md">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="heading-row bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="item-lists divide-y divide-gray-200">
                  {products.map((product) => (
                    <tr key={product._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.category}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{product.currency}{product.price.toFixed(2)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button
                          onClick={() => handleEditProduct(product)}
                          className="edit-dlt-btn edit-btn text-indigo-600 mr-4"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(product._id)}
                          className="edit-dlt-btn dlt-btn text-red-600 hover:text-red-900"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
