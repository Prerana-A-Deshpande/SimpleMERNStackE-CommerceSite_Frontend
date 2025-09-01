import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import apiClient from "../apiClient";
import "../CSS/Style.css";

const ProductDetailsFull = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await apiClient.get(`/products/${productId}`);
        setProduct(res.data.product);
      } catch (err) {
        console.error("Failed to fetch product details:", err);
      }
    };
    fetchProduct();
  }, [productId]);

  if (!product) return <p>Loading...</p>;

  return (
    <div className="container product-details-page">
      <button onClick={() => navigate(-1)}>Back</button>
      <h2>{product.name}</h2>
      <p>Brand: {product.brand}</p>
      <p>Price: {product.currency}{product.price}</p>
      <div className="product-details-img">
        <img src={product.images} alt={product.name} />
      </div>
      <div className="product-details-attributes">
        {product.attributes && Object.entries(product.attributes).map(([key, value]) => (
          <p key={key}>{key}: {value}</p>
        ))}
      </div>
      <p>Description: {product.description}</p>
      <p>Ratings: {product.ratings}</p>
      {/* Add any other fields */}
    </div>
  );
};

export default ProductDetailsFull;
