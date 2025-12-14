import React from "react";

const AuthSplitLayout = ({ left, right }) => {
  return (
    <div style={styles.wrapper}>
      <div style={styles.left}>{left}</div>
      <div style={styles.right}>{right}</div>
    </div>
  );
};

const styles = {
  wrapper: {
    display: "flex",
    width: "100vw",
    height: "100vh",
    backgroundColor: "#FFF8E1" 
  },
  left: {
  width: "50%",
  display: "flex",
  alignItems: "center",
  justifyContent: "flex-end",   
  paddingRight: "80px"          
},

  right: {
    width: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center"
   
  }
};

export default AuthSplitLayout;
