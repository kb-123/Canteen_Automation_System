import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import "../css/CustomerAuth.css";

const CustomerLogin = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (username && password) {
      alert("Login successful!");
      navigate("/home");
    } else {
      alert("Please enter both username and password.");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-left">
        <h1 className="text-center">Welcome Back!</h1>
        <h4>Login to your account</h4>

        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit">Login</button>{" "}
          <p className="switch-text mt-3">
            Don't have an account? <Link to="/signup">Sign up</Link> <br />
            Login as Admin? <Link to="/adminlogin">Log in</Link>
          </p>
        </form>
      </div>
      <div className="auth-right"></div>
    </div>
  );
};

export default CustomerLogin;
