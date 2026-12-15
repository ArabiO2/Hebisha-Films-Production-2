import "../css/card.css";
import { useState, useEffect } from "react";
function Card({
  title,
  img,
  release,
  vote,
  id,
  colo,
  overview,
  type = "film",
}) {
  const [overShow, setOverShow] = useState(false);

  const storageKey = `fav_${type}_${id}`;

  const [favorite, setfavorite] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);

      return saved !== null ? JSON.parse(saved) : false;
    } catch {
      return false;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(favorite));
    } catch {}
  }, [storageKey, favorite]);

  return (
    <>
      <div
        className="card"
        style={{
          backgroundColor: colo,
        }}
      >
        <span
          className="like"
          onClick={() => {
            setfavorite((prev) => !prev);
          }}
          style={{
            padding: "15px",
            borderRadius: "50%",
            zIndex: "10",
            position: "absolute",
            right: "5px",
            top: "5px",
            color: "rgb(255, 0, 0)",
            fontFamily: "alg",
            transition: "1s",
            border: "2px solid #fff",
            cursor: "pointer",
            backdropFilter: "blur(4px)",
            opacity: favorite ? "1" : "0.6",
          }}
        >
          {favorite ? "💖" : "🤍"}
        </span>
        <span
          style={{
            padding: "15px",
            background: "#000",
            borderRadius: "10px",
            zIndex: "10",
            position: "absolute",
            left: "5px",
            cursor: "pointer",
            top: "5px",
            color: "#f00",
            fontFamily: "alg",
          }}
        >
          #{id}
        </span>
        <div className="image">
          <img
            src={img}
            alt={title}
            onClick={() => {
              setOverShow((prev) => !prev);
            }}
          />
        </div>
        <div className="info">
          <p>
            <span style={{ color: "#0f0" }}>{title}</span>
          </p>
          <p>
            <span>{release}</span>
          </p>
          <p>
            <span>Vote: {vote} ⭐</span>
          </p>
          {overShow ? (
            <p>
              <span>{overview}</span>
            </p>
          ) : (
            <p
              style={{ textAlign: "center", fontFamily: '"mar"' }}
              onClick={() => {
                setOverShow((prev) => !prev);
              }}
            >
              اضغط عالصورة
            </p>
          )}
        </div>
      </div>
    </>
  );
}
export default Card;
