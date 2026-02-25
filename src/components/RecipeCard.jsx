import React, { useEffect, useState } from "react";
import { Spinner, Button, Badge, Container } from "react-bootstrap";
import axios from "axios";

function RecipeCard() {
  const [data, setData] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [activeFilter, setActiveFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [expandedRecipeId, setExpandedRecipeId] = useState(null);

  // Fetch meals from API
  const fetchCategory = async (query, type) => {
    const res = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
    );
    if (!res.data.meals) return [];
    return res.data.meals.slice(0, 8).map((meal) => ({ ...meal, type }));
  };

  useEffect(() => {
    const fetchAll = async () => {
      const [iftar, sehri, dessert, icecream] = await Promise.all([
        fetchCategory("chicken", "iftar"),
        fetchCategory("egg", "sehri"),
        fetchCategory("cake", "dessert"),
        fetchCategory("ice", "icecream"),
      ]);
      const allMeals = [...iftar, ...sehri, ...dessert, ...icecream];
      const uniqueMeals = Array.from(
        new Map(allMeals.map((item) => [item.idMeal, item])).values()
      );
      setData(uniqueMeals);
      setFiltered(uniqueMeals);
      setLoading(false);
    };
    fetchAll();
  }, []);

  const handleFilter = (type) => {
    setActiveFilter(type);
    if (type === "all") setFiltered(data);
    else setFiltered(data.filter((meal) => meal.type === type));
  };

  const toggleRecipe = (id) => {
    setExpandedRecipeId(expandedRecipeId === id ? null : id);
  };

  if (loading)
    return (
      <div style={styles.loaderWrapper}>
        <Spinner animation="border" variant="light" />
      </div>
    );

  return (
    <div style={styles.mainBg}>
      <Container fluid>
        <h1 style={styles.title}>🌙 Ramadan Recipes</h1>

        {/* FILTER BUTTONS */}
        <div style={styles.filterWrapper}>
          {["all", "iftar", "sehri", "dessert", "icecream"].map((btn) => (
            <Button
              key={btn}
              onClick={() => handleFilter(btn)}
              style={{
                ...styles.filterBtn,
                background:
                  activeFilter === btn
                    ? "linear-gradient(45deg,#ff512f,#dd2476)"
                    : "rgba(255,255,255,0.08)",
                color: activeFilter === btn ? "#fff" : "#eee",
              }}
            >
              {btn.toUpperCase()}
            </Button>
          ))}
        </div>

        {/* IMAGE GRID */}
        <div style={styles.imageRow}>
          {filtered.map((meal) => (
            <div key={meal.idMeal} style={styles.card}>
              <img
                src={meal.strMealThumb}
                alt={meal.strMeal}
                style={styles.image}
                onClick={() => toggleRecipe(meal.idMeal)}
              />
              <div style={styles.overlay}>
                <Badge style={styles.badge}>{meal.type.toUpperCase()}</Badge>
                <h6 style={{ marginTop: "10px" }}>{meal.strMeal}</h6>
              </div>

              {/* SHOW INGREDIENTS BELOW IMAGE */}
              <div
                style={{
                  ...styles.ingredientsWrapper,
                  maxHeight:
                    expandedRecipeId === meal.idMeal ? "500px" : "0px",
                  opacity: expandedRecipeId === meal.idMeal ? 1 : 0,
                  padding: expandedRecipeId === meal.idMeal ? "15px" : "0px",
                }}
              >
                <h6 style={{ color: "#ff6b81" }}>Ingredients:</h6>
                <ul style={{ paddingLeft: "15px" }}>
                  {Array.from({ length: 20 }).map((_, i) => {
                    const ingredient = meal[`strIngredient${i + 1}`];
                    const measure = meal[`strMeasure${i + 1}`];
                    return ingredient && ingredient.trim() ? (
                      <li key={i} style={{ marginBottom: "4px" }}>
                        <strong style={{ color: "#ffd700" }}>{measure}</strong>{" "}
                        {ingredient}
                      </li>
                    ) : null;
                  })}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

const styles = {
  mainBg: {
    minHeight: "100vh",
    padding: "60px 30px",
    background: "linear-gradient(135deg,#0f2027,#203a43,#2c5364)",
  },
  title: {
    textAlign: "center",
    color: "#fff",
    fontWeight: "800",
    marginBottom: "40px",
  },
  filterWrapper: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    marginBottom: "40px",
    flexWrap: "wrap",
  },
  filterBtn: {
    borderRadius: "25px",
    border: "1px solid rgba(255,255,255,0.3)",
    padding: "6px 20px",
    cursor: "pointer",
  },
  imageRow: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  card: {
    width: "230px",
    position: "relative",
    borderRadius: "15px",
    overflow: "hidden",
    cursor: "pointer",
    transition: "all 0.3s ease",
    boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
    background: "#111",
    color: "#fff",
    paddingBottom: "10px",
  },
  image: {
    width: "100%",
    height: "200px",
    objectFit: "cover",
    display: "block",
    transition: "transform 0.3s ease",
  },
  overlay: {
    position: "absolute",
    bottom: "0",
    left: "0",
    right: "0",
    padding: "10px",
    background:
      "linear-gradient(to top, rgba(0,0,0,0.85), rgba(0,0,0,0.3), transparent)",
    color: "#fff",
    textAlign: "center",
  },
  badge: {
    background: "linear-gradient(45deg,#ff512f,#dd2476)",
    borderRadius: "20px",
    padding: "4px 12px",
    fontSize: "11px",
  },
  loaderWrapper: {
    height: "100vh",
    background: "linear-gradient(135deg,#0f2027,#203a43)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  ingredientsWrapper: {
    marginTop: "10px",
    borderRadius: "15px",
    background: "rgba(255,255,255,0.05)",
    backdropFilter: "blur(6px)",
    boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
    border: "1px solid rgba(255,255,255,0.1)",
    fontSize: "14px",
    overflow: "hidden",
    transition: "all 0.4s ease",
  },
};

export default RecipeCard;