import { useState } from "react";
import "../css/header.css";
import vid from "../imgs/vid.mp4";
import { Link } from "react-router-dom";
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

        <div className={isOpen ? "links links-on" : "links"}>
          <Link style={{ color: colo }} to={"/"}>
            Home 🏠
          </Link>
          <Link style={{ color: colo }} to={"/favorites"}>
            Favs ❤️‍🔥
          </Link>
          <Link style={{ color: colo }} to={"/settings"}>
            Settings ⚙️
          </Link>
          <Link style={{ color: colo }} to={"/play"}>
            Play 🎮🕹️
          </Link>
        </div>
      </div>
    </header>
  );
}
