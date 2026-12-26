import { useEffect, useState } from "react";
import "../css/notes.css";
export default function Notes({ colo }) {
  console.log(colo);

  const [notes, setNotes] = useState(
    JSON.parse(localStorage.getItem("notes")) || [],
  );
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);
  function handleDelete(index) {
    setNotes((prev) => prev.filter((_, i) => i != index));
  }

  const [editIndex, setEdiIndex] = useState(null);
  const [mode, setMode] = useState("create");
  return (
    <>
      <h3>
        Notes 📒<span style={{ fontSize: "29px" }}>( {notes.length} )</span>
      </h3>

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
              if (mode == "create") {
                if (textarea.value.trim() == "") return;
                const date = `${new Date().getDate()} / ${new Date().getMonth() + 1} / ${new Date().getFullYear()} - ${new Date().getHours() % 12}: ${new Date().getMinutes()}`;

                setNotes((prev) => [...prev, { text: noteText, date: date }]);
                textarea.value = "";
              } else {
                console.log(editIndex);
                if (noteText == "") return;
                setNotes((prev) =>
                  prev.map((note, idx) =>
                    idx === editIndex ? { ...note, text: noteText } : note,
                  ),
                );
                setMode("create");
                setEdiIndex(null);
                textarea.value = "";
              }
            }}
          >
            {mode == "create" ? "Create" : "Update"}
          </button>
          <button
            style={{ background: "#f00" }}
            type="button"
            onClick={(e) => {
              setMode("create");
              e.currentTarget.parentElement.previousElementSibling.value = "";
            }}
          >
            ↺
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
      <div className="notes" style={{ background: colo }}>
        {notes.length > 0 &&
          notes.map((note, index) => (
            <div className="note" key={index}>
              <div className="noteBody">
                <p
                  style={{
                    color: colo === "#fff" ? "#000" : "#fff",
                  }}
                >
                  {note.text}
                </p>
                <p
                  style={{
                    color: colo === "#fff" ? "#000" : "#fff",
                  }}
                >
                  {note.date}
                </p>
              </div>
              <div className="change">
                <div className="up">
                  <span className="id" style={{ fontFamily: "sina" }}>
                    #{index + 1}
                  </span>
                  <span
                    className="edit"
                    onClick={(e) => {
                      setMode("Update");
                      e.currentTarget.closest(
                        ".notes",
                      ).previousElementSibling.children[0].value = note.text;
                      setEdiIndex(index);
                    }}
                  >
                    Edit
                  </span>
                </div>
                <div className="down">
                  <span
                    className="del"
                    onClick={() => {
                      handleDelete(index);
                    }}
                  >
                    Delete 🧹
                  </span>
                </div>
              </div>
            </div>
          ))}
      </div>
    </>
  );
}
