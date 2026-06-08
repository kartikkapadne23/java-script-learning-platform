 import Navbar from "../components/Navbar/Navbar";
import "./Dashboard.css";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  
  return (
    <>
      <Navbar />

      <div className="dashboard">

        <div className="dashboard-hero">
          <span className="badge">
            🚀 JavaScript Mastery Platform
          </span>

          <h1>
            Learn JavaScript <br />
            Like a Pro
          </h1>

          <p>
            Track progress, solve quizzes, practice coding,
            and become a modern JavaScript Developer.
          </p>
        </div>

        <div className="welcome-card">
          <div>
            <h2>Welcome Back 👋</h2>

            <p>
              Continue your learning journey and unlock
              new JavaScript concepts today.
            </p>
          </div>

          <button
            className="continue-btn"
            onClick={() => navigate("/learn")}
          >
            Continue Learning →
          </button>
        </div>

        <div className="stats-grid">

          <div
            className="stat-card"
            onClick={() => navigate("/learn")}
          >
            <h2>06</h2>
            <p>Total Topics</p>
          </div>

          <div
            className="stat-card"
            onClick={() => navigate("/quiz")}
          >
            <h2>72+</h2>
            <p>Quiz Questions</p>
          </div>

          <div
            className="stat-card"
            onClick={() => navigate("/learn")}
          >
            <h2>100+</h2>
            <p>Examples</p>
          </div>

          <div
            className="stat-card"
            onClick={() => navigate("/playground")}
          >
            <h2>Live</h2>
            <p>Code Playground</p>
          </div>

        </div>

        <div className="dashboard-sections">

          <div className="progress-card">

            <h2>📈 Learning Progress</h2>

            <div className="progress-bar">
              <div className="progress-fill"></div>
            </div>

            <div className="progress-info">
              <span>40% Completed</span>
              <span>2 / 5 Modules</span>
            </div>

          </div>

          <div className="activity-card">

            <h2>🔥 Recent Activity</h2>

            <ul>
              <li>✅ Completed Variables Topic</li>
              <li>📝 Scored 80% in Quiz</li>
              <li>💻 Used Playground Today</li>
              <li>🚀 Started Functions Module</li>
            </ul>

          </div>

        </div>

        <div className="quick-actions">

          <h2>⚡ Quick Actions</h2>

          <div className="action-grid">

            <div
              className="action-card"
              onClick={() => navigate("/learn")}
            >
              <span>📘</span>
              <h3>Start Learning</h3>
            </div>

            <div
              className="action-card"
              onClick={() => navigate("/quiz")}
            >
              <span>📝</span>
              <h3>Take Quiz</h3>
            </div>

            <div
              className="action-card"
              onClick={() => navigate("/playground")}
            >
              <span>💻</span>
              <h3>Open Playground</h3>
            </div>

            <div
  className="action-card"
  onClick={() => navigate("/certificates")}
>
  <span>🏆</span>
  <h3>Certificates</h3>
</div>

          </div>

        </div>

      </div>
    </>
  );
}