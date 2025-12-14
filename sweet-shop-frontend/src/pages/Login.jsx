import React, { useState } from "react";
import { Link } from "react-router-dom";
import AuthSplitLayout from "../components/AuthSplitLayout";
import zestLogo from "../assets/zest-logo.png";
import api from "../api/axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isBtnHover, setIsBtnHover] = useState(false);
  const [isLinkHover, setIsLinkHover] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("/auth/login", {
        email,
        password
      });

      localStorage.setItem("token", response.data.token);
console.log("JWT stored:", response.data.token);


window.location.href = "/dashboard";

     
    } catch (error) {
      console.error(
        "Login failed:",
        error.response?.data || error.message
      );
    }
  };

  return (
    <AuthSplitLayout
      left={
        <div style={styles.logoBox}>
          <img
            src={zestLogo}
            alt="Zest Logo"
            style={styles.logoImage}
          />
        </div>
      }
      right={
        <div style={styles.formBox}>
          <h2 style={styles.title}>LOGIN</h2>

          <form onSubmit={handleLogin}>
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

            <div style={styles.bottomRow}>
              <Link
                to="/register"
                style={{
                  ...styles.link,
                  color: isLinkHover ? "#D35400" : "#7a5c4b",
                  textDecoration: isLinkHover ? "underline" : "none"
                }}
                onMouseEnter={() => setIsLinkHover(true)}
                onMouseLeave={() => setIsLinkHover(false)}
              >
                Not Registered Yet? Click Here to Register
              </Link>

              <button
                type="submit"
                style={{
                  ...styles.button,
                  backgroundColor: isBtnHover ? "#D35400" : "transparent",
                  color: isBtnHover ? "#FFF8E1" : "#D35400"
                }}
                onMouseEnter={() => setIsBtnHover(true)}
                onMouseLeave={() => setIsBtnHover(false)}
              >
                LOGIN
              </button>
            </div>
          </form>
        </div>
      }
    />
  );
};

const styles = {
  logoBox: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%"
  },
  logoImage: {
    width: "380px",
    maxWidth: "85%",
    height: "auto"
  },
  formBox: {
    width: "100%",
    maxWidth: "420px"
  },
  title: {
    fontSize: "36px",
    marginBottom: "48px",
    color: "#5D4037",
    letterSpacing: "1.5px"
  },
  inputGroup: {
    marginBottom: "28px"
  },
  label: {
    fontSize: "18px",
    fontWeight: "500",
    color: "#5D4037",
    marginBottom: "6px",
    lineHeight: "1.4"
  },
  input: {
    width: "100%",
    border: "none",
    borderBottom: "2px solid #D7B899",
    backgroundColor: "transparent",
    padding: "18px 8px",
    fontSize: "19px",
    outline: "none",
    color: "#5D4037"
  },
  bottomRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: "40px"
  },
  link: {
    fontSize: "13px",
    color: "#7a5c4b",
    textDecoration: "none",
    cursor: "pointer"
  },
  button: {
    padding: "12px 30px",
    fontSize: "15px",
    borderRadius: "8px",
    border: "2px solid #D35400",
    backgroundColor: "transparent",
    color: "#D35400",
    cursor: "pointer",
    fontWeight: "600"
  }
};

export default Login;
