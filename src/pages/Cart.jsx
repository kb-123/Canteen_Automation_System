import React, { useContext, useState } from "react";
import { CartContext } from "../store/CartContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";

const Cart = () => {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);
  const [OrderTotal, setOrderTotal] = useState(0);
  const [orderId, setOrderId] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const navigate = useNavigate();

  const placeOrder = () => {
    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    const existingOrders = JSON.parse(localStorage.getItem("orders")) || [];
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    const newOrder = {
      items: cart,
      total: total,
    };

    existingOrders.push(newOrder);
    localStorage.setItem("orders", JSON.stringify(existingOrders));

    setOrderTotal(total);
    setOrderId(existingOrders.length);
    setShowModal(true);
    clearCart();
  };

  const handleModalClose = () => {
    setShowModal(false);
  };

  return (
    <>
      <Navbar></Navbar>
      <motion.div
        className="appcontainer mt-4 p-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <h1 className="text-center text-decoration-underline mb-5">
          Your Cart
        </h1>
        {cart.length === 0 ? (
          <div>
            <h1 className="text-center">Your cart is empty.</h1>
            <button
              className="btn btn-warning gotoMenu"
              onClick={() => navigate("/menu")}
            >
              <h3>Add Food Items</h3>
            </button>
          </div>
        ) : (
          <div>
            {cart.map((item, index) => (
              <div key={index} className="mb-4  ">
                <div className="cartitems">
                  <img
                    src={item.img || "https://via.placeholder.com/270"} // Default Image if None
                    className="card-img-top"
                    alt={item.name}
                    style={{ objectFit: "cover" }}
                  />
                  <div className="card-body">
                    <h5 className="card-title">{item.name}</h5>
                    <p className="card-text">₹{item.price}</p>
                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => removeFromCart(index)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <h1 className="text-center text-decoration-underline mb-3">
              Pricing Details
            </h1>
            <h2 className="mt-5 mb-5 bg-white text-black p-4 text-center">
              Total Items : {cart.length} <br />
              Total Price : ₹{cart.reduce((sum, item) => sum + item.price, 0)}
            </h2>
            <div className="text-center">
              <button
                className="btn btn-success m-2 navigationbtn"
                onClick={placeOrder}
              >
                <h4>Place Order</h4>
              </button>
              <button
                className="btn btn-primary m-2 navigationbtn"
                onClick={() => navigate("/home")}
              >
                <h4>Back to Home</h4>
              </button>
              <button
                className="btn btn-secondary m-2 navigationbtn"
                onClick={() => navigate("/menu")}
              >
                <h4>Continue Shopping</h4>
              </button>
              <button
                className="btn btn-warning m-2 navigationbtn"
                onClick={() => navigate("/orders")}
              >
                <h4>View Orders</h4>
              </button>
            </div>
          </div>
        )}
        {showModal && (
          <div
            className="modal fade show d-block"
            tabIndex="-1"
            role="dialog"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          >
            <div className="modal-dialog modal-dialog-centered" role="document">
              <div className="modal-content text-center">
                <div className="modal-header bg-success text-white justify-content-center">
                  <h2 className="modal-title">✅ Order Confirmed</h2>
                </div>
                <div className="modal-body mt-4" onClick={handleModalClose}>
                  <h2 className="mb-3">Thank you for placing your order.</h2>
                  <h4 className="mt-5">Order ID: #{orderId}</h4>
                  <h4>Total Amount: ₹{OrderTotal}</h4>
                </div>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </>
  );
};

export default Cart;
