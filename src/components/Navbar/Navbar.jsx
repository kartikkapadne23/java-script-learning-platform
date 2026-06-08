 import "./Navbar.css";
import { FaCode } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";


export default function Navbar() {

  const navigate = useNavigate();

  return (

    <nav className="navbar">

      <div
        className="brand"
        onClick={() => navigate("/")}
      >
        <FaCode />
        <span>JS Learn</span>
      </div>

      <div className="links">

        <NavLink to="/">
          Home
        </NavLink>

        <NavLink to="/learn">
          Learn
        </NavLink>

        <NavLink to="/quiz">
          Quiz
        </NavLink>

        <NavLink to="/playground">
          Playground
        </NavLink>

        <NavLink to="/dashboard">
          Dashboard
        </NavLink>

        <NavLink to="/certificates">
        Certificate
        </NavLink>

      </div>

      <button
        className="nav-btn"
        onClick={() => navigate("/learn")}
      >
        Start Learning
      </button>

    </nav>

  );

}