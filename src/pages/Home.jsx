import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { ThemeContext } from "../store/ThemeContext";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

const Home = () => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <motion.div
        className={`container-fluid py-5 px-4 home-landing ${
          theme === "dark" ? "bg-dark text-dark" : "bg-light text-dark"
        }`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="hometext">
          <h1 className="display-4 fw-bold mb-3">
            <span> Welcome </span>to <br /> the world of
            <br />
            Tasty & Fresh Food.
          </h1>
          <p className="lead mb-4">
            Keep it easy with these simple but delicious recipes
            <br />
            from midday snacks to fuss-free dinners.
          </p>

          <button
            className="btn btn-outline-dark btn-lg"
            onClick={() => navigate("/menu")}
          >
            Explore Menu
          </button>
        </div>
      </motion.div>
    </>
  );
};

export default Home;
