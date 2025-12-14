import React, { useState } from "react";
import api from "../api/axios";

const SweetsSearch = ({ onResults }) => {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();

    try {
      const response = await api.get("/sweets/search", {
        params: {
          name,
          category,
          minPrice,
          maxPrice
        }
      });

      onResults(response.data);
    } catch (error) {
      alert("Search failed");
    }
  };

  return (
    <form onSubmit={handleSearch} style={styles.form}>
      <input
        placeholder="Search sweet name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={styles.input}
      />

      <input
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={styles.input}
      />

      <input
        placeholder="Min Price"
        type="number"
        value={minPrice}
        onChange={(e) => setMinPrice(e.target.value)}
        style={styles.input}
      />

      <input
        placeholder="Max Price"
        type="number"
        value={maxPrice}
        onChange={(e) => setMaxPrice(e.target.value)}
        style={styles.input}
      />

      <button type="submit" style={styles.button}>
        Search
      </button>
    </form>
  );
};

const styles = {
  form: {
    display: "flex",
    gap: "12px",
    marginBottom: "20px",
    flexWrap: "wrap"
  },
  input: {
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    minWidth: "160px"
  },
  button: {
    padding: "10px 16px",
    backgroundColor: "#D35400",
    color: "#FFF8E1",
    border: "none",
    borderRadius: "6px",
    fontWeight: "600",
    cursor: "pointer"
  }
};

export default SweetsSearch;
