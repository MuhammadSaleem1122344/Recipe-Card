import React, { useState } from "react";
import { Card } from "react-bootstrap";

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value); // directly filters RecipeCard via App.js
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      onSearch(query);
    }
  };

  const clearSearch = () => {
    setQuery("");
    onSearch("");
  };

  return (
    <Card style={styles.card}>
      <Card.Body>
        <div style={styles.searchWrapper}>
          {/* Search Icon */}
          <span style={styles.icon}>🔍</span>

          {/* Input */}
          <input
            type="text"
            value={query}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Search recipes by name or ingredient..."
            style={styles.input}
          />

          {/* Clear Button */}
          {query && (
            <span style={styles.clearBtn} onClick={clearSearch}>
              ✖
            </span>
          )}
        </div>
      </Card.Body>
    </Card>
  );
}

/* ================= ULTRA ADVANCED UI ================= */

const styles = {
  card: {
    width: "100%",
    background: "rgba(255,255,255,0.06)",
    backdropFilter: "blur(25px)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: "25px",
    padding: "15px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
  },

  searchWrapper: {
    display: "flex",
    alignItems: "center",
    background: "rgba(255,255,255,0.08)",
    borderRadius: "50px",
    padding: "12px 18px",
    transition: "0.3s",
  },

  icon: {
    fontSize: "18px",
    marginRight: "12px",
    color: "#fff",
  },

  input: {
    flex: 1,
    background: "transparent",
    border: "none",
    outline: "none",
    color: "#fff",
    fontSize: "15px",
  },

  clearBtn: {
    cursor: "pointer",
    fontSize: "16px",
    color: "#ff4d4d",
    marginLeft: "10px",
  },
};

export default SearchBar;