import "./css/App.css";
import Card from "./components/card.jsx";
import Header from "./components/header.jsx";
import { useState, useEffect } from "react";

function Wel() {
  return (
    <h1 className="wel">
      <span>💀 قناة حبيشة للإنتاج الإعلامي</span>
    </h1>
  );
}

function Span({ category, onSelect, isActive }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(category)}
      style={{
        cursor: "pointer",
        background: isActive ? "#f00" : "transparent",
        color: isActive ? "#000" : "#f00",
        border: "1px solid #f00",
        padding: "10px",
        borderRadius: "6px",
        fontFamily: "cursive",
      }}
    >
      {category}
    </button>
  );
}

const EXCLUDED_TITLES = new Set([
  "You Can See Everything",
  "The Gallerist",
  "scene",
  "Hope",
  "Scene",
]);

function App() {
  const [films, setFilms] = useState([]);
  const [meals, setMeals] = useState([]);
  const [areas, setAreas] = useState([]);
  const [selectedArea, setSelectedArea] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchAllData() {
      try {
        setLoading(true);
        setError(null);

        const API_KEY = "b09bfbe0032a2477431e0d76e65fb47e";
        const filmsUrl = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
        const mealsUrl =
          "https://www.themealdb.com/api/json/v1/1/search.php?s=chicken";

        const [filmsRes, mealsRes] = await Promise.all([
          fetch(filmsUrl),
          fetch(mealsUrl),
        ]);

        if (!filmsRes.ok || !mealsRes.ok) {
          throw new Error("حدث خطأ أثناء جلب البيانات من الخادم");
        }

        const [filmsData, mealsData] = await Promise.all([
          filmsRes.json(),
          mealsRes.json(),
        ]);

        if (!isMounted) return;

        const cleanFilms = (filmsData.results || [])
          .slice(1)
          .filter((film) => !EXCLUDED_TITLES.has(film.title));

        const topMeals = (mealsData.meals || []).slice(0, 10);
        const uniqueAreas = [
          ...new Set(topMeals.map((meal) => meal.strArea).filter(Boolean)),
        ];

        setFilms(cleanFilms);
        setMeals(topMeals);
        setAreas(uniqueAreas);
      } catch (err) {
        if (isMounted) {
          setError(err.message || "تعذر تحميل البيانات");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchAllData();

    return () => {
      isMounted = false;
    };
  }, []);

  const visibleMeals =
    selectedArea === "All"
      ? meals
      : meals.filter((meal) => meal.strArea === selectedArea);

  const savedColor = localStorage.getItem("color");

  return (
    <>
      <Header />
      <Wel />

      {loading && <p style={{ textAlign: "center" }}>جاري التحميل...</p>}
      {error && <p style={{ textAlign: "center", color: "#f00" }}>{error}</p>}

      <div className="cards">
        {films.map((film) => (
          <Card
            key={film.id}
            id={film.id}
            overview={film.overview}
            title={film.title}
            img={
              film.backdrop_path
                ? `https://image.tmdb.org/t/p/w500${film.backdrop_path}`
                : ""
            }
            vote={film.vote_average}
            release={film.release_date}
            colo={savedColor}
          />
        ))}
        <div
          className="spans"
          style={{
            padding: "20px",
            color: "#f00",
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          <Span
            category="All"
            isActive={selectedArea === "All"}
            onSelect={setSelectedArea}
          />
          {areas.map((area) => (
            <Span
              key={area}
              category={area}
              isActive={selectedArea === area}
              onSelect={setSelectedArea}
            />
          ))}
        </div>

        {visibleMeals.map((meal) => (
          <div
            key={meal.idMeal}
            className="card"
            style={{
              backgroundColor: "#f00",
            }}
          >
            <span
              style={{
                padding: "15px",
                background: "#000",
                borderRadius: "10px",
                zIndex: "10",
                position: "absolute",
                left: "5px",
                top: "5px",
                color: "#f00",
                fontFamily: '"alg"',
              }}
            >
              #{meal.idMeal}
            </span>
            <div className="image">
              <img src={meal.strMealThumb} alt={meal.strMeal} />
            </div>
            <div className="info">
              <p>
                <span>{meal.strMeal}</span>
              </p>
              <p>
                <span>{meal.strArea}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default App;
