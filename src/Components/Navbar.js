
import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import { FaShoppingCart } from "react-icons/fa";
import apiClient from "../apiClient";

const Navbar = () => {
  const { cart } = useCart();
  const navigate = useNavigate();
  const location = useLocation();
  const showCart = location.pathname === "/cart";

  const handleLogout = async () => {
    try {
      await apiClient.post("/auth/logout");
      navigate("/");
    } catch (err) {
      console.error(err);
    }
  };
  // const isAdminPage = location.pathname.startsWith("/admin") && location.pathname !== "/";

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <div className="logo">
          <img src="/images/shopbag.png" alt="" /><Link to="/">Shopzy</Link>
        </div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/admin">Admin</Link></li>
        </ul>
      </div>

      <div className="navbar-right">
        {showCart && (
          <Link to="/cart" className="cart-link">
            <FaShoppingCart size={20} />
            <span className="cart-count">{cart?.length || 0}</span>
          </Link>
        )}
        <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
