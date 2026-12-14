
import {
  LayoutDashboard,
  Globe,
  Activity,
  Settings,
  HelpCircle,
  LogOut,
  Zap
} from "lucide-react";

import { signOut } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate, useLocation } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
    { name: "Monitors", icon: Globe, path: "/monitors" },
    { name: "Activity", icon: Activity, path: "/activity" },
    { name: "Settings", icon: Settings, path: "/settings" }
  ];

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <Zap size={28} />
        <h2>PingPulse</h2>
      </div>

      <p className="menu-heading">MENU</p>

      <nav className="sidebar-menu">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              className={
                location.pathname === item.path
                  ? "menu-item active"
                  : "menu-item"
              }
              onClick={() => navigate(item.path)}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="sidebar-bottom">

        <button className="menu-item">
          <HelpCircle size={19} />
          <span>Help & Support</span>
        </button>

        <button className="menu-item logout-btn" onClick={handleLogout}>
          <LogOut size={19} />
          <span>Logout</span>
        </button>

      </div>

    </aside>
  );
}

export default Sidebar;
