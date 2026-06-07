import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Snackbar from "@mui/material/Snackbar";

const Auth = () => {
  const { handleRegister, handleLogin } = useContext(AuthContext);

  const [formState, setFormState] = useState(0);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  const handleAuth = async (e) => {
    e.preventDefault();
    setError("");
    try {
      if (formState === 0) {
        const result = await handleLogin({ username, password });
        setMessage(result || "Login Successful");
        setOpen(true);
      }
      if (formState === 1) {
        const result = await handleRegister({ name, username, password });
        setMessage(result || "Signup Successful");
        setOpen(true);
      }
      setName(""); setUsername(""); setPassword("");
    } catch (err) {
      setError(err || "Something went wrong");
    }
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        .auth-page {
          min-height: 100vh;
          background: #07070d;
          font-family: 'Outfit', sans-serif;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 24px;
          position: relative;
        }

        .auth-page::before {
          content: '';
          position: fixed;
          top: -200px;
          left: 50%;
          transform: translateX(-50%);
          width: 700px;
          height: 500px;
          background: radial-gradient(ellipse at center, rgba(91,91,214,0.13) 0%, transparent 70%);
          pointer-events: none;
        }

        .auth-card {
          position: relative;
          z-index: 1;
          width: 100%;
          max-width: 420px;
          background: #0f0f18;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 20px;
          padding: 40px 36px;
        }

        .auth-brand {
          display: flex;
          align-items: center;
          gap: 9px;
          justify-content: center;
          margin-bottom: 28px;
        }

        .auth-brand-mark {
          width: 32px; height: 32px;
          background: linear-gradient(135deg, #5b5bd6, #2fd4be);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
        }

        .auth-brand-name {
          font-size: 18px;
          font-weight: 700;
          color: #eeeef5;
          letter-spacing: -0.2px;
        }

        .auth-tabs {
          display: grid;
          grid-template-columns: 1fr 1fr;
          background: rgba(255,255,255,0.04);
          border-radius: 10px;
          padding: 4px;
          margin-bottom: 28px;
          border: 1px solid rgba(255,255,255,0.06);
        }

        .auth-tab {
          padding: 9px;
          border-radius: 7px;
          font-size: 14px;
          font-weight: 600;
          font-family: 'Outfit', sans-serif;
          text-align: center;
          cursor: pointer;
          border: none;
          background: transparent;
          color: rgba(238,238,245,0.4);
          transition: all 0.2s;
        }

        .auth-tab.active {
          background: #5b5bd6;
          color: #fff;
          box-shadow: 0 2px 12px rgba(91,91,214,0.35);
        }

        .auth-title {
          font-size: 22px;
          font-weight: 700;
          color: #eeeef5;
          margin-bottom: 6px;
          letter-spacing: -0.3px;
        }

        .auth-subtitle {
          font-size: 13.5px;
          color: rgba(238,238,245,0.4);
          margin-bottom: 24px;
          font-weight: 400;
        }

        .auth-field {
          margin-bottom: 14px;
        }

        .auth-field label {
          display: block;
          font-size: 12.5px;
          font-weight: 500;
          color: rgba(238,238,245,0.55);
          margin-bottom: 6px;
          letter-spacing: 0.1px;
        }

        .auth-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }

        .auth-input-icon {
          position: absolute;
          left: 12px;
          color: rgba(238,238,245,0.3);
          pointer-events: none;
          display: flex;
        }

        .auth-input {
          width: 100%;
          padding: 11px 12px 11px 38px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 9px;
          color: #eeeef5;
          font-size: 14px;
          font-family: 'Outfit', sans-serif;
          font-weight: 400;
          transition: border-color 0.15s, background 0.15s;
          outline: none;
        }

        .auth-input::placeholder { color: rgba(238,238,245,0.25); }

        .auth-input:focus {
          border-color: rgba(91,91,214,0.5);
          background: rgba(91,91,214,0.05);
        }

        .auth-error {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 10px 13px;
          background: rgba(232,91,138,0.08);
          border: 1px solid rgba(232,91,138,0.2);
          border-radius: 8px;
          color: #e85b8a;
          font-size: 13px;
          font-weight: 500;
          margin-bottom: 14px;
        }

        .auth-submit {
          width: 100%;
          padding: 13px;
          border-radius: 10px;
          background: #5b5bd6;
          color: #fff;
          font-size: 15px;
          font-weight: 600;
          font-family: 'Outfit', sans-serif;
          border: none;
          cursor: pointer;
          transition: background 0.15s, transform 0.15s, box-shadow 0.15s;
          box-shadow: 0 4px 18px rgba(91,91,214,0.3);
          margin-top: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .auth-submit:hover {
          background: #7c7ce8;
          transform: translateY(-1px);
          box-shadow: 0 6px 24px rgba(91,91,214,0.45);
        }

        .auth-switch {
          text-align: center;
          margin-top: 20px;
          font-size: 13.5px;
          color: rgba(238,238,245,0.4);
        }

        .auth-switch-link {
          color: #7c7ce8;
          font-weight: 600;
          cursor: pointer;
          margin-left: 5px;
          transition: color 0.15s;
        }

        .auth-switch-link:hover { color: #9999f0; }

        .auth-divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 20px 0;
        }

        .auth-divider-line {
          flex: 1;
          height: 1px;
          background: rgba(255,255,255,0.07);
        }

        .auth-divider-text {
          font-size: 12px;
          color: rgba(238,238,245,0.25);
          font-weight: 500;
        }
      `}</style>

      <div className="auth-page">
        <div className="auth-card">

          {/* Brand */}
          <div className="auth-brand">
            <img src="/logo.png" alt="Connectify" style={{ height: '36px', width: 'auto', objectFit: 'contain' }} />
            <div className="auth-brand-name">Connectify</div>

          </div>

          {/* Tabs */}
          <div className="auth-tabs">
            <button className={`auth-tab ${formState === 0 ? 'active' : ''}`} onClick={() => setFormState(0)}>
              Login
            </button>
            <button className={`auth-tab ${formState === 1 ? 'active' : ''}`} onClick={() => setFormState(1)}>
              Sign Up
            </button>
          </div>

          {/* Title */}
          <div className="auth-title">
            {formState === 0 ? 'Welcome back' : 'Create account'}
          </div>
          <div className="auth-subtitle">
            {formState === 0
              ? 'Enter your credentials to continue'
              : 'Join Connectify and start calling'}
          </div>

          {/* Form */}
          <form onSubmit={handleAuth}>

            {formState === 1 && (
              <div className="auth-field">
                <label>Full Name</label>
                <div className="auth-input-wrap">
                  <span className="auth-input-icon">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                    </svg>
                  </span>
                  <input
                    className="auth-input"
                    type="text"
                    placeholder="Your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}

            <div className="auth-field">
              <label>Username</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/>
                  </svg>
                </span>
                <input
                  className="auth-input"
                  type="text"
                  placeholder="Enter username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="auth-field">
              <label>Password</label>
              <div className="auth-input-wrap">
                <span className="auth-input-icon">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                    <path d="M7 11V7a5 5 0 0110 0v4"/>
                  </svg>
                </span>
                <input
                  className="auth-input"
                  type="password"
                  placeholder="Enter password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>

            {error && (
              <div className="auth-error">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/>
                </svg>
                {error}
              </div>
            )}

            <button type="submit" className="auth-submit">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                {formState === 0
                  ? <><path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></>
                  : <><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></>
                }
              </svg>
              {formState === 0 ? 'Login' : 'Create Account'}
            </button>
          </form>

          <div className="auth-switch">
            {formState === 0 ? "Don't have an account?" : "Already have an account?"}
            <span className="auth-switch-link" onClick={() => setFormState(formState === 0 ? 1 : 0)}>
              {formState === 0 ? 'Sign Up' : 'Login'}
            </span>
          </div>

        </div>
      </div>

      <Snackbar
        open={open}
        autoHideDuration={4000}
        message={message}
        onClose={() => setOpen(false)}
      />
    </>
  );
};

export default Auth;