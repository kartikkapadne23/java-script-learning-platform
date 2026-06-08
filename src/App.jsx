 import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Learn from "./pages/Learn";
import TopicDetails from "./pages/TopicDetails";
import Quiz from "./pages/Quiz";
import Playground from "./pages/Playground";
import Dashboard from "./pages/Dashboard";
import Certificates from "./pages/Certificates";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />


        <Route
          path="/dashboard"
          element={<Dashboard />}
        />

        <Route
          path="/learn"
          element={<Learn />}
        />

        <Route
          path="/topic/:id"
          element={<TopicDetails />}
        />

        <Route
          path="/quiz"
          element={<Quiz />}
        />

        <Route
          path="/playground"
          element={<Playground />}
        />
        
        <Route
  path="/certificates"
  element={<Certificates />}
/>

        {/* 404 Page */}
        <Route
          path="*"
          element={
            <div
              style={{
                minHeight: "100vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                flexDirection: "column",
                background: "#08111f",
                color: "white"
              }}
            >
              <h1>404</h1>
              <h2>Page Not Found</h2>
            </div>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;