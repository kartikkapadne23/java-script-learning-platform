 import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import { lessons } from "../data/lessons";
import "./TopicDetails.css";


export default function TopicDetails() {
  const { id } = useParams();

  const topic = lessons.find(
    item => item.id === Number(id)
  );

  const [note, setNote] = useState(
    localStorage.getItem(`note-${id}`) || ""
  );

  if (!topic) {
    return (
      <>
        <Navbar />
        <div className="topic-page">
          <h1>Topic Not Found</h1>
        </div>
      </>
    );
  }

  const saveNote = () => {
    localStorage.setItem(`note-${id}`, note);
    alert("Notes Saved");
  };

  const completeTopic = () => {
    const completed =
      JSON.parse(
        localStorage.getItem("completedLessons")
      ) || [];

    if (!completed.includes(topic.id)) {
      completed.push(topic.id);

      localStorage.setItem(
        "completedLessons",
        JSON.stringify(completed)
      );

      const xp =
        Number(localStorage.getItem("xp")) || 0;

      localStorage.setItem(
        "xp",
        xp + 100
      );

      alert(
        "Topic Completed Successfully +100 XP"
      );
    } else {
      alert("Already Completed");
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(
      topic.example
    );

    alert("Code Copied");
  };

  return (
    <>
      <Navbar />

      <div className="topic-page">

        <div className="topic-header">

          <h1>{topic.title}</h1>

          <button
            className="complete-btn"
            onClick={completeTopic}
          >
            ✅ Complete Topic
          </button>

        </div>

        <p className="desc">
          {topic.deepTheory}
        </p>

        <section>

          <h2>📘 Concept Explanation</h2>

          <p>{topic.theory}</p>

        </section>

        <section>

          <h2>⚡ Syntax</h2>

          <pre>{topic.syntax}</pre>

        </section>

        <section>

          <div className="code-header">

            <h2>💻 Example</h2>

            <button
              className="copy-btn"
              onClick={copyCode}
            >
              Copy Code
            </button>

          </div>

          <pre>{topic.example}</pre>

        </section>

        <section>

          <h2>🛣 Learning Flow</h2>

          <div className="flow">

            {topic.flow?.map((step, index) => (
              <span key={index}>
                {step}
              </span>
            ))}

          </div>

        </section>

        <section>

          <h2>🌍 Real World Uses</h2>

          <ul>

            {topic.uses?.map((item, index) => (
              <li key={index}>
                {item}
              </li>
            ))}

          </ul>

        </section>

        <section>

          <h2>📝 Practice Questions</h2>

          <ul>

            {topic.easy?.map((q, index) => (
              <li key={index}>
                {q}
              </li>
            ))}

          </ul>

        </section>

        <section>

          <h2>📒 My Notes</h2>

          <textarea
            value={note}
            onChange={(e) =>
              setNote(e.target.value)
            }
            placeholder="Write your notes..."
          />

          <button
            className="save-btn"
            onClick={saveNote}
          >
            Save Notes
          </button>

        </section>

        <div className="topic-navigation">

          {Number(id) > 1 && (
            <Link
              to={`/topic/${Number(id) - 1}`}
              className="nav-btn"
            >
              ← Previous
            </Link>
          )}

          {Number(id) < lessons.length && (
            <Link
              to={`/topic/${Number(id) + 1}`}
              className="nav-btn"
            >
              Next →
            </Link>
          )}

        </div>

      </div>
    </>
  );
}