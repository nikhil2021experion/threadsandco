"use client";

import { useState } from "react";
import { Eye, EyeOff, X } from "lucide-react";
import './login-modal.css';

type LoginModalProps = {
  onClose: () => void;
  onLoginSuccess: () => void;
};

export default function LoginModal({
  onClose,
  onLoginSuccess,
}: LoginModalProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    // Temporary credentials - Firebase will replace this later
    const validUsername = "demo@threads.com";
    const validPassword = "Threads@123";

    if (
      username.trim() === validUsername &&
      password === validPassword
    ) {
      onLoginSuccess();
      onClose();
    } else {
      setError("Invalid username or password. Please try again.");
    }
  };

  return (
    <div
      className="login-modal-overlay"
      onClick={onClose}
    >
      <div
        className="login-modal-box"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close login modal"
          className="login-close-btn"
        >
          <X size={21} />
        </button>

        {/* Brand */}
        <div className="login-brand-wrapper">
          <h2 className="login-brand-title">
            THREADS. & Co
          </h2>

          <p className="login-brand-subtitle">
            EVERYDAY. ELEVATED.
          </p>

          <h3 className="login-welcome-title">
            Welcome Back
          </h3>

          <p className="login-welcome-desc">
            Sign in to continue your experience.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleLogin} className="login-form">
          <div className="login-input-group">
            <label
              htmlFor="login-username"
              className="login-label"
            >
              EMAIL / USERNAME
            </label>

            <input
              id="login-username"
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="Enter your email or username"
              required
              autoComplete="username"
              className="login-input"
            />
          </div>

          <div className="login-input-group">
            <label
              htmlFor="login-password"
              className="login-label"
            >
              PASSWORD
            </label>

            <div className="login-password-wrapper">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                required
                autoComplete="current-password"
                className="login-input login-password-input"
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="login-eye-btn"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="login-forgot-wrapper">
            <button
              type="button"
              className="login-forgot-btn"
            >
              Forgot Password?
            </button>
          </div>

          {error && (
            <p role="alert" className="login-error-text">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="login-submit-btn"
          >
            SIGN IN
          </button>
        </form>

        {/* Divider */}
        <div className="login-divider-wrapper">
          <div className="login-divider-line" />
          <span className="login-divider-text">OR</span>
          <div className="login-divider-line" />
        </div>

        {/* Google Login - UI only */}
        <button
          type="button"
          className="login-google-btn"
        >
          <svg viewBox="0 0 48 48" width="19" height="19" aria-hidden="true">
            <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
            <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.73 7.18l7.98 6.19c4.66-4.3 7.79-10.65 7.79-17.84Z" />
            <path fill="#FBBC05" d="M10.53 28.59a14.4 14.4 0 0 1 0-9.18l-7.98-6.19a23.9 23.9 0 0 0 0 21.56l7.98-6.19Z" />
            <path fill="#34A853" d="M24 48c6.47 0 11.91-2.13 15.87-5.61l-7.98-6.19c-2.15 1.45-4.89 2.3-7.89 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
          </svg>
          Continue with Google
        </button>

        {/* Create Account */}
        <p className="login-signup-prompt">
          Don't have an account?{" "}
          <button
            type="button"
            className="login-signup-link"
          >
            Create Account
          </button>
        </p>
      </div>
    </div>
  );
}