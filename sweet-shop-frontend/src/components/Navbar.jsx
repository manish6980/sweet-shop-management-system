import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getUserFromToken } from "../utils/useAuth";
import zestLogo from "../assets/zest-logo.png";

const Navbar = () => {
  const navigate = useNavigate();
  const user = getUserFromToken();
  const isAdmin = user?.role === "admin";

  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCart = () => {
      const cart = JSON.parse(localStorage.getItem("cart")) || [];
      const total = cart.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(total);
    };

    updateCart(); 
    window.addEventListener("cartUpdated", updateCart);

    return () => {
      window.removeEventListener("cartUpdated", updateCart);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("cart");
    navigate("/");
  };

  return (
    <nav style={styles.nav}>
      {/* LEFT — LOGO */}
      <div style={styles.left}>
        <img src={zestLogo} alt="Zest Logo" style={styles.logoImg} />
        <span style={styles.logoText}>Zest</span>
      </div>

      {/* CENTER — WELCOME */}
      <div style={styles.center}>
        {isAdmin ? "Welcome, Admin!" : "Welcome to Zest "}
      </div>

      {/* RIGHT — LINKS */}
      <div style={styles.right}>
        <Link to="/dashboard" style={styles.link}>
          Dashboard
        </Link>

        {isAdmin && (
          <Link to="/admin/inventory" style={styles.link}>
            Inventory
          </Link>
        )}

        {!isAdmin && (
          <div style={styles.cart} onClick={() => navigate("/cart")}>
            🛒 <span>{cartCount}</span>
          </div>
        )}

        <button onClick={handleLogout} style={styles.logout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    height: "88px",
    display: "grid",
    gridTemplateColumns: "auto 1fr auto",
    alignItems: "center",
    padding: "0 36px",
    backgroundColor: "#FFF8E1",
    boxShadow: "0 6px 16px rgba(0,0,0,0.12)",
    boxSizing: "border-box",
  },

  left: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },

  logoImg: {
    height: "56px",
    width: "56px",
    objectFit: "contain",
  },

  logoText: {
    fontSize: "28px",
    fontWeight: "800",
    color: "#5D4037",
  },

  center: {
    textAlign: "center",
    fontSize: "20px",
    fontWeight: "700",
    color: "#D35400",
  },

  right: {
    display: "flex",
    alignItems: "center",
    gap: "26px",
  },

  link: {
    textDecoration: "none",
    color: "#5D4037",
    fontSize: "18px",
    fontWeight: "700",
  },

  cart: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#D35400",
    // color: "#D35400",
  cursor: "pointer"
  },

  logout: {
    padding: "10px 20px",
    borderRadius: "10px",
    border: "none",
    backgroundColor: "#D35400",
    color: "#FFF8E1",
    cursor: "pointer",
    fontWeight: "700",
    fontSize: "16px",
  },
};

export default Navbar;
