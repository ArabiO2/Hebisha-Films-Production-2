import "../css/guess.css";
import { useState } from "react";
function Msg({ num, colo }) {
  return (
    <div className="msg-div">
      <p
        className="msg-p"
        style={{
          color: "#fff",
          padding: "10px",
          margin: "10px auto",
          width: "max-content",
          fontSize: "20px",
          fontWeight: "bold",
          fontFamily: "'alg'",
          borderBottom: `2px solid ${colo}`,
        }}
      >
        Your score: {num} 💫
      </p>
    </div>
  );
}
export default function Play({ colo }) {
  function Input() {
    let width = "60px";

    return (
      <input
        onChange={(e) => {
          if (!e.currentTarget.nextElementSibling) return;
          e.currentTarget.nextElementSibling.focus();
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            if (e.currentTarget.nextElementSibling)
              e.currentTarget.nextElementSibling.focus();
          }
          if (e.key === "ArrowLeft") {
            if (e.currentTarget.previousElementSibling)
              e.currentTarget.previousElementSibling.focus();
          }
          if (e.key === "Enter") {
            e.currentTarget.parentElement.nextElementSibling.children[1].click();
          }
        }}
        type="text"
        maxLength={1}
        style={{
          padding: "10px",
          width: width,
          fontSize: "20px",
          height: width,
          border: "none",
          fontFamily: "'on'",
          borderRadius: "8px",
          borderTop: `4px solid ${colo}`,
          textAlign: "center",
          outline: "none",
          color: colo,
        }}
      />
    );
  }

  const words = ["love", "faith", "hope", "omar", "play", "passion"];

  let [gameWord, setGameWord] = useState(
    words[Math.floor(Math.random() * words.length)].toUpperCase(),
  );
  return (
    <>
      <div className="counter">
        {/* {<Msg num={succ} colo={colo} />} */}
        <h2
          style={{
            color: colo,
            padding: "10px",
            fontFamily: "'sina'",
            letterSpacing: "2px",
            textAlign: "center",
          }}
        >
          Guess Words Game
        </h2>
        <div
          className="inputs"
          style={{
            padding: "10px",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "14px",
            alignItems: "center",
          }}
        >
          {gameWord.split("").map((el) => (
            <Input key={gameWord.split("").indexOf(el)} />
          ))}
        </div>
        <div
          className="btns"
          style={{
            padding: "10px",
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            margin: "10px auto",
            borderTop: `2px solid ${colo}`,
          }}
        >
          <button
            style={{
              border: "none",
              outline: "none",
              padding: "10px",
              borderRadius: "10px",
              background: "#0f0",
              fontWeight: "bold",
              fontFamily: "'alg'",
              cursor: "pointer",
            }}
            type="button"
            onClick={(e) => {
              let inps =
                e.currentTarget.parentElement.previousElementSibling.children;
              let gameNum = gameWord.split("").length;
              let emptyIndexes = [];

              for (let i = 0; i < gameNum; i++) {
                if (!inps[i].value.trim()) {
                  emptyIndexes.push(i);
                }
              }
              if (emptyIndexes.length == 0) return;

              let ranInp = Math.floor(Math.random() * emptyIndexes.length);
              let targetIndex = emptyIndexes[ranInp];
              inps[targetIndex].value = gameWord.split("")[targetIndex];
            }}
          >
            Hint 🚁
          </button>
          <button
            style={{
              border: "none",
              outline: "none",
              padding: "10px",
              borderRadius: "10px",
              background: "#00f",
              fontWeight: "bold",
              fontFamily: "'alg'",
              color: "#fff",
              cursor: "pointer",
            }}
            type="button"
            onClick={(e) => {
              let inps =
                e.currentTarget.parentElement.previousElementSibling.children;

              let gameNum = gameWord.split("").length;
              for (let i = 0; i < gameNum; i++) {
                if (inps[i].value.toUpperCase() == gameWord[i].toUpperCase()) {
                  inps[i].classList.add("true");
                }
                if (inps[i].value.toUpperCase() != gameWord[i].toUpperCase()) {
                  inps[i].classList.add("false");
                }
                if (
                  gameWord.split("").includes(inps[i].value.toUpperCase()) &&
                  inps[i].value.toUpperCase() != gameWord[i].toUpperCase()
                ) {
                  inps[i].classList.add("mid");
                }
                inps[i].style.pointerEvents = "none";
              }
              // e.currentTarget.nextElementSibling.style.pointerEvents = "none";
              e.currentTarget.previousElementSibling.style.pointerEvents =
                "none";
              e.currentTarget.style.pointerEvents = "none";
            }}
          >
            Check ✔️
          </button>
          <button
            style={{
              border: "none",
              outline: "none",
              padding: "10px",
              borderRadius: "10px",
              background: "#f00",
              fontWeight: "bold",
              fontFamily: "'alg'",
              cursor: "pointer",
            }}
            type="button"
            onClick={(e) => {
              setGameWord(
                words[Math.floor(Math.random() * words.length)].toUpperCase(),
              );
              let inps =
                e.currentTarget.parentElement.previousElementSibling.children;

              let classes = ["true", "false", "mid"];
              for (let m = 0; m < inps.length; m++) {
                inps[m].value = "";
                if (e.currentTarget.parentElement.children[m]) {
                  e.currentTarget.parentElement.children[
                    m
                  ].style.pointerEvents = "auto";
                }
                inps[m].style.pointerEvents = "auto";
                for (let h = 0; h < classes.length; h++) {
                  inps[m].classList.remove(classes[h]);
                }
              }
              inps[0].focus();
            }}
          >
            Replay 💀
          </button>
        </div>
      </div>
    </>
  );
}
