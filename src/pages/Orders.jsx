import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const Orders = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem("orders")) || [];
    setOrders(savedOrders);
  }, []);

  const removeOrder = (indexToRemove) => {
    const input = confirm("Do you want to remove the order?");
    if (input) {
      const updatedOrders = orders.filter(
        (_, index) => index !== indexToRemove
      );
      setOrders(updatedOrders);
      localStorage.setItem("orders", JSON.stringify(updatedOrders));
    }
  };

  return (
    <motion.div
      className="appcontainer mt-4 shadow-lg p-5"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <h1 className="text-center text-decoration-underline mb-5">
        Your Orders
      </h1>

      <div className="row row-cols-4 gap-5">
        {orders.length === 0 ? (
          <h1>No orders placed yet.</h1>
        ) : (
          orders.map((order, index) => (
            <div
              key={index}
              className="col card p-3 ps-md-5 ordercart position-relative"
            >
              <i
                className="fa-solid fa-xmark text-danger position-absolute"
                style={{
                  top: "10px",
                  right: "10px",
                  cursor: "pointer",
                  fontSize: "2.5rem",
                }}
                onClick={() => removeOrder(index)}
                title="Remove Order"
              ></i>

              <h2 className="text-decoration-underline">
                Order ID - {index + 1}
              </h2>
              <ul>
                {order.items.map((item, idx) => (
                  <li key={idx}>
                    <h4>
                      {item.name} - ₹{item.price}
                    </h4>
                  </li>
                ))}
              </ul>
              <h3>Total: ₹{order.total}</h3>
            </div>
          ))
        )}
      </div>

      <div className="text-center mt-md-4">
        <button
          className="btn btn-success m-2 navigationbtn"
          onClick={() => navigate("/home")}
        >
          <h4>Back to Home</h4>
        </button>
        <button
          className="btn btn-primary m-2 navigationbtn"
          onClick={() => navigate("/menu")}
        >
          <h4>Continue Shopping</h4>
        </button>
        <button
          className="btn btn-secondary m-2 navigationbtn"
          onClick={() => navigate("/orders")}
        >
          <h4>View Orders</h4>
        </button>
        <button
          className="btn btn-warning m-2 navigationbtn"
          onClick={() => navigate("/cart")}
        >
          <h4>Go To Cart</h4>
        </button>
      </div>
    </motion.div>
  );
};

export default Orders;
