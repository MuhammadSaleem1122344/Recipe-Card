import React from 'react';
import { Container } from "react-bootstrap";
import SearchBar from "./components/SearchBar";
import RecipeCard from "./components/RecipeCard";

function App() {
  const [searchQuery, setSearchQuery] = React.useState("");

  return (
    <Container style={styles.container}>
      <h1 style={styles.title}>🌙 Ramadan Recipes</h1>
      
      {/* Search */}
      <div style={styles.searchWrapper}>
        <SearchBar onSearch={setSearchQuery} />
      </div>

      {/* Recipe Cards */}
      <div style={styles.grid}>
        <RecipeCard searchQuery={searchQuery} />
      </div>
    </Container>
  );
}

const styles = {
  container: {
    padding: "2rem",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)", // Dark elegant gradient
    backgroundSize: "400% 400%",
    animation: "gradientBG 20s ease infinite",
  },
  title: {
    textAlign: "center",
    marginBottom: "2rem",
    color: "#fff",
    fontWeight: "800",
    fontSize: "2.5rem",
    textShadow: "2px 2px 15px rgba(0,0,0,0.5)"
  },
  searchWrapper: {
    width: "100%",
    maxWidth: "700px",
    marginBottom: "2rem",
  },
  grid: {
    width: "100%",
    display: "flex",
    flexWrap: "wrap",
    gap: "25px",
    justifyContent: "center",
  }
};

// Gradient Animation
const styleSheet = document.styleSheets[0];
const keyframes = `
@keyframes gradientBG {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}`;
styleSheet.insertRule(keyframes, styleSheet.cssRules.length);

export default App;