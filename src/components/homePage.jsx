import { useState, useEffect } from "react";
import "../css/homePage.css";
import Card from "./card.jsx";
import img from "../imgs/fav2.jpg";

function Wel({ colo }) {
  return (
    <h1 className="wel">
      <span style={{ color: colo }}>💀 قناة حبيشة للإنتاج الإعلامي</span>
    </h1>
  );
}

export default function HomePage({ colo, favorites = [] }) {
  const EXCLUDED_TITLES = new Set([
    "You Can See Everything",
    "The Gallerist",
    "scene",
    "Hope",
    "Scene",
  ]);

  const [films, setFilms] = useState([]);
  const [fav, setFav] = useState([]);
  const [meals, setMeals] = useState([]);
  const [areas, setAreas] = useState([]);
  const [selectedArea, setSelectedArea] = useState("All");
  const [error, setError] = useState(null);

  const visibleMeals =
    selectedArea === "All"
      ? meals
      : meals.filter((meal) => meal.strArea === selectedArea);

  useEffect(() => {
    let isMounted = true;

    async function fetchAllData() {
      try {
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

        setFav(films.filter((el) => {localStorage.getItem()}));

        setMeals(topMeals);
        setAreas(uniqueAreas);
      } catch (err) {
        if (isMounted) {
          setError(err.message || "تعذر تحميل البيانات");
        }
      }
    }

    fetchAllData();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <>
      <Wel colo={colo} />
      <div className="cards">
        {error && (
          <div
            className="err"
            style={{ width: "60%", padding: "10px", margin: "auto" }}
          >
            <div
              className="image"
              style={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <img
                src={img}
                alt=""
                style={{ width: "50%", borderRadius: "10px", margin: "auto" }}
              />
            </div>
            <p
              style={{
                textAlign: "center",
                color: "rgb(233 255 0)",
                fontFamily: "sina",
                fontSize: "27px",
                letterSpacing: "2px",
                borderTop: "2px solid",
                padding: "10px",
                borderBottom: "2px solid",
              }}
            >
              #@$@#$افتح النت يا ابن ال
            </p>
          </div>
        )}

        {films.map((film) => {
          const filmImg = film.backdrop_path
            ? `https://image.tmdb.org/t/p/w500${film.backdrop_path}`
            : "";

          const isFav = favorites.some(
            (item) => item.id === film.id && item.type === "film",
          );

          return (
            <Card
              key={film.id}
              id={film.id}
              overview={film.overview}
              title={film.title}
              img={filmImg}
              vote={film.vote_average}
              release={film.release_date}
              type="film"
              colo={colo}
              isFavorite={isFav}
            />
          );
        })}
      </div>
    </>
  );
}
