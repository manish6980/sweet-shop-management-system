import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { getCart, clearCart } from "../utils/cart";

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);


  const loadCart = () => {
    setCartItems(getCart());
  };

  useEffect(() => {
    loadCart(); 

    
    window.addEventListener("cartUpdated", loadCart);

    return () => {
      window.removeEventListener("cartUpdated", loadCart);
    };
  }, []);

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleClearCart = () => {
    clearCart(); 
    setCartItems([]);
  };

  return (
    <>
      <Navbar />

      <div style={styles.page}>
        <h2 style={styles.heading}>Your Cart</h2>

        {cartItems.length === 0 ? (
          <p style={styles.empty}>Your cart is empty</p>
        ) : (
          <div style={styles.container}>
            {/* LEFT */}
            <div style={styles.left}>
              {cartItems.map((item) => (
                <div key={item._id} style={styles.card}>
                  <div>
                    <strong>{item.name}</strong>
                    <div style={styles.meta}>
                      ₹{item.price} × {item.quantity}
                    </div>
                  </div>

                  <div style={styles.price}>₹{item.price * item.quantity}</div>
                </div>
              ))}
            </div>

            {/* RIGHT */}
            <div style={styles.right}>
              <h4 style={{ opacity: 0.7 }}>Total Amount</h4>
              <h1 style={{ margin: 0 }}>₹{totalAmount}</h1>

              <button style={styles.clearBtn} onClick={handleClearCart}>
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

// export default Cart;

const styles = {
  page: {
    minHeight: "100vh",
    width: "100vw",
    backgroundColor: "#1e1e1e",
    padding: "32px",
    boxSizing: "border-box",
  },

  heading: {
    color: "#D35400",
    marginBottom: "24px",
  },

  empty: {
    color: "#7a5c4b",
  },

  container: {
    display: "grid",
    gridTemplateColumns: "3fr 1.3fr", // better proportion
    gap: "40px",
    width: "100%",
  },

  left: {
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    width: "100%", 
    maxWidth: "100%", 
  },

  right: {
    backgroundColor: "#FFF8E1",
    padding: "28px",
    borderRadius: "16px",
    color: "#5D4037",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    position: "sticky",
    top: "110px", 
    height: "fit-content",
  },

  card: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#FFF8E1",
    padding: "20px 26px",
    borderRadius: "14px",
    color: "#5D4037",
    // width: "100%",
    boxShadow: "0 6px 14px rgba(0,0,0,0.15)",
  },

  meta: {
    fontSize: "14px",
    color: "#7a5c4b",
  },

  price: {
    fontWeight: "700",
  },

  clearBtn: {
    marginTop: "12px",
    backgroundColor: "#C0392B",
    color: "#FFF",
    border: "none",
    padding: "14px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "700",
    width: "100%",
  },
};

export default Cart;
