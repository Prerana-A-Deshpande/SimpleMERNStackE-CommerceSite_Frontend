import React from "react";
import "../CSS/Style.css"
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div className="container about-page">
      <div className="about-card">
        <h1 className="page-title">About Our E-Commerce Store</h1>
        <p className="about-text">
          Welcome to <strong>MyShop</strong>, your number one source for all things fashion and lifestyle. 
          We're dedicated to providing you the very best products with a focus on quality, customer service, and uniqueness.
        </p>
        <p className="about-text">
          Founded in 2025, <strong>MyShop</strong> has come a long way from its beginnings. 
          When we first started out, our passion for high-quality and stylish products drove us to start our own business.
        </p>
        <p className="about-text">
          We hope you enjoy our products as much as we enjoy offering them to you. 
          If you have any questions or comments, please don't hesitate to contact us.
        </p>
        <p className="about-text">
          <strong>Thank you for visiting MyShop!</strong>
          <p>Are you an Admin?</p> <Link to="/admin">Login here</Link>
        </p>
      </div>
    </div>
  );
};

export default About;
