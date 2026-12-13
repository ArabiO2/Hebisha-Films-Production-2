import "./css/App.css";
import Header from "./components/header.jsx";
import { useState, useEffect } from "react";
import Card from "./components/card.jsx";
import img from "./imgs/fav2.jpg";
import tac from "./imgs/tac.jpg";
import Random from "./components/random.jsx";
const COLORS = ["#0f0", "#f00", "#00f", "#eeff00ff", "#ff009b", "#fff"];

const EXCLUDED_TITLES = new Set([
  "You Can See Everything",
  "The Gallerist",
  "scene",
  "Hope",
  "Scene",
]);

function Wel({ colo }) {
  return (
    <h1 className="wel">
      <span style={{ color: colo }}>💀 قناة حبيشة للإنتاج الإعلامي</span>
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
        padding: "4px 10px",
        borderRadius: "6px",
        fontFamily: '"sina"',
        fontSize: "15px",
      }}
    >
      {category}
    </button>
  );
}

function Clock({ colo, clockOpened }) {
  const [min, setMin] = useState(0);
  const [hour, setHour] = useState(0);
  const [sec, setSec] = useState(0);
  setInterval(() => {
    setMin(new Date().getMinutes());
    setHour(new Date().getHours());
    setSec(new Date().getSeconds());
  }, 1000);
  let hours = String(hour % 12).padStart(2, "0");
  let Mins = String(min).padStart(2, "0");
  let secs = String(sec).padStart(2, "0");
  return (
    <div
      className={clockOpened ? "clock clock-on" : "clock"}
      style={{
        top: "-91px",
        padding: "13px",
        position: "fixed",
        border: `2px solid ${colo}`,
        right: "0px",
        width: "max-content",
        backgroundColor: "#000",
        borderRadius: "10px 0px 0px 10px",
        zIndex: "102",
        backdropFilter: "blur(10px)",
      }}
    >
      <p
        style={{
          color: "#fff",

          fontWeight: "bold",
          margin: "0px",
          fontSize: "20px",
          fontFamily: '"on"',
        }}
      >
        <span>{hours}</span> :<span>{Mins}</span> :<span> {secs} </span>
      </p>
    </div>
  );
}

function Menu({ opened, selectedColor, onSelectColor }) {
  function switchColors(e) {
    const chosenColor = e.currentTarget.dataset.color;
    if (!chosenColor) return;

    localStorage.setItem("color", chosenColor);
    onSelectColor(chosenColor);
  }

  return (
    <div className={opened ? "menu opened" : "menu"}>
      {COLORS.map((hex) => (
        <button
          key={hex}
          type="button"
          data-color={hex}
          onClick={switchColors}
          aria-label={`Select color ${hex}`}
          style={{
            backgroundColor: hex,
            border: selectedColor === hex ? "3px solid #fff" : "1px solid #000",
          }}
        />
      ))}
    </div>
  );
}

function App() {
  const [films, setFilms] = useState([]);
  const [meals, setMeals] = useState([]);
  const [areas, setAreas] = useState([]);
  const [selectedArea, setSelectedArea] = useState("All");
  const [menuOpened, setMenuOpened] = useState(false);
  const [clockOpened, setclockOpened] = useState(false);
  const [gift, setGift] = useState(false);
  const [cardColor, setCardColor] = useState(
    () => localStorage.getItem("color") || "#f00",
  );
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

  return (
    <>
      <Header colo={cardColor} />
      <Clock colo={cardColor} clockOpened={clockOpened} />
      <button
        type="button"
        className="togg"
        style={{
          top: "150px",
          right: 0,
          borderRadius: "10px 0 0 10px",
          cursor: "pointer",
          zIndex: 200,
        }}
        onClick={(e) => {
          e.preventDefault();
          setclockOpened((prev) => !prev);
        }}
      >
        ⌚
      </button>
      <div
        className="laye"
        style={{
width: gift ? '80%' : 0,
height: '80%',
backdropFilter: 'blur(99px)',
position: 'fixed',
top: '55%',
zIndex: '97',
borderRadius: '10px',
background: '#4b4b4b',
left: '50%',
transform: 'translate(-50%, -50%)'
        }}
      >
        <div
          className="gift"
          style={{
            margin: "auto",
            position: "fixed",
            zIndex: "100",
            left: "50%",
            top: "60%",
            width: gift ? "74%" : "0",
            transform: "translate(-50%,-50%)",
            opacity: gift ? "1" : "0",
          }}
        >
          <div className="box" style={{ width: "80%", margin: "auto" }}>
            <img src={tac} style={{ width: "100%", borderRadius: "20px" }} />
          </div>
          <p
            style={{
              padding: "10px",
              color: "#0f0",
              textAlign: "center",
              fontWeight: "bold",
              fontFamily: '"coop"',
              letterSpacing: "2px",
              borderBottom: "2px solid",
              background: "#000",
              borderTop: "2px solid",
            }}
          >
            You've got big{" "}
            <span
              style={{
                fontSize: "23px",
                fontFamily: '"on"',
                color: "#f00",
                borderBottom: "2px solid",
              }}
            >
              0
            </span>
          </p>
        </div>
      </div>
      <button
        type="button"
        className="togg"
        style={{ top: "150px", left: 0, zIndex: "200" }}
        onClick={(e) => {
          e.preventDefault();
          setGift((prev) => !prev);
        }}
      >
        🎁
      </button>
      <Random colo={cardColor} />
      <Wel colo={cardColor} />

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          margin: "10px 0",
        }}
      >
        <button
          type="button"
          style={{
            position: "fixed",
            top: "91px",
            left: "0px",
            background: "#373232",
            padding: "10px",
            color: "#fff",
            fontWeight: "bold",
            borderBottomRightRadius: "10px",
            borderTopRightRadius: "10px",
            zIndex: "110",
            border: "none",
            cursor: "pointer",
          }}
          onClick={() => {
            setMenuOpened((prev) => !prev);
          }}
        >
          <span>{menuOpened ? "←" : "→"}</span>
        </button>
      </div>
      <Menu
        opened={menuOpened}
        selectedColor={cardColor}
        onSelectColor={setCardColor}
      />
      {loading && <p style={{ textAlign: "center" }}>جاري التحميل...</p>}
      {error && (
        <div
          className="err"
          style={{ width: "60%", padding: "10px", margin: "auto" }}
        >
          <div
            className="image"
            style={{ width: "100%", display: "flex", justifyContent: "center" }}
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
            colo={cardColor}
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
              backgroundColor: cardColor,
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
                fontFamily: "alg",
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
