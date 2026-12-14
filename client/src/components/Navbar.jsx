
import { useEffect, useState } from "react";
import { Bell, Search } from "lucide-react";
import { auth } from "../firebase";

function Navbar() {
  const [user, setUser] = useState(auth.currentUser);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const userName =
    user?.displayName || user?.email?.split("@")[0] || "User";

  const profilePicture = user?.photoURL;

  return (
    <header className="navbar">
      <div className="navbar-search">
        <Search size={18} />
        <input
          type="text"
          placeholder="Search monitors..."
        />
      </div>

      <div className="navbar-right">
        <button
          className="notification-btn"
          aria-label="Notifications"
        >
          <Bell size={20} />
          <span className="notification-dot"></span>
        </button>

        <div className="user-profile">
          <div className="user-avatar">
            {profilePicture ? (
              <img
                src={profilePicture}
                alt="Profile"
                className="navbar-profile-image"
              />
            ) : (
              userName.charAt(0).toUpperCase()
            )}
          </div>

          <div className="user-info">
            <h4>{userName}</h4>
            <p>{user?.email}</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
