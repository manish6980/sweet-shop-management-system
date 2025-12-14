import React from "react";
import api from "../api/axios";
import { getUserFromToken } from "../utils/useAuth";
import { addToCart } from "../utils/cart";

const SweetsGrid = ({ sweets, onRefresh }) => {
  const user = getUserFromToken();
  const isAdmin = user?.role === "admin";

  const handlePurchase = async (sweet) => {
    try {
      
      await api.post(`/sweets/${sweet._id}/purchase`, {
        quantity: 1,
      });

     
      addToCart({ ...sweet, quantity: 1 });

      
      if (onRefresh) onRefresh();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Purchase failed");
    }
  };

  return (
    <div style={styles.grid}>
      {sweets.map((sweet) => (
        <div key={sweet._id} style={styles.card}>
          <h3 style={styles.name}>{sweet.name}</h3>

          <p style={styles.text}>
            <strong>Category:</strong> {sweet.category}
          </p>

          <p style={styles.text}>
            <strong>Price:</strong> ₹{sweet.price}
          </p>

          <p
            style={{
              ...styles.text,
              color: sweet.quantity > 0 ? "#2E7D32" : "#C62828",
            }}
          >
            <strong>Stock:</strong> {sweet.quantity}
          </p>

          {!isAdmin && (
            <button
              style={{
                ...styles.primaryBtn,
                opacity: sweet.quantity === 0 ? 0.5 : 1,
              }}
              disabled={sweet.quantity === 0}
              onClick={() => handlePurchase(sweet)}
            >
              Purchase
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

const styles = {
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },
  card: {
    backgroundColor: "#FFF8E1",
    borderRadius: "12px",
    padding: "18px",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
  },
  name: { color: "#5D4037" },
  text: { color: "#7a5c4b", fontSize: "20px" },
  primaryBtn: {
    marginTop: "10px",
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#D35400",
    color: "#FFF8E1",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default SweetsGrid;
