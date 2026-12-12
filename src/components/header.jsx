import { useState } from "react";
import "../css/header.css";
import vid from "../imgs/vid.mp4";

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
      </div>
    </header>
  );
}
