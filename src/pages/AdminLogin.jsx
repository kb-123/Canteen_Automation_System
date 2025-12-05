import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const AdminLogin = () => {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const { username, password } = credentials;

    // Simple hardcoded login check
    if (username === "Krati" && password === "Krati123") {
      localStorage.setItem("isAdmin", true);
      navigate("/admin");
    } else {
      setError("Invalid credentials. Please try again.");
    }
  };

  return (
    <motion.div
      className="auth-container "
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="auth-left">
        <h1 className="text-center">Welcome Admin!</h1>
        <h4>Login to your account</h4>
        <form>
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={credentials.username}
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={credentials.password}
            onChange={handleChange}
          />
          {error && <h3 className="text-danger text-center">{error}</h3>}
          <button type="submit" className="mt-md-4" onClick={handleLogin}>
            Login
          </button>
        </form>
      </div>
      <div className="auth-right"></div>
    </motion.div>
  );
};

export default AdminLogin;
