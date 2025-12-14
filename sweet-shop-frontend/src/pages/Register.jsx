import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthSplitLayout from "../components/AuthSplitLayout";
import Lottie from "lottie-react";
import loginAnimation from "../assets/loginAnimation.json";
import api from "../api/axios";

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError("All fields are required");
      return;
    }

    try {
      setLoading(true);

      await api.post("/auth/register", {
        name,
        email,
        password,
      });

      alert("Registration successful! Please login.");
      navigate("/"); // redirect to login
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthSplitLayout
      left={
        <div style={styles.formBox}>
          <h2 style={styles.title}>REGISTER</h2>

          <form onSubmit={handleRegister}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>* Name</label>
              <input
                type="text"
                style={styles.input}
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>* Email</label>
              <input
                type="email"
                style={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>* Password</label>
              <input
                type="password"
                style={styles.input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && (
              <p style={{ color: "red", marginTop: "10px" }}>{error}</p>
            )}

            <div style={styles.bottomRow}>
              <Link to="/" style={styles.link}>
                Already have an account? Login
              </Link>

              <button type="submit" style={styles.button} disabled={loading}>
                {loading ? "REGISTERING..." : "REGISTER"}
              </button>
            </div>
          </form>
        </div>
      }
      right={
        <div style={styles.animationBox}>
          <Lottie
            animationData={loginAnimation}
            loop
            style={{ width: "85%", maxWidth: "420px" }}
          />
        </div>
      }
    />
  );
};

/* 🔒 STYLES UNCHANGED */
const styles = {
  formBox: { width: "100%", maxWidth: "420px" },
  title: { fontSize: "36px", marginBottom: "48px", color: "#5D4037" },
  inputGroup: { marginBottom: "28px" },
  label: { fontSize: "17px", color: "#5D4037" },
  input: {
    width: "100%",
    border: "none",
    borderBottom: "2px solid #D7B899",
    padding: "18px 8px",
    fontSize: "19px",
    outline: "none",
  },
  bottomRow: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "40px",
  },
  link: { fontSize: "15px", color: "#7a5c4b" },
  button: {
    padding: "12px 30px",
    borderRadius: "8px",
    border: "2px solid #D35400",
    backgroundColor: "transparent",
    color: "#D35400",
    cursor: "pointer",
  },
  animationBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
};

export default Register;
