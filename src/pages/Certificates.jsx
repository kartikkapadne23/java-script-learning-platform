 import "./Certificates.css";
import { useState, useEffect, useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import Navbar from "../components/Navbar/Navbar";

export default function Certificates() {

  const certificateRef = useRef();

  const totalTopics = 6;

  const [studentName, setStudentName] = useState(
    localStorage.getItem("studentName") || ""
  );

  const [completedTopics, setCompletedTopics] = useState(
    Number(localStorage.getItem("completedTopics")) || 0
  );

  const [xp, setXp] = useState(
    Number(localStorage.getItem("xp")) || 0
  );

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {

    localStorage.setItem(
      "studentName",
      studentName
    );

    localStorage.setItem(
      "completedTopics",
      completedTopics
    );

    localStorage.setItem(
      "xp",
      xp
    );

    localStorage.setItem(
      "theme",
      theme
    );

  }, [
    studentName,
    completedTopics,
    xp,
    theme
  ]);

  const progress =
    (completedTopics / totalTopics) * 100;

  const unlocked =
    completedTopics >= totalTopics;

  const completeTopic = () => {

    if (completedTopics >= totalTopics) {
      return;
    }

    setCompletedTopics(prev => prev + 1);
    setXp(prev => prev + 100);
  };

  const downloadPDF = async () => {

    if (!unlocked) {
      alert("Complete all topics first.");
      return;
    }

    const canvas = await html2canvas(
      certificateRef.current
    );

    const imgData =
      canvas.toDataURL("image/png");

    const pdf = new jsPDF(
      "landscape",
      "px",
      "a4"
    );

    const width =
      pdf.internal.pageSize.getWidth();

    const height =
      pdf.internal.pageSize.getHeight();

    pdf.addImage(
      imgData,
      "PNG",
      0,
      0,
      width,
      height
    );

    pdf.save(
      `${studentName}-Certificate.pdf`
    );
  };

 return (
  <>
    <Navbar />

    <div className={`certificate-page ${theme}`}>

      <div className="certificate-header">

        <h1>🏆 Achievement Center</h1>

        <p>
          Complete all JavaScript topics and unlock your certificate.
        </p>

        <button
          className="theme-btn"
          onClick={() =>
            setTheme(
              theme === "dark"
                ? "light"
                : "dark"
            )
          }
        >
          {theme === "dark"
            ? "Switch To Light ☀"
            : "Switch To Dark 🌙"}
        </button>

      </div>

      <div className="name-box">

        <input
          type="text"
          placeholder="Enter Your Name"
          value={studentName}
          onChange={(e) =>
            setStudentName(e.target.value)
          }
        />

      </div>

      <div className="stats-row">

        <div className="mini-card">
          <h2>{xp}</h2>
          <p>Total XP</p>
        </div>

        <div className="mini-card">
          <h2>{completedTopics}</h2>
          <p>Completed Topics</p>
        </div>

        <div className="mini-card">
          <h2>{Math.round(progress)}%</h2>
          <p>Progress</p>
        </div>

      </div>

      <div className="certificate-container">

        <div className="progress-section">

          <div className="progress-circle">

            <svg>

              <circle
                cx="70"
                cy="70"
                r="60"
              />

              <circle
                cx="70"
                cy="70"
                r="60"
                className="progress-ring"
                style={{
                  strokeDashoffset:
                    377 - (377 * progress) / 100
                }}
              />

            </svg>

            <div className="progress-number">
              {Math.round(progress)}%
            </div>

          </div>

          <h2>
            {completedTopics}/{totalTopics}
          </h2>

          <button
            className="complete-btn"
            onClick={completeTopic}
          >
            Complete Topic (+100 XP)
          </button>

        </div>

        <div className="certificate-card">

          {unlocked ? (

            <>
              <div className="unlock-icon">
                🏆
              </div>

              <h2>
                Certificate Unlocked
              </h2>

              <button
                className="download-btn"
                onClick={downloadPDF}
              >
                Download PDF
              </button>
            </>

          ) : (

            <>
              <div className="lock-icon">
                🔒
              </div>

              <h2>
                Certificate Locked
              </h2>

              <p>
                Complete all topics first
              </p>
            </>

          )}

        </div>

      </div>

      <div
        className="certificate-preview"
        ref={certificateRef}
      >

        <div className="certificate-paper">

          <div className="certificate-border">

            <div className="certificate-top">
              OFFICIAL CERTIFICATE
            </div>

            <h1 className="certificate-title">
              Certificate of Achievement
            </h1>

            <p className="certificate-subtitle">
              Proudly Awarded To
            </p>

            <h2 className="student-name">
              {studentName || "Your Name"}
            </h2>

            <div className="gold-line"></div>

            <h3 className="course-title">
              JavaScript Mastery Program
            </h3>

            <p className="certificate-description">
              Successfully completed JavaScript Fundamentals,
              ES6+, DOM, Arrays, Objects, Functions,
              Loops and React.
            </p>

            <div className="certificate-badge">
              VERIFIED CERTIFICATE
            </div>

          </div>

        </div>

      </div>

    </div>
  </>
  )
};