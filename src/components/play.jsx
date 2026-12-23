import "../css/play.css";
import { useState } from "react";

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
          if (e.key === "r") {
            e.currentTarget.parentElement.nextElementSibling.children[2].click();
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

  const words = {
    love: "A deep feeling of affection and care for someone.",
    faith: "Strong trust or belief in someone or something.",
    hope: "A feeling of expectation and desire for something good to happen.",
    omar: "The name of the awesome developer who built this game!",
    play: "To engage in an activity for fun and enjoyment.",
    passion: "A very strong feeling of enthusiasm or excitement for something.",
    dream: "A series of thoughts or goals you imagine achieving.",
    music: "Sounds combined in a way that creates rhythm and melody.",
    cinema: "The art or place of watching movies on a big screen.",
    camera: "A device used to capture photos or record videos.",
    react: "A popular JavaScript library for building user interfaces.",
    coding: "The process of writing instructions for computers.",
    coffee: "A dark hot drink that helps people stay awake and focused.",
    future: "The time that is yet to come after the present.",
    mirror:
      "A reflective surface that shows an image of what is in front of it.",
    shadow: "A dark shape created when something blocks the light.",
    bridge: "A structure built to cross over water, a road, or a gap.",
    planet: "A large round object in space that orbits a star.",
    forest: "A large area covered closely with trees and wildlife.",
    smile: "A facial expression showing happiness or friendliness.",
  };
  let keys = Object.keys(words);
  const [gameWord, setGameWord] = useState(
    keys[Math.floor(Math.random() * keys.length)].toUpperCase(),
  );

  let description = words[gameWord.toLowerCase()];
  let hints = 2;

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

        <h3
          style={{
            padding: "5px",
            color: "rgb(255, 255, 255)",
            textAlign: "center",
            fontFamily: '"joker"',
            borderBottom: "2px solid",
            width: "max-content",
            margin: "10px auto",
          }}
        >
          {description}
        </h3>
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
          {gameWord.split("").map((el, index) => (
            <Input key={`${el}-${index}`} />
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
              if (hints <= 0) return;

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
              hints--;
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
                keys[Math.floor(Math.random() * keys.length)].toUpperCase(),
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
      <h3
        style={{
          padding: "5px",
          color: "rgb(255, 255, 255)",
          textAlign: "center",
          fontFamily: '"chanc"',
          borderBottom: "2px solid",
          width: "max-content",
          margin: "10px auto",
        }}
      >
        How To Play ⛑️
      </h3>
      <div
        className="ins"
        style={{
          padding: "10px",
          display: "flex",
          justifyContent: "center",
          gap: "30px",
          flexDirection: "column",
        }}
      >
        <div className="box">
          <p>2 Hints Only Alowed</p>
        </div>
        <div className="box">
          <p>press ( R ) To Retake</p>
        </div>
        <div className="box">
          <p>press ( Enter ) To Check</p>
        </div>
        <div className="box">
          <input
            type="text"
            maxLength={1}
            style={{
              background: "#0f0",
            }}
          />
          <p>True Guess 🔥🔥</p>
        </div>
        <div className="box">
          <input
            type="text"
            maxLength={1}
            style={{
              background: "#00f",
            }}
          />
          <p>True Guess , Wrong Place 🔥🔥</p>
        </div>
        <div className="box">
          <input type="text" maxLength={1} style={{ background: "#f00" }} />
          <p>Wrong Guess 🔥🔥</p>
        </div>
      </div>
    </>
  );
}
