import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import apiClient from "../apiClient";
import "../CSS/Style.css"

const ProductDetails = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await apiClient.get(`/products/${productId}`);
        setProduct(res.data.product);
      } catch (err) {
        console.error(err);
      }
    };
    fetchProduct();
  }, [productId]);

  const handleAddToCart = async () => {
    try {
      const res = await apiClient.get("/auth/check");
      if (res.status === 200) {
        // logged in → add directly
        await addToCart(product);
        alert(`${product.name} added to cart!`);
        navigate("/cart");
      }
    } catch {
      localStorage.setItem("pendingAddToCart", JSON.stringify(product));
      localStorage.setItem("previousPage", window.location.pathname);
      navigate("/login");
    }
  };
  // const viewDetails = async () => {
  //   navigate(`/products/details/${productId}`);
  // };

  if (!product) return <p>Loading...</p>;

  return (
    <div className="container product-details-page">
      <div className="product-details-card">
        <div className="product-details-img">
          <img src={product.images} alt={product.name} />
        </div>
        <div className="product-details-info">
          <h2 className="product-details-name">{product.name}</h2>
          <p className="product-details-brand">Brand: {product.brand}</p>
          <p className="product-details-price">Price: {product.currency}{product.price}</p>
          <div className="product-details-attributes">
            {product.attributes && Object.entries(product.attributes).map(([key, value]) => (
              <p key={key}>{key}: {value}</p>
            ))}
          </div>
          <button onClick={handleAddToCart} className="btn-add-cart">Add to Cart</button>
          {/* <button onClick={viewDetails}  className="btn-view-details">View Details</button> */}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
