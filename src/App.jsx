import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div
      className={`min-h-screen flex items-center justify-center ${
        darkMode ? "bg-gray-900 text-white" : "bg-white text-black"
      }`}
    >
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-6">
          {darkMode ? "Dark Mode" : "Light Mode"}
        </h1>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className="px-6 py-2 rounded bg-blue-500 text-white hover:bg-blue-600"
        >
          Toggle Mode
        </button>
      </div>
    </div>
  );
}

export default App;
