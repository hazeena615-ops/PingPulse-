
import { useState } from "react";
import { updateProfile } from "firebase/auth";
import {
  User,
  Mail,
  ShieldCheck,
  Sun,
  Moon,
  Camera,
  Save,
  Palette,
  CheckCircle
} from "lucide-react";

import { auth } from "../firebase";
import PageLayout from "../components/PageLayout";

function Settings({ theme, setTheme }) {
  const user = auth.currentUser;

  const [username, setUsername] = useState(
    user?.displayName || ""
  );

  const [photoURL, setPhotoURL] = useState(
    user?.photoURL || ""
  );

  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const provider = user?.providerData?.[0]?.providerId;

  const handleSaveProfile = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    if (!user) {
      setError("Please sign in again.");
      return;
    }

    if (!username.trim()) {
      setError("Username cannot be empty.");
      return;
    }

    try {
      setSaving(true);

      await updateProfile(user, {
        displayName: username.trim(),
        photoURL: photoURL.trim() || null
      });

      setUsername(user.displayName || username.trim());
      setPhotoURL(user.photoURL || "");
      setMessage("Profile updated successfully!");
    } catch (err) {
      console.error("Profile update error:", err);
      setError(err.message || "Unable to update profile.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <PageLayout
      title="Settings"
      description="Manage your profile and personalize your PingPulse experience."
    >
      <div className="settings-page">

        {/* Appearance */}

        <section className="settings-panel">
          <div className="settings-panel-heading">
            <div className="settings-heading-icon purple">
              <Palette size={22} />
            </div>

            <div>
              <h2>Appearance</h2>
              <p>Customize how PingPulse looks on your device.</p>
            </div>
          </div>

          <div className="settings-theme-grid">
            <button
              type="button"
              className={`settings-theme-card ${
                theme === "light" ? "selected" : ""
              }`}
              onClick={() => setTheme("light")}
            >
              <div className="theme-preview light-preview">
                <div className="preview-sidebar"></div>
                <div className="preview-content">
                  <div></div>
                  <div></div>
                  <div></div>
                </div>
              </div>

              <div className="settings-theme-info">
                <Sun size={19} />
                <span>Light Mode</span>
                {theme === "light" && (
                  <CheckCircle size={18} className="theme-check" />
                )}
              </div>
            </button>

            <button
              type="button"
              className={`settings-theme-card ${
                theme === "dark" ? "selected" : ""
              }`}
              onClick={() => setTheme("dark")}
            >
              <div className="theme-preview dark-preview">
                <div className="preview-sidebar"></div>
                <div className="preview-content">
                  <div></div>
                  <div></div>
                  <div></div>
                </div>
              </div>

              <div className="settings-theme-info">
                <Moon size={19} />
                <span>Dark Mode</span>
                {theme === "dark" && (
                  <CheckCircle size={18} className="theme-check" />
                )}
              </div>
            </button>
          </div>
        </section>

        {/* Profile */}

        <section className="settings-panel">
          <div className="settings-panel-heading">
            <div className="settings-heading-icon blue">
              <User size={22} />
            </div>

            <div>
              <h2>Profile Settings</h2>
              <p>Update your personal information.</p>
            </div>
          </div>

          <form
            className="settings-profile-form"
            onSubmit={handleSaveProfile}
          >
            <div className="settings-profile-preview">
              {photoURL ? (
                <img
                  src={photoURL}
                  alt="Profile"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <User size={35} />
              )}

              <span className="profile-camera-icon">
                <Camera size={15} />
              </span>
            </div>

            <div className="settings-form-field">
              <label htmlFor="settings-username">Username</label>
              <input
                id="settings-username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your username"
                maxLength={50}
                required
              />
            </div>

            <div className="settings-form-field">
              <label htmlFor="settings-photo">Profile Picture URL</label>
              <input
                id="settings-photo"
                type="url"
                value={photoURL}
                onChange={(e) => setPhotoURL(e.target.value)}
                placeholder="https://example.com/photo.jpg"
              />
              <small>
                Paste an image URL to update your profile picture.
              </small>
            </div>

            <button
              type="submit"
              className="settings-save-btn"
              disabled={saving}
            >
              <Save size={17} />
              {saving ? "Saving..." : "Save Changes"}
            </button>

            {message && (
              <p className="settings-feedback success">
                <CheckCircle size={16} />
                {message}
              </p>
            )}

            {error && (
              <p className="settings-feedback error">
                {error}
              </p>
            )}
          </form>
        </section>

        {/* Account information */}

        <section className="settings-panel">
          <div className="settings-panel-heading">
            <div className="settings-heading-icon green">
              <ShieldCheck size={22} />
            </div>

            <div>
              <h2>Account Information</h2>
              <p>Your account and authentication details.</p>
            </div>
          </div>

          <div className="settings-account-list">
            <div className="settings-account-item">
              <div className="settings-account-icon">
                <Mail size={19} />
              </div>

              <div>
                <small>Email Address</small>
                <p>{user?.email || "Not available"}</p>
              </div>
            </div>

            <div className="settings-account-item">
              <div className="settings-account-icon">
                <ShieldCheck size={19} />
              </div>

              <div>
                <small>Email Verification</small>
                <p>
                  {user?.emailVerified ? "Verified" : "Not verified"}
                </p>
              </div>
            </div>

            <div className="settings-account-item">
              <div className="settings-account-icon">
                <User size={19} />
              </div>

              <div>
                <small>Sign-in Method</small>
                <p>
                  {provider === "google.com"
                    ? "Google Sign-In"
                    : provider === "password"
                    ? "Email and Password"
                    : "Other"}
                </p>
              </div>
            </div>
          </div>
        </section>

      </div>
    </PageLayout>
  );
}

export default Settings;
