import { useState } from "react";
import Quiz from "./components/Quiz";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "App dark" : "App"}>
      {/* Dark mode toggle */}
      <button
        className="dark-mode-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "🌙 Dark Mode" : "☀️ Light Mode"}
      </button>

      <h1>🧠 Quiz Application</h1>

      <Quiz darkMode={darkMode} />
    </div>
  );
}

export default App;
