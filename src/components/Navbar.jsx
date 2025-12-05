import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { ThemeContext } from "../store/ThemeContext";
import logo from "../assets/logo.png";

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid navigationbar mx-5">
        <Link
          className="navbar-brand"
          style={{ color: "rgb(248, 134, 4)" }}
          to="/"
        >
          <img src={logo} alt="Logo" width="40" className="mx-3" />
          Smart canteen
        </Link>
        <div>
          <Link
            className="btn btn-outline-light m-3 navigationbar_btns"
            to="/home"
          >
            Home
          </Link>
          <Link
            className="btn btn-outline-light m-3 navigationbar_btns"
            to="/menu"
          >
            Menu
          </Link>
          <Link
            className="btn btn-outline-light m-3 navigationbar_btns"
            to="/cart"
          >
            Cart
          </Link>

          <Link className="btn btn-outline-light m-3 navigationbar_btns" to="/">
            Logout
          </Link>
        </div>
        <div>
          <button
            className="btn btn-outline-primary mx-2 "
            style={{
              width: "190px",
              fontSize: "22px",
              color: "black",
              background: "linear-gradient(to right, #f7b733, #fc4a1a)",
              border: "1px solid black",
            }}
            onClick={toggleTheme}
          >
            {theme === "dark" ? "☀ Light Mode" : "🌙 Dark Mode"}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
