import { useState } from "react";
import "../css/header.css";
import vid from "../imgs/vid.mp4";
function Clock({ colo }) {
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
      className="clock"
      style={{
        top: "50%",
        padding: "5px",
        transform: "translateY(-50%)",
        position: "absolute",
        border: `2px solid ${colo}`,
        borderRadius: "10px",
        left: "120px",
        width: "max-content",
      }}
    >
      <p
        style={{
          color: "red",
          fontFamily: "ara",
          fontWeight: "bold",
          margin: 0,
          fontSize: "20px",
        }}
      >
        <span>{hours}</span> :<span>{Mins}</span> :<span> {secs} </span>
      </p>
    </div>
  );
}
export default function Header({ colo }) {
  const [isOpen, setIsOpen] = useState(false);
  function toggle() {
    setIsOpen((prev) => !prev);
  }

  return (
    <header style={{ borderBottom: `2px solid ${colo}` }}>
      <div className="cont">
        <span className="toggle-menu" onClick={toggle} style={{ color: colo }}>
          #
        </span>
        <div className="logo">
          <video
            src={vid}
            muted
            loop
            autoPlay
            playsInline
            style={{ width: "100%", borderRadius: "10px" }}
          ></video>
        </div>

        <div
          className={isOpen ? "links links-on" : "links"}
          style={{ color: colo }}
        >
          <span>Home</span>
          <span>Restaurant</span>
          <span>About</span>
        </div>
        <Clock colo={colo} />
      </div>
    </header>
  );
}
