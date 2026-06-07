 import Navbar from "../components/Navbar/Navbar";
import "./Dashboard.css";

export default function Dashboard() {

  return (
    <>
      <Navbar />

      <div className="dashboard">

        <div className="dashboard-hero">

          <h1>
            🚀 JavaScript Learning Dashboard
          </h1>

          <p>
            Track your progress, practice coding,
            solve quizzes and become a JavaScript Developer.
          </p>

        </div>

        <div className="stats-grid">

          <div className="stat-card">
            <h2>6</h2>
            <p>Total Topics</p>
          </div>

          <div className="stat-card">
            <h2>72+</h2>
            <p>Quiz Questions</p>
          </div>

          <div className="stat-card">
            <h2>100+</h2>
            <p>Examples</p>
          </div>

          <div className="stat-card">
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

            <p>40% Completed</p>

          </div>

          <div className="activity-card">

            <h2>🔥 Recent Activity</h2>

            <ul>
              <li>Completed Variables Topic</li>
              <li>Scored 80% in Quiz</li>
              <li>Used Playground Today</li>
            </ul>

          </div>

        </div>

        <div className="quick-actions">

          <h2>⚡ Quick Actions</h2>

          <div className="action-grid">

            <div className="action-card">
              📘 Start Learning
            </div>

            <div className="action-card">
              📝 Take Quiz
            </div>

            <div className="action-card">
              💻 Open Playground
            </div>

            <div className="action-card">
              🏆 View Certificates
            </div>

          </div>

        </div>

      </div>
    </>
  );
}