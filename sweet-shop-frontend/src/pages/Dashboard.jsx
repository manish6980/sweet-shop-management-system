import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import SweetsGrid from "../components/SweetsGrid";
import api from "../api/axios";

const Dashboard = () => {
  const [sweets, setSweets] = useState([]);
  const [filteredSweets, setFilteredSweets] = useState([]);

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  // ✅ Fetch once
  useEffect(() => {
    const fetchSweets = async () => {
      try {
        const res = await api.get("/sweets");
        setSweets(res.data);
        setFilteredSweets(res.data);
      } catch {
        console.error("Failed to fetch sweets");
      }
    };
    fetchSweets();
  }, []);

  
  useEffect(() => {
    let result = sweets;

    if (search) {
      result = result.filter((s) =>
        s.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category) {
      result = result.filter((s) =>
        s.category.toLowerCase().includes(category.toLowerCase())
      );
    }

    if (minPrice) {
      result = result.filter((s) => s.price >= Number(minPrice));
    }

    if (maxPrice) {
      result = result.filter((s) => s.price <= Number(maxPrice));
    }

    setFilteredSweets(result);
  }, [search, category, minPrice, maxPrice, sweets]);

  return (
    <div style={styles.page}>
      <Navbar />

      <div style={styles.content}>
        {/* 🔍 SEARCH BAR */}
        <div style={styles.searchBar}>
          <input
            placeholder="Search sweet name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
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
        </div>

        {/* ✅ USE FILTERED SWEETS */}
        <SweetsGrid
          sweets={filteredSweets}
          onRefresh={() => {
            api.get("/sweets").then((res) => {
              setSweets(res.data);
              setFilteredSweets(res.data);
            });
          }}
        />
      </div>
    </div>
  );
};

const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#1e1e1e",
    width: "100vw",
  },
  content: {
    width: "100%",
    padding: "24px",
    boxSizing: "border-box",
  },
  searchBar: {
    display: "flex",
    gap: "14px",
    margin: "24px auto",
    backgroundColor: "#FFF8E1",
    padding: "18px",
    borderRadius: "14px",
    maxWidth: "1200px",
    width: "100%",
  },
  input: {
    flex: 1,
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #D7B899",
    fontSize: "15px",
  },
};

export default Dashboard;
