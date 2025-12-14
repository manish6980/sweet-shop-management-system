import React, { useEffect, useState, useRef } from "react";
import Navbar from "../components/Navbar";
import api from "../api/axios";

const AdminInventory = () => {
  const restockRefs = useRef({});

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [quantity, setQuantity] = useState("");
  const [sweets, setSweets] = useState([]);

  const categories = [
    "Milk Sweets",
    "Dry Fruit Sweets",
    "Bengali Sweets",
    "Festival Specials",
    "Traditional Sweets",
    "Halwa & Barfi",
    "Ladoo Varieties",
    "Chocolate Sweets",
    "Sugar Free",
    "Seasonal Specials",
  ];

  const fetchSweets = async () => {
    try {
      const res = await api.get("/sweets");
      setSweets(res.data);
    } catch {
      console.error("Failed to load sweets");
    }
  };

  useEffect(() => {
    fetchSweets();
  }, []);

  const handleAddSweet = async (e) => {
    e.preventDefault();
    try {
      await api.post("/sweets", {
        name,
        category,
        price,
        quantity,
      });
      setName("");
      setCategory("");
      setPrice("");
      setQuantity("");
      fetchSweets();
    } catch {
      alert("Failed to add sweet");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this sweet?")) return;
    try {
      await api.delete(`/sweets/${id}`);
      fetchSweets();
    } catch {
      alert("Delete failed");
    }
  };

  const handleRestock = async (id) => {
    const qty = Number(restockRefs.current[id]?.value);

    if (!qty || qty <= 0) {
      alert("Enter quantity to restock");
      return;
    }

    try {
      await api.post(`/sweets/${id}/restock`, { quantity: qty });
      restockRefs.current[id].value = "";
      fetchSweets();
    } catch {
      alert("Restock failed");
    }
  };

  return (
    <>
      <Navbar />

      <div style={styles.page}>
        {/* LEFT PANEL */}
        <div style={styles.left}>
          <h2 style={styles.heading}>Admin Inventory</h2>

          <form onSubmit={handleAddSweet} style={styles.form}>
            <label style={styles.label}>Sweet Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              style={styles.input}
              required
            />

            <label style={styles.label}>Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={styles.input}
              required
            >
              <option value="">Select Category</option>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>

            <label style={styles.label}>Price (₹)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              style={styles.input}
              required
            />

            <label style={styles.label}>Quantity</label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              style={styles.input}
              required
            />

            <button type="submit" style={styles.addBtn}>
              Add Sweet
            </button>
          </form>
        </div>

        {/* RIGHT PANEL */}
        <div style={styles.right}>
          <h3 style={styles.subHeading}>Current Inventory</h3>

          {sweets.length === 0 ? (
            <p>No sweets added yet</p>
          ) : (
            sweets.map((sweet) => (
              <div key={sweet._id} style={styles.card}>
                <div>
                  <strong style={styles.sweetName}>{sweet.name}</strong>
                  <div style={styles.meta}>{sweet.category}</div>
                </div>

                <div style={styles.meta}>₹{sweet.price}</div>

                <div style={styles.stock}>
                  Stock: <b>{sweet.quantity}</b>
                </div>

                <div style={styles.actions}>
                  <input
                    type="number"
                    placeholder="+ Qty"
                    ref={(el) => (restockRefs.current[sweet._id] = el)}
                    style={styles.restockInput}
                  />

                  <button
                    style={styles.restockIconBtn}
                    onClick={() => handleRestock(sweet._id)}
                    title="Restock"
                  >
                    🔄
                  </button>

                  <button
                    style={styles.deleteBtn}
                    onClick={() => handleDelete(sweet._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};


const styles = {
  restockIconBtn: {
    backgroundColor: "#F5CBA7",
    border: "none",
    borderRadius: "6px",
    padding: "6px 8px",
    cursor: "pointer",
    fontSize: "16px",
  },

  page: {
    display: "grid",
    gridTemplateColumns: "360px 1fr",
    gap: "28px",
    padding: "28px",
    backgroundColor: "#1e1e1e",
    minHeight: "100vh",
    width: "100vw",
    boxSizing: "border-box",
  },

  left: {
    backgroundColor: "#FFF8E1",
    padding: "26px",
    borderRadius: "18px",
    boxShadow: "0 10px 24px rgba(0,0,0,0.15)",
  },

  right: {
    backgroundColor: "#FFF8E1",
    padding: "26px",
    borderRadius: "18px",
    boxShadow: "0 10px 24px rgba(0,0,0,0.15)",
  },

  heading: {
    color: "#5D4037",
    marginBottom: "22px",
    fontSize: "26px",
    fontWeight: "800",
  },

  subHeading: {
    color: "#5D4037",
    marginBottom: "18px",
    fontSize: "22px",
    fontWeight: "700",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
  },
  sweetName: {
    fontSize: "17px",
    fontWeight: "700",
    color: "#5D4037",
  },

  meta: {
    fontSize: "14px",
    color: "#7a5c4b",
  },

  stock: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#2E7D32",
  },

  actions: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
  },

  restockInput: {
    width: "70px",
    padding: "6px",
    borderRadius: "6px",
    border: "1px solid #D7B899",
    fontSize: "14px",
  },

  input: {
    padding: "14px",
    borderRadius: "8px",
    border: "1.5px solid #D7B899",
    fontSize: "16px",
    color: "#5D4037",
    backgroundColor: "#FFF",
    outline: "none",
  },

  addBtn: {
    marginTop: "18px",
    padding: "14px",
    borderRadius: "10px",
    border: "none",
    backgroundColor: "#D35400",
    color: "#FFF8E1",
    fontWeight: "700",
    fontSize: "16px",
    cursor: "pointer",
  },

  card: {
    display: "grid",
    gridTemplateColumns: "2.5fr 1.5fr 1fr 1.2fr auto",
    alignItems: "center",

    backgroundColor: "#FFF3D6", 
    border: "1px solid #E6C9A8",

    padding: "18px 20px",
    borderRadius: "10px",
    marginBottom: "14px",

    color: "#5D4037", 
    fontSize: "16px",
    fontWeight: "500",
  },

  name: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#5D4037",
  },

  meta: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#5D4037",
  },
  label: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#5D4037",
    marginTop: "6px",
  },
  deleteBtn: {
    backgroundColor: "#B8432E",
    color: "#FFF",
    border: "none",
    padding: "8px 16px",
    borderRadius: "8px",
    fontSize: "14px",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default AdminInventory;

