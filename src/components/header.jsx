import "../css/header.css";
function Header() {
  return (
    <>
      <header>
        <div>
          <span>
            omar<sup>2</sup>
          </span>
          <nav>
            <div className="menu">
              <span>Home</span>
              <span>Courses</span>
              <span>About</span>
            </div>
            <span className="toggle-menu">✓</span>
          </nav>
        </div>
      </header>
    </>
  );
}
function menu() {
  let toggle_menu = document.querySelector(".toggle-menu");

  let menu = document.querySelector(".menu");
  toggle_menu.onclick = function () {
    menu.classList.toggle("active");
  };
}
setTimeout(() => {
  menu();
}, 500);
export default Header;
