import { useEffect, useState } from "react";
import "../css/notes.css";
export default function Favorites() {
  const [notes, setNotes] = useState(
    JSON.parse(localStorage.getItem("notes")) || [],
  );
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);
  function handleDelete(index) {
    setNotes((prev) => prev.filter((_, i) => i != index));
  }

  return (
    <>
      <h3>Notes 📒</h3>

      <div className="inputs-notes">
        <textarea type="text" id="area" placeholder="Enter A Note" />
        <div className="btns">
          <button
            type="button"
            style={{ background: "#00f", color: "#fff" }}
            onClick={(e) => {
              const textarea =
                e.currentTarget.parentElement.previousElementSibling;
              const noteText = textarea.value.trim();
              if (textarea.value.trim() == "") return;
              const date = `${new Date().getDate()} / ${new Date().getMonth() + 1} / ${new Date().getFullYear()} - ${new Date().getHours() % 12}: ${new Date().getMinutes()}`;

              setNotes((prev) => [...prev, { text: noteText, date: date }]);
              textarea.value = "";
            }}
          >
            Create
          </button>
          <button
            style={{ background: "#f00" }}
            type="button"
            onClick={(e) => {
              e.currentTarget.parentElement.previousElementSibling.value = "";
            }}
          >
            Clear 💀
          </button>
        </div>
      </div>
      <div
        className="notes"
        // style={{
        //   background: colo,
        // }}
      >
        {notes.length > 0 &&
          notes.map((note, index) => (
            <div className="note" key={index}>
              <span className="id" style={{ fontFamily: "sina" }}>
                #{index + 1}
              </span>
              <p>{note.text}</p>
              <p>{note.date}</p>
              <span
                className="del"
                onClick={() => {
                  handleDelete(index);
                }}
              >
                Delete 🧹
              </span>
            </div>
          ))}
      </div>
    </>
  );
}
