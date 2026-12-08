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
function Count({ numbe }) {
  return (
    <>
      <p
        style={{
          padding: "10px",
          margin: "10px auto",
          color: "rgba(0, 255, 8, 1)",
          fontFamily: '"ara"',
          fontSize: "25px",
          border: "2px solid",
          borderRadius: "20px",
          width: "max-content",
        }}
      >
        Films: {numbe}
      </p>
    </>
  );
}

function App() {
  const [films, setFilms] = useState([]);
  const [num, setNum] = useState(0);
  useEffect(() => {
    async function addFilms() {
      const API_KEY = "b09bfbe0032a2477431e0d76e65fb47e";
      const url = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;
      const res = await fetch(url);

      const data = await res.json();

      let filmsArr = data.results;
      filmsArr.shift();
      let filtered = filmsArr.filter((i) => {
        return (
          i.title !== "You Can See Everything" &&
          i.title !== "The Gallerist" &&
          i.title !== "scene" &&
          i.title !== "Hope" &&
          i.title !== "Scene"
        );
      });

      setFilms(filtered);
      setNum(filtered.length);
    }
    addFilms();
  }, []);

  return (
    <>
      <Header />
      <Wel />
      <Count numbe={films.length} />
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
            colo={localStorage.getItem("color")}
          />
        ))}
      </div>
    </>
  );
}

export default App;
