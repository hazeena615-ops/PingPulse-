
import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Monitors from "./pages/Monitors";
import ActivityPage from "./pages/Activity";
import Settings from "./pages/Settings";

function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("pingpulse-theme") || "light"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("pingpulse-theme", theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/monitors" element={<Monitors />} />
        <Route path="/activity" element={<ActivityPage />} />
        <Route
          path="/settings"
          element={
            <Settings
              theme={theme}
              setTheme={setTheme}
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
