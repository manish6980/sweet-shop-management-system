import React from "react";
import logo from "../assets/zest-logo.png"; // adjust path if needed

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* LEFT: Logo + App Name */}
        <div style={{ ...styles.section, alignItems: "flex-start" }}>
          <img src={logo} alt="Zest Logo" style={styles.logo} />
          <h3 style={styles.brand}>Zest</h3>
          <p style={styles.tagline}>The Essence of Mithai</p>
        </div>

        {/* MIDDLE: Address */}
        <div style={styles.section}>
          <h4 style={styles.heading}>Address</h4>
          <p style={styles.text}>
            Hyderabad, Kukatpally <br />
            Telangana – 500085 <br />
            India
          </p>
        </div>

        {/* RIGHT: Owner Details */}
        <div style={styles.section}>
          <h4 style={styles.heading}>Owner</h4>
          <p style={styles.text}>
            Kannaiahgari Sai Manish <br />
            📞 9030462718
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div style={styles.bottom}>
        © {new Date().getFullYear()} Zest. All rights reserved.
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    background: "linear-gradient(135deg, #FFF3E0, #FFE0B2)",
    borderTop: "2px solid #E6C9A8",
    marginTop: "60px",
  },

  container: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    padding: "48px 64px", // ⬆ increased height
    color: "#4E342E",
  },

  section: {
    minWidth: "260px",
    marginBottom: "28px",
    display: "flex",
    flexDirection: "column",
  },

  /* 🔥 LOGO BIGGER */
  logo: {
    width: "100px", // ⬆ increased from 70px
    marginBottom: "14px",
  },

  /* 🔥 APP NAME BIGGER */
  brand: {
    margin: 0,
    fontSize: "32px", // ⬆ increased from 24px
    fontWeight: "900",
    letterSpacing: "1.2px",
  },

  /* TAGLINE */
  tagline: {
    fontSize: "18px", // ⬆ increased
    marginTop: "6px",
    opacity: 0.9,
  },

  /* HEADINGS */
  heading: {
    fontSize: "20px", // ⬆ increased
    fontWeight: "800",
    marginBottom: "12px",
  },

  /* BODY TEXT */
  text: {
    fontSize: "18px", // ⬆ increased
    lineHeight: "1.9", // ⬆ more vertical spacing
  },

  /* BOTTOM BAR */
  bottom: {
    textAlign: "center",
    padding: "20px", // ⬆ taller bottom bar
    fontSize: "15px",
    color: "#6D4C41",
    borderTop: "1px solid #E6C9A8",
    backgroundColor: "#FFF8E1",
  },
};

export default Footer;
