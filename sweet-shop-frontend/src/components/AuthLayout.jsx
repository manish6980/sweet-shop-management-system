import React from "react";
import Lottie from "lottie-react";
import loginAnimation from "../assets/loginAnimation.json";

const AuthLayout = ({ children, animationSide = "left" }) => {
  const isLeft = animationSide === "left";

  return (
    <div style={styles.wrapper}>
      {isLeft && <AnimationSection />}
      <FormSection>{children}</FormSection>
      {!isLeft && <AnimationSection />}
    </div>
  );
};

const AnimationSection = () => (
  <div style={styles.animationSection}>
    <div style={styles.brand}>
  <h1 style={styles.brandName}>Zest</h1>
  <p style={styles.brandTagline}>The Essence of Mithai.</p>
</div>

    <Lottie
      animationData={loginAnimation}
      loop
      style={{ width: "85%", maxWidth: "520px" }}
    />
  </div>
);

const FormSection = ({ children }) => (
  <div style={styles.formSection}>
    <div style={styles.formBox}>{children}</div>
  </div>
);

const styles = {
    brand: {
  textAlign: "center",
  marginBottom: "30px"
},
brandName: {
  fontSize: "36px",
  fontWeight: "700",
  color: "#5D4037",
  marginBottom: "4px"
},
brandTagline: {
  fontSize: "14px",
  color: "#7a5c4b"
},
  wrapper: {
  display: "flex",
  width: "100vw",
  height: "100vh",
  backgroundColor: "#FFF8E1"
},
  animationSection: {
  width: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#FFF8E1" 
},
  formSection: {
  width: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#FFF8E1" 
},

  formBox: {
    width: "100%",
    maxWidth: "360px"
  }
};

export default AuthLayout;
