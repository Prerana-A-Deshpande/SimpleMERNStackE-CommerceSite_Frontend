

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

// Create an instance for the API client
const apiClient = axios.create({
  baseURL: 'http://localhost:5000/api/admin', // Make sure this matches your backend URL
});

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const { email, password } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await apiClient.post('/login', formData);
      console.log('Login successful:', res.data.message);
      // Store the token in local storage
      localStorage.setItem('adminToken', res.data.token);
      navigate('/admin/dashboard');
    } catch (err) {
      const errorMessage = err.response?.data?.message || 'Login failed. Please check your credentials.';
      setError(errorMessage);
      console.error('Login failed:', err);
    }
  };

  return (
    <div className="outer-login flex items-center justify-center min-h-screen bg-gray-100 p-4 font-sans">
      <div className="auth-container w-full max-w-sm p-8 space-y-8 bg-white rounded-xl shadow-2xl">
        <h2 className="text-3xl font-extrabold text-center text-gray-900">Admin Login</h2>
        <form onSubmit={onSubmit} className="space-y-16 inner-login-input">
          <div>
            {/* <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label> */}
            <input
              id="email"
              name="email"
              type="email"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="admin@example.com"
              value={email}
              onChange={onChange}
            />
          </div>
          <div>
            {/* <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label> */}
            <input
              id="password"
              name="password"
              type="password"
              required
              className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              placeholder="Your password"
              value={password}
              onChange={onChange}
            />
          </div>
          {error && <p className="text-sm font-medium text-red-600 text-center">{error}</p>}
          <button
            type="submit"
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Sign in
          </button>
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
