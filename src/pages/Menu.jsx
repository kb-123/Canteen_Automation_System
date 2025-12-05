import React, { useContext, useState } from "react";
import { CartContext } from "../store/CartContext";
import { ThemeContext } from "../store/ThemeContext";
import { MenuContext } from "../store/MenuContext";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

const Menu = () => {
  const { addToCart } = useContext(CartContext);
  const { theme } = useContext(ThemeContext);
  const { menuItems } = useContext(MenuContext);

  const [showModal, setShowModal] = useState(false);
  const [addedItem, setAddedItem] = useState(null);

  const handleAddToCart = (item) => {
    addToCart(item);
    setAddedItem(item);
    setShowModal(true);
    setTimeout(() => setShowModal(false), 1500); // Auto-hide after 1.5s
  };

  return (
    <>
      <Navbar />
      <motion.div
        className="appcontainer mt-4 p-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <h1 className="text-center mb-5 text-decoration-underline">Menu</h1>
        <div className="row">
          {menuItems.length > 0 ? (
            menuItems.map((item, index) => (
              <div key={index} className="col-md-2 mb-4 itemscart">
                <div className="card">
                  <img
                    src={item.img || "https://via.placeholder.com/270"}
                    className="card-img-top"
                    alt={item.name}
                    style={{ height: "270px", objectFit: "cover" }}
                  />
                  <div className="card-body text-center">
                    <h5 className="card-title">{item.name}</h5>
                    <p className="card-text">₹{item.price}</p>
                    <button
                      className="btn btn-success"
                      onClick={() => handleAddToCart(item)}
                    >
                      Add to Cart 🛒
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <h1 className="text-center">No items available.</h1>
          )}
        </div>
      </motion.div>

      {showModal && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
          tabIndex="-1"
        >
          <div className="modal-dialog modal-dialog-centered ">
            <div
              className="modal-content text-center p-4"
              style={{ height: "300px", width: "100%" }}
            >
              <div className="modal-body ">
                <h1 style={{ color: "green" }} className="mb-5">
                  ✅
                </h1>
                <h1>
                  {addedItem?.name} <br />
                  <span className="text-success">Added to Cart!</span>
                </h1>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Menu;
