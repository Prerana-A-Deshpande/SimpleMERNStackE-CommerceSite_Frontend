

import React, { useEffect, useState } from "react";
import ProductCard from "../Components/ProductCard";
import apiClient from "../apiClient";
import "../CSS/Style.css";

const Home = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await apiClient.get("/products");
        setProducts(res.data.products);
        setFilteredProducts(res.data.products); // show all initially
      } catch (err) {
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  // Normalize category names to handle variations in DB
  const normalizeCategory = (cat) => {
    if (!cat) return "";
    const c = cat.toLowerCase();
    if (c === "menswear" || c === "menwear") return "menswear";
    if (c === "womenswear" || c === "womenwear") return "womenswear";
    if (c === "kidswear" || c === "kidwear") return "kidswear";
    if (c === "electronics") return "electronics";
    return "miscellaneous";
  };

  const handleFilter = (category) => {
    setActiveCategory(category);
    if (category === "all") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(
        products.filter(
          (product) => normalizeCategory(product.category) === category
        )
      );
    }
  };

  return (
    <div className="container-home-page">
      <div className="navigate-links">
        <div
          className={`img-links ${activeCategory === "all" ? "active" : ""}`}
          onClick={() => handleFilter("all")}
        >
          <div><img src="/images/home.png" alt="" /></div>
          <span>Home</span>
        </div>

        <div
          className={`img-links ${activeCategory === "menswear" ? "active" : ""}`}
          onClick={() => handleFilter("menswear")}
        >
          <div><img src="/images/jacket.png" alt="" /></div>
          <span>MensWear</span>
        </div>

        <div
          className={`img-links ${activeCategory === "womenswear" ? "active" : ""}`}
          onClick={() => handleFilter("womenswear")}
        >
          <div><img src="/images/figure.png" alt="" /></div>
          <span>WomensWear</span>
        </div>

        <div
          className={`img-links ${activeCategory === "kidswear" ? "active" : ""}`}
          onClick={() => handleFilter("kidswear")}
        >
          <div><img src="/images/people.png" alt="" /></div>
          <span>KidsWear</span>
        </div>

        <div
          className={`img-links ${activeCategory === "electronics" ? "active" : ""}`}
          onClick={() => handleFilter("electronics")}
        >
          <div><img src="/images/electronic.png" alt="" /></div>
          <span>Electronics</span>
        </div>

        <div
          className={`img-links ${activeCategory === "miscellaneous" ? "active" : ""}`}
          onClick={() => handleFilter("miscellaneous")}
        >
          <div><img src="/images/rgb.png" alt="" /></div>
          <span>Miscellaneous</span>
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.product_id} product={product} />
          ))
        ) : (
          <p>No products found in this category.</p>
        )}
      </div>
    </div>
  );
};

export default Home;
