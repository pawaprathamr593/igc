import { BrowserRouter } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("darkMode") === "true";
  });

  const [brandMode, setBrandMode] = useState(true);

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  return (
    <BrowserRouter>

      <div className={`app ${darkMode ? "dark-mode" : "light-mode"}`}>

        <Navbar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          brandMode={brandMode}
          setBrandMode={setBrandMode}
        />

        <main className="home-page">

          <div className="welcome-box">

            <div className="welcome-logo">

              <span className="logo-symbol">
                ❧
              </span>

              <span className="logo-text">
                IGC
              </span>

            </div>

            <h1>IDIMS</h1>

            <p>
              Use the navigation above to get started
            </p>

          </div>

        </main>

      </div>

    </BrowserRouter>
  );
}

export default App;