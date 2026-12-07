
import { useState } from "react";
import "../css/header.css";
// import logo from "../imgs/logo.jpg";
import vid from "../imgs/vid.mp4";
export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  function toggle() {
    setIsOpen((prev) => !prev);
  }
  return (
    <header>
      <div className="cont">
        <span className="toggle-menu" onClick={toggle}>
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
          <span>Home</span>
          <span>Restaurant</span>
          <span>About</span>
        </div>
      </div>
    </header>
  );
}
