import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../Context/CartContext";
import apiClient from "../apiClient";
import "../CSS/Style.css"

const ProductCard = ({ product }) => {
    const navigate = useNavigate();
    const { addToCart } = useCart();
    if (!product) return <p>Product not found</p>;

    const handleAddToCart = async () => {
        try {
            await apiClient.get("/auth/check");
            await addToCart(product);
            alert(`${product.name} added to cart!`);
            navigate("/cart");
        } catch {
            localStorage.setItem("pendingAddToCart", JSON.stringify(product));
            localStorage.setItem("previousPage", window.location.pathname);
            navigate("/login");
        }
    };

    return (
        <div className="product-card">
            <div className="product-card-img">
                <img src={product.images} alt={product.name} />
            </div>
            <div className="product-card-info">
                <h3>{product.name}</h3>
                <p className="product-details-brand">Brand: {product.brand}</p>
                <p>Price: {product.currency}{product.price}</p>

                {/* Rating */}
                <div className="product-card-rating">
                    <span>{product.attributes?.rating}</span>
                    <img
                        src={
                            product.attributes?.rating >= 4.5
                                ? "/images/5stars.png"
                                : product.attributes?.rating >= 4
                                    ? "/images/4.5stars.png"
                                    : product.attributes?.rating >= 3.5
                                        ? "/images/4stars.png"
                                        : product.attributes?.rating >= 3
                                            ? "/images/3.5stars.png"
                                            : "/images/3stars.png"
                        }
                        alt={`${product.attributes?.rating} stars`}
                    />
                </div>

                <button onClick={() => handleAddToCart(product)}>Add to Cart</button>
            </div>
        </div>
    );
};

export default ProductCard;
