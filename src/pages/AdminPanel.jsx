import React, { useState, useEffect, useContext } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { MenuContext } from "../store/MenuContext";

const AdminPanel = () => {
  const { menuItems, setMenuItems } = useContext(MenuContext);
  const [showModal, setShowModal] = useState(null);
  const [newItem, setNewItem] = useState({ name: "", price: "", img: null });
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [warning, setWarning] = useState("");
  const navigate = useNavigate();

  const saveToLocalStorage = (items) => {
    localStorage.setItem("menu", JSON.stringify(items));
    setMenuItems(items);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewItem((prev) => ({ ...prev, [name]: value }));
    setWarning("");
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewItem((prev) => ({ ...prev, img: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSearchItem = () => {
    const index = menuItems.findIndex(
      (item) => item.name.toLowerCase() === searchQuery.toLowerCase()
    );
    if (index === -1) {
      setWarning("Item not found!");
      return;
    }
    setSelectedIndex(index);
    setWarning("");
    setNewItem(menuItems[index]);
  };

  const handleAddItem = () => {
    if (!newItem.name || !newItem.price) {
      alert("Please fill all fields.");
      return;
    }

    const exists = menuItems.some(
      (item) => item.name.toLowerCase() === newItem.name.toLowerCase()
    );

    if (exists) {
      setWarning("Item already exists!");
      return;
    }

    const updatedMenu = [...menuItems, newItem];
    saveToLocalStorage(updatedMenu);
    setNewItem({ name: "", price: "", img: null });
    setShowModal(null);
  };

  const handleDeleteItem = () => {
    if (selectedIndex !== null) {
      const updatedMenu = menuItems.filter((_, idx) => idx !== selectedIndex);
      saveToLocalStorage(updatedMenu);
      handleModalClose();
    } else {
      setWarning("Please search and select an item to delete.");
    }
  };

  const handleModifyItem = () => {
    if (selectedIndex !== null) {
      const updatedMenu = [...menuItems];
      updatedMenu[selectedIndex] = newItem;
      saveToLocalStorage(updatedMenu);
      handleModalClose();
    } else {
      setWarning("Please search and select an item to modify.");
    }
  };

  const handleModalClose = () => {
    setShowModal(null);
    setNewItem({ name: "", price: "", img: null });
    setSearchQuery("");
    setSelectedIndex(null);
    setWarning("");
  };

  return (
    <motion.div
      className="appcontainer d-flex"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Sidebar */}
      <div
        className="sidebar p-4 shadow bg-light"
        style={{ minWidth: "250px" }}
      >
        <h2 className="mb-4 text-decoration-underline text-center">
          Admin Panel
        </h2>
        <img
          src={logo}
          alt="hi"
          style={{
            width: "100px",
            height: "100px",
            margin: "0px 0px 20px 56px",
          }}
        />
        <h3 className="text-center mb-3">Krati</h3>
        <button
          className="btn btn-primary w-100 mb-2 adminsidebar"
          onClick={() => setShowModal("add")}
        >
          ➕ Add Item
        </button>
        <button
          className="btn btn-danger w-100 mb-2 adminsidebar"
          onClick={() => setShowModal("delete")}
        >
          ❌ Delete Item
        </button>
        <button
          className="btn btn-warning w-100 mb-2 adminsidebar"
          onClick={() => setShowModal("modify")}
        >
          ✏️ Modify Item
        </button>
        <button
          className="btn btn-success w-100 adminsidebar"
          onClick={() => navigate("/orders")}
        >
          📋 View All Orders
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 p-4">
        <h1 className="text-decoration-underline mb-4 text-center">
          Existing Items
        </h1>
        <div className="row">
          {menuItems.length > 0 ? (
            menuItems.map((item, index) => (
              <div key={index} className="col-md-2 mb-4">
                <div className="card">
                  <img
                    src={item.img || "https://via.placeholder.com/270"}
                    className="card-img-top"
                    style={{ height: "250px", objectFit: "cover" }}
                    alt={item.name}
                  />
                  <div className="card-body text-center">
                    <h5>{item.name}</h5>
                    <p>₹{item.price}</p>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p>No items available.</p>
          )}
        </div>
      </div>

      {/* ======= Modal Common Form Fields ======= */}
      {(showModal === "add" || showModal === "modify") && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content p-4">
              <div className="modal-header">
                <h4 className="modal-title">
                  {showModal === "add" ? "Add New Item" : "Modify Item"}
                </h4>
                <button
                  className="btn-close"
                  onClick={handleModalClose}
                ></button>
              </div>
              <div className="modal-body">
                {showModal === "modify" && (
                  <div className="input-group mb-2">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Search item name"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button
                      className="btn btn-outline-secondary"
                      onClick={handleSearchItem}
                    >
                      🔍
                    </button>
                  </div>
                )}
                {warning && <div className="alert alert-danger">{warning}</div>}
                <input
                  type="text"
                  className="form-control mb-2"
                  name="name"
                  placeholder="Item Name"
                  value={newItem.name}
                  onChange={handleChange}
                />
                <input
                  type="number"
                  className="form-control mb-2"
                  name="price"
                  placeholder="Price"
                  value={newItem.price}
                  onChange={handleChange}
                />
                <input
                  type="file"
                  className="form-control mb-3"
                  accept="image/*"
                  onChange={handleImageChange}
                />
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={handleModalClose}
                >
                  Cancel
                </button>
                <button
                  className={`btn ${
                    showModal === "add" ? "btn-primary" : "btn-warning"
                  }`}
                  onClick={
                    showModal === "add" ? handleAddItem : handleModifyItem
                  }
                >
                  {showModal === "add" ? "Add Item" : "Save Changes"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ======= Delete Modal ======= */}
      {showModal === "delete" && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content p-4">
              <div className="modal-header">
                <h4 className="modal-title">Delete Item</h4>
                <button
                  className="btn-close"
                  onClick={handleModalClose}
                ></button>
              </div>
              <div className="modal-body">
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Enter item name to delete"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />

                {/* 🔍 Suggestions */}
                {searchQuery && (
                  <ul className="list-group mb-2">
                    {menuItems
                      .filter((item) =>
                        item.name
                          .toLowerCase()
                          .includes(searchQuery.toLowerCase())
                      )
                      .slice(0, 5)
                      .map((item, idx) => (
                        <li
                          key={idx}
                          className="list-group-item list-group-item-action"
                          style={{ cursor: "pointer" }}
                          onClick={() => {
                            setSearchQuery(item.name);
                            setWarning("");
                          }}
                        >
                          {item.name}
                        </li>
                      ))}
                  </ul>
                )}

                <button
                  className="btn btn-secondary mb-3"
                  onClick={handleSearchItem}
                >
                  Search 🔍
                </button>

                {warning && <div className="alert alert-danger">{warning}</div>}
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={handleModalClose}
                >
                  Cancel
                </button>
                <button className="btn btn-danger" onClick={handleDeleteItem}>
                  Delete Item
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default AdminPanel;
