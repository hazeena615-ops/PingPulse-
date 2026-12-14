
import { useState } from "react";
import {
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword
} from "firebase/auth";

import {
  Activity,
  Bell,
  Globe,
  ShieldCheck,
  Zap,
  ArrowRight
} from "lucide-react";

import { auth, googleProvider } from "../firebase";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setLoading(true);

      if (isRegister) {
        await createUserWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );
      } else {
        await signInWithEmailAndPassword(
          auth,
          email.trim(),
          password
        );
      }

      navigate("/dashboard");
    } catch (error) {
      console.error(error);

      switch (error.code) {
        case "auth/email-already-in-use":
          setError("This email is already registered.");
          break;
        case "auth/invalid-email":
          setError("Please enter a valid email address.");
          break;
        case "auth/weak-password":
          setError("Password must contain at least 6 characters.");
          break;
        case "auth/invalid-credential":
          setError("Invalid email or password.");
          break;
        default:
          setError("Authentication failed. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");

    try {
      setLoading(true);
      await signInWithPopup(auth, googleProvider);
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
      setError("Google Sign-In failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">

      {/* LEFT BRAND PANEL */}
      <section className="login-hero">

        <div className="login-brand">
          <div className="login-brand-icon">
            <Zap size={25} />
          </div>
          <span>PingPulse</span>
        </div>

        <div className="hero-content">
          <span className="hero-label">
            <span className="live-dot"></span>
            WEBSITE MONITORING PLATFORM
          </span>

          <h1>
            Stay ahead of
            <br />
            every <span>downtime.</span>
          </h1>

          <p>
            Keep your websites healthy, track performance,
            and stay informed with real-time monitoring
            from one simple dashboard.
          </p>

          <div className="hero-features">

            <div className="hero-feature">
              <div className="feature-icon">
                <Activity size={19} />
              </div>
              <div>
                <h4>Real-time monitoring</h4>
                <p>Track website availability and performance.</p>
              </div>
            </div>

            <div className="hero-feature">
              <div className="feature-icon">
                <ShieldCheck size={19} />
              </div>
              <div>
                <h4>Reliable status checks</h4>
                <p>Know when your websites are up or down.</p>
              </div>
            </div>

            <div className="hero-feature">
              <div className="feature-icon">
                <Bell size={19} />
              </div>
              <div>
                <h4>Activity tracking</h4>
                <p>Review monitoring history and response times.</p>
              </div>
            </div>

          </div>
        </div>

        <div className="hero-footer">
          <Globe size={16} />
          <span>Monitor smarter. Stay connected.</span>
        </div>

        <div className="hero-orb hero-orb-one"></div>
        <div className="hero-orb hero-orb-two"></div>

      </section>

      {/* RIGHT LOGIN PANEL */}
      <section className="login-form-section">

        <div className="login-card">

          <div className="mobile-login-brand">
            <Zap size={24} />
            <span>PingPulse</span>
          </div>

          <div className="login-heading">
            <span className="login-eyebrow">
              {isRegister ? "GET STARTED" : "WELCOME BACK"}
            </span>

            <h2>
              {isRegister ? "Create your account" : "Sign in to PingPulse"}
            </h2>

            <p>
              {isRegister
                ? "Create an account to start monitoring your websites."
                : "Enter your details to access your monitoring dashboard."}
            </p>
          </div>

          <form onSubmit={handleEmailAuth}>

            <div className="login-field">
              <label htmlFor="login-email">Email address</label>
              <input
                id="login-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
                required
              />
            </div>

            <div className="login-field">
              <label htmlFor="login-password">Password</label>
              <input
                id="login-password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={6}
                autoComplete={isRegister ? "new-password" : "current-password"}
                required
              />
            </div>

            {error && (
              <p className="error-message">{error}</p>
            )}

            <button
              type="submit"
              className="login-submit-btn"
              disabled={loading}
            >
              <span>
                {loading
                  ? "Please wait..."
                  : isRegister
                    ? "Create Account"
                    : "Sign In"}
              </span>
              {!loading && <ArrowRight size={18} />}
            </button>

          </form>

          <div className="login-switch">
            {isRegister
              ? "Already have an account?"
              : "Don't have an account?"}

            <button
              type="button"
              onClick={() => {
                setIsRegister(!isRegister);
                setError("");
              }}
            >
              {isRegister ? "Sign In" : "Create account"}
            </button>
          </div>

          <div className="login-divider">
            <span></span>
            <p>OR CONTINUE WITH</p>
            <span></span>
          </div>

          <button
            type="button"
            className="google-button"
            onClick={handleGoogleLogin}
            disabled={loading}
          >
            <svg viewBox="0 0 48 48" aria-hidden="true">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.48-4.71 7.18l7.19 5.59c4.2-3.88 6.56-9.59 6.56-17.24Z"/>
              <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.9 23.9 0 0 0 0 21.56l7.98-6.19Z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.79l-7.19-5.59c-2 1.34-4.55 2.13-8.71 2.13-6.26 0-11.57-4.22-13.46-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/>
            </svg>
            Continue with Google
          </button>

          <p className="login-security-note">
            <ShieldCheck size={15} />
            Your account is protected with secure authentication.
          </p>

        </div>

      </section>

    </div>
  );
}

export default Login;
