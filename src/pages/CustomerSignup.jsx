import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "../css/CustomerAuth.css";

const CustomerSignup = () => {
  const navigate = useNavigate();
  const handleSignup = (e) => {
    e.preventDefault();

    alert("You're signed up \nWelcome To Our Canteen!");
    navigate("/");
  };

  return (
    <div className="auth-container ">
      <div className="auth-left">
        <h1 className="text-center">Join Us!</h1>
        <h4>Create your account</h4>
        <form onSubmit={handleSignup}>
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">Sign Up</button>
          <p className="switch-text">
            Already have an account? <Link to="/">Login</Link>
          </p>
        </form>
      </div>
      <div className="auth-right"></div>
    </div>
  );
};

export default CustomerSignup;
