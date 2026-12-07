<<<<<<< HEAD
import "../css/card.css";

import { useState, useEffect } from "react";

function Card({ title, img, category, region, id }) {
  return (
    <>
      <div className="card">
        <p className="id">
          <span style={{ color: "#000" }}>#</span>
          {id}
        </p>
        <div className="image">
          <img src={img} alt={title} />
        </div>

        <div className="info">
          <p onClick={copying}>
            <span>Category:</span> {category}
          </p>
          <p onClick={copying}>
            <span>Country: </span>
            {region}
          </p>
        </div>
      </div>
    </>
  );
}

function copying(e) {
  navigator.clipboard.writeText(e.target.textContent);
  triggerCopy();
}
function triggerCopy() {
  const copyMessage = document.querySelector(".copy-div");
  copyMessage.classList.add("copied-on");
  setTimeout(() => {
    copyMessage.classList.remove("copied-on");
  }, 1000);
}

function ProductsGrid() {
  const [meals, setMeals] = useState([]);
  const [selectedArea, setSelectedArea] = useState("All");
  function Title({ sp }) {
    return (
      <span
        key={sp}
        onClick={() => {
          setSelectedArea(sp);
        }}
      >
        {sp}
      </span>
    );
  }
  (useEffect(() => {
    async function loadMeals() {
      const res = await fetch(
        "https://www.themealdb.com/api/json/v1/1/search.php?s=chicken",
      );
      const data = await res.json();
      setMeals(data.meals || []);
    }
    loadMeals();
  }),
    []);
  const unique = [...new Set(meals.map((el) => el.strArea).filter(Boolean))];
  const filteredMeals =
    selectedArea === "All"
      ? meals
      : meals.filter((meal) => {
          meal.strArea === selectedArea;
        });
  return (
    <div className="products-grid">
      <div
        className="mes"
        style={{
          width: "100%",
          padding: "20px",
          background: "#2196F3",
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          flexWrap: "wrap",
        }}
        ty
      >
        {unique.map((el) => (
          <Title sp={el} />
        ))}
      </div>
      {meals.map((meal) => (
        <Card
          key={meal.idMeal}
          title={meal.strMeal}
          region={meal.strArea}
          category={meal.strCategory}
          img={meal.strMealThumb}
          id={meal.idMeal}
        />
      ))}
    </div>
  );
}

export default ProductsGrid;
=======
import "../css/card.css";

function Card({ title, img, release, vote, overview, id }) {
  return (
    <>
      <div className="card">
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
          #{id}
        </span>
        <div className="image">
          <img src={img} alt={title} />
        </div>
        <div className="info">
          <p>
            <span>{title}</span>
          </p>
          <p>
            <span>{release}</span>
          </p>
          <p>
            <span>Vote: {vote}</span>
          </p>
          {/* <p>
            <span>{overview}</span>
          </p> */}
        </div>
      </div>
    </>
  );
}
export default Card;
>>>>>>> 3fc23df (Configure Vite base and GitHub Pages workflow)
