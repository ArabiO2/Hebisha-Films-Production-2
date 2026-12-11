import dogs from "../imgs/dogs.jpg";
import sleep from "../imgs/sleep.jpg";
import parents from "../imgs/parents.jpg";

export default function Random({ colo }) {
  return (
    <div
      className="random-imgs"
      style={{
        width: "100%",
        padding: "10px",
        display: "flex",
        flexDirection: "row",
        gap: "10px",
        flexWrap: "wrap",
      }}
    >
      <img src={dogs} style={{ border: `3px solid ${colo}` }} />
      <img src={sleep} style={{ border: `3px solid ${colo}` }} />
      <img src={parents} style={{ border: `3px solid ${colo}` }} />
    </div>
  );
}
