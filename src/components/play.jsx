import "../css/guess.css";
import { useState } from "react";
export default function Play({ colo }) {
  const words = ["love", "faith", "hope", "omar", "play", "passion"];

  let gameWord = words[Math.floor(Math.random() * words.length)].toUpperCase();
  //   console.log(gameWord.split(""));

  function Input() {
    let width = "60px";
    const [checked, setChecked] = useState(false);
    return (
      <input
        onChange={(e) => {
          if (!e.currentTarget.nextElementSibling) return;
          e.currentTarget.nextElementSibling.focus();
          console.log(e.currentTarget.nextElementSibling);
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
          //   console.log(e.key);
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
  return (
    <>
      <div className="counter">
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
              let random = Math.floor(Math.random() * gameWord.length);
              let inps =
                e.currentTarget.parentElement.previousElementSibling.children;
              let gameNum = gameWord.split("").length;
              let empty = [];
              for (let i = 0; i < gameNum; i++) {
                if (!inps[i].value) {
                  empty.push(inps[i]);
                }
              }
              if (empty[random]) {
                let ranInp = inps.item(random);
                ranInp.value = gameWord.split("")[random];
              }
            }}
          >
            Hint 🚁
          </button>
          <button
            onClick={(e) => {
              let parent = e.currentTarget.parentElement.children;
              let inps =
                e.currentTarget.parentElement.previousElementSibling.children;
              for (let k = 0; k < parent.length; k++) {
                parent[k].style.pointerEvents = "none";
                for (let n = 0; n < inps.length; n++) {
                  inps[n].style.pointerEvents = "none";
                }
              }

              let gameNum = gameWord.split("").length;
              for (let i = 0; i < gameNum; i++) {
                if (inps[i].value.trim() == gameWord[i].trim()) {
                  inps[i].classList.add("true");
                } else {
                  inps[i].classList.add("false");
                }
                if (
                  gameWord.split("").includes(inps[i].value.trim()) &&
                  inps[i].value.trim() != gameWord[i].trim()
                ) {
                  inps[i].classList.add("mid");
                }
              }
            }}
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
          >
            Check ✔️
          </button>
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
              let classes = ["true", "false", "mid"];
              for (let m = 0; m < inps.length; m++) {
                inps[m].value = "";
                for (let h = 0; h < classes.length; h++) {
                  inps[m].classList.remove(classes[h]);
                }
              }
            }}
          >
            Reset 💀
          </button>
        </div>
      </div>
    </>
  );
}
