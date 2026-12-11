import "../css/card.css";
import { useState } from "react";
function Card({ title, img, release, vote, id, colo, overview }) {
  const [overShow, setOverShow] = useState(false);
  return (
    <>
      <div
        className="card"
        style={{
          backgroundColor: colo,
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
              onClick={() => {
                setOverShow((prev) => !prev);
              }}
            >
              ⏔
            </p>
          )}
        </div>
      </div>
    </>
  );
}
export default Card;
