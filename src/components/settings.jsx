export default function Settings({ colo, changecol }) {
  const colors = ["#00f", "#f00", "#0f0", "#eeff00ff", "#ff009b", "#fff"];
  const color = localStorage.getItem("color") || "#f00";
  return (
    <>
      <h2
        style={{
          color: colo,
          padding: "10px",
          margin: "20px auto",
          width: "max-content",
          fontSize: "30px",
          fontFamily: '"alg"',
          borderBottom: `2px solid ${colo}`,
        }}
      >
        Settings
      </h2>
      <div
        className="cols"
        style={{
          padding: "10px",
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "20px",
        }}
      >
        {colors.map((col, index) => (
          <button
            key={index}
            onClick={(e) => {
              changecol(col);
              localStorage.setItem(
                "color",
                e.currentTarget.style.backgroundColor,
              );
            }}
            style={{
              width: "80px",
              height: "80px",
              borderRadius: "50%",
              border: "2px solid #fff",
              backgroundColor: col,
              cursor: "pointer",
            }}
          ></button>
        ))}
      </div>
    </>
  );
}
