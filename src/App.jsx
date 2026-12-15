import "./css/App.css";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import Header from "./components/header.jsx";
import { useState, useEffect } from "react";
import HomePage from "./components/homePage.jsx";
import Settings from "./components/settings.jsx";
import Favorites from "./components/favorites.jsx";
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

{
  // const [gift, setGift] = useState(false);
  // return (
  //   <>
  //     <Header colo={cardColor} />
  //     <Clock colo={cardColor} clockOpened={clockOpened} />
  //     <button
  //       type="button"
  //       className="togg"
  //       style={{
  //         top: "150px",
  //         right: 0,
  //         borderRadius: "10px 0 0 10px",
  //         cursor: "pointer",
  //         zIndex: 200,
  //       }}
  //       onClick={(e) => {
  //         e.preventDefault();
  //         setclockOpened((prev) => !prev);
  //       }}
  //     >
  //       ⌚
  //     </button>
  //     <button
  //       type="button"
  //       className="togg"
  //       style={{ top: "150px", left: 0, zIndex: "200" }}
  //       onClick={(e) => {
  //         e.preventDefault();
  //         setGift((prev) => !prev);
  //       }}
  //     >
  //       🎁
  //     </button>
  //     <Random colo={cardColor} />
  //     <Wel colo={cardColor} />
  //     {loading && <p style={{ textAlign: "center" }}>جاري التحميل...</p>}
  // <div className="cards">
  //   <div
  //     className="spans"
  //     style={{
  //       padding: "20px",
  //       color: "#f00",
  //       display: "flex",
  //       justifyContent: "center",
  //       flexWrap: "wrap",
  //       gap: "10px",
  //     }}
  //   >
  //         <Span
  //           category="All"
  //           isActive={selectedArea === "All"}
  //           onSelect={setSelectedArea}
  //         />
  //         {areas.map((area) => (
  //           <Span
  //             key={area}
  //             category={area}
  //             isActive={selectedArea === area}
  //             onSelect={setSelectedArea}
  //           />
  //         ))}
  //       </div>
  //       {visibleMeals.map((meal) => (
  //         <div
  //           key={meal.idMeal}
  //           className="card"
  //           style={{
  //             backgroundColor: cardColor,
  //           }}
  //         >
  //           <span
  //             style={{
  //               padding: "15px",
  //               background: "#000",
  //               borderRadius: "10px",
  //               zIndex: "10",
  //               position: "absolute",
  //               left: "5px",
  //               top: "5px",
  //               color: "#f00",
  //               fontFamily: "alg",
  //             }}
  //           >
  //             #{meal.idMeal}
  //           </span>
  //           <div className="image">
  //             <img src={meal.strMealThumb} alt={meal.strMeal} />
  //           </div>
  //           <div className="info">
  //             <p>
  //               <span>{meal.strMeal}</span>
  //             </p>
  //             <p>
  //               <span>{meal.strArea}</span>
  //             </p>
  //           </div>
  //         </div>
  //       ))}
  //     </div>
  //   </>
  // );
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
        <Route path="*" element={<Navigate to={"/"} replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
