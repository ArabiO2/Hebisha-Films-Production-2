import "./css/App.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/header.jsx";
import { useState, useEffect } from "react";
import HomePage from "./components/homePage.jsx";
import Settings from "./components/settings.jsx";
import Favorites from "./components/favorites.jsx";
import Play from "./components/play.jsx";
// import img from "./imgs/fav2.jpg";
// import tac from "./imgs/tac.jpg";
// import Random from "./components/random.jsx";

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

function Scroller() {
  const [progress, setprogress] = useState("0");
  window.addEventListener("scroll", () => {
    const docHeight = document.documentElement.scrollHeight - innerHeight;
    const scroll = window.scrollY;
    setprogress(`${(scroll / docHeight) * 100}`);
  });
  return (
    <div
      className="scroll-div"
      style={{
        position: "fixed",
        top: "0px",
        left: "0px",
        width: "100%",
        height: "10px",
        background: "#ff009b",
        zIndex: 50,
      }}
    >
      <div
        className="scroll-bar"
        style={{
          width: `${progress}%`,
          height: "inherit",
          background: "azure",
        }}
      ></div>
    </div>
  );
}
function Top({ colo }) {
  const [act, setAct] = useState(false);
  window.addEventListener("scroll", () => {
    const scr = window.scrollY;
    if (scr > 55) {
      setAct(true);
    } else {
      setAct(false);
    }
  });
  return (
    <button
      type="button"
      style={{
        padding: "12px",
        border: "none",
        position: "fixed",
        bottom: "14px",
        right: "14px",
        background: colo,
        cursor: "pointer",
        zIndex: "200",
        borderRadius: "10px",
        fontWeight: "bold",
        transform: act ? "translatex(0)" : "translatex(200px)",
      }}
      onClick={() => {
        window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
      }}
    >
      ↥
    </button>
  );
}

function App() {
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("favs");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("favs", JSON.stringify(favorites));
  }, [favorites]);

  const [cardColor, setCardColor] = useState(
    () => localStorage.getItem("color") || "#f00",
  );

  function toggleFavs(item) {
    setFavorites((prev) => {
      const exists = favorites.some((el) => el.id === item.id);
      return exists
        ? favorites.filter((e) => e.id !== item.id)
        : [...prev, item];
    });
    console.log(favorites);
  }

  return (
    <BrowserRouter>
      <Header colo={cardColor} />
      <Scroller />
      <Top colo={cardColor} />
      {/* <Toggle /> */}
      <Routes>
        <Route
          path="/"
          element={<HomePage colo={cardColor} ontoggleFavs={toggleFavs} />}
        />
        <Route
          path="/favorites"
          element={
            <Favorites
              colo={cardColor}
              favorites={favorites}
              ontoggleFavs={toggleFavs}
            />
          }
        />
        <Route
          path="/settings"
          element={<Settings colo={cardColor} changecol={setCardColor} />}
        />
        <Route path="/play" element={<Play colo={cardColor} />} />
        <Route path="*" element={<Navigate to={"/"} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
