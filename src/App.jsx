import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
function App() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <nav className="bg-blue-600 text-white p-4">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">Task 61</h1>
          <h2 className="text-sm text-gray-500">Navbar component</h2>

          <ul className="hidden md:flex space-x-6">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
          </ul>

          <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
            ☰
          </button>
        </div>

        {open && (
          <ul className="mt-4 flex flex-col space-y-3 md:hidden">
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
          </ul>
        )}
      </nav>

      <div className="p-6">
        <h2 className="text-2xl">Page Content</h2>
      </div>
    </div>
  );
}

export default App;
