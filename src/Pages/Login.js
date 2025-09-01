import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../apiClient";
import "../CSS/Style.css";
import { useCart } from "../Context/CartContext";

const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    const { addToCart } = useCart(); 

    // Check if redirected from pendingAddToCart
    useEffect(() => {
        const pending = localStorage.getItem("pendingAddToCart");
        if (pending) {
            console.log("Pending item found:", JSON.parse(pending));
        }
    }, []);

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const res = await apiClient.post("/auth/login", { email, password });
            alert("Login successful!");
            if (res.status === 200) {
                const pendingProduct = localStorage.getItem("pendingAddToCart");
                if (pendingProduct) {
                    const product = JSON.parse(pendingProduct);
                    console.log("Pending item found:", product);
                    // await apiClient.post("/cart/add", { productId: product.productId, quantity: 1 });
                    await addToCart(product);
                    localStorage.removeItem("pendingAddToCart");
                }
                navigate("/"); // redirect to home
            }
        } catch (err) {
            console.error(err);
            alert(err.response?.data?.message || "Login failed");
        }
    };

    return (
        <div className="login-bg">
            <div className="auth-container">
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit">Login</button>
            </form>
            <p>
                Don't have an account? <a href="/register">Register here</a>
            </p>
        </div>
        </div>
        
    );
};

export default Login;
