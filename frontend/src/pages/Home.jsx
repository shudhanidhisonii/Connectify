import React, { useContext, useState } from 'react'
import withAuth from '../utils/withAuth.jsx'
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext.jsx';

const Home = () => {
  const navigate = useNavigate();
  const [meetingCode, setMeetingCode] = useState("");
  const { addToUserHistory } = useContext(AuthContext);

  const handleJoinVideoCall = async () => {
    if (!meetingCode.trim()) return;
    await addToUserHistory(meetingCode);
    navigate(`/${meetingCode}`);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleJoinVideoCall();
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body { background: #07070d; }

        .hm-root {
          min-height: 100vh;
          background: #07070d;
          font-family: 'Outfit', sans-serif;
          color: #eeeef5;
          display: flex;
          flex-direction: column;
          position: relative;
          overflow-x: hidden;
        }

        .hm-root::before {
          content: '';
          position: fixed;
          top: -180px;
          left: 50%;
          transform: translateX(-50%);
          width: 800px;
          height: 500px;
          background: radial-gradient(ellipse at center, rgba(91,91,214,0.11) 0%, transparent 70%);
          pointer-events: none;
          z-index: 0;
        }

        /* ── NAV ── */
        .hm-nav {
          position: relative;
          z-index: 20;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 18px 72px;
          border-bottom: 1px solid rgba(255,255,255,0.08);
          background: rgba(7,7,13,0.9);
          backdrop-filter: blur(16px);
        }

        .hm-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 19px;
          font-weight: 700;
          color: #eeeef5;
          letter-spacing: -0.2px;
          text-decoration: none;
        }

        .hm-brand-mark {
          width: 32px; height: 32px;
          background: linear-gradient(135deg, #5b5bd6, #2fd4be);
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }

        .hm-nav-right {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .hm-nav-btn {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          font-family: 'Outfit', sans-serif;
          cursor: pointer;
          border: none;
          transition: all 0.15s;
          text-decoration: none;
        }

        .hm-btn-ghost {
          background: transparent;
          color: rgba(238,238,245,0.5);
          border: 1px solid rgba(255,255,255,0.08) !important;
        }
        .hm-btn-ghost:hover {
          color: #eeeef5;
          background: rgba(255,255,255,0.05);
        }

        .hm-btn-danger {
          background: rgba(232,91,138,0.1);
          color: #e85b8a;
          border: 1px solid rgba(232,91,138,0.2) !important;
        }
        .hm-btn-danger:hover {
          background: rgba(232,91,138,0.18);
        }

        /* ── MAIN ── */
        .hm-main {
          position: relative;
          z-index: 5;
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 60px 72px;
        }

        .hm-center {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          max-width: 560px;
          width: 100%;
          animation: fadeUp 0.7s ease both;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(22px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .hm-icon-wrap {
          width: 64px; height: 64px;
          background: rgba(91,91,214,0.12);
          border: 1px solid rgba(91,91,214,0.2);
          border-radius: 18px;
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 24px;
        }

        .hm-heading {
          font-size: clamp(28px, 4vw, 42px);
          font-weight: 800;
          letter-spacing: -1px;
          line-height: 1.1;
          color: #eeeef5;
          margin-bottom: 12px;
        }

        .hm-heading .hl {
          background: linear-gradient(90deg, #7c7ce8, #2fd4be);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hm-sub {
          font-size: 15px;
          color: rgba(238,238,245,0.45);
          line-height: 1.65;
          margin-bottom: 36px;
          font-weight: 400;
        }

        /* Join card */
        .hm-join-card {
          width: 100%;
          background: #0f0f18;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 16px;
          padding: 28px;
          margin-bottom: 16px;
        }

        .hm-join-label {
          font-size: 12.5px;
          font-weight: 500;
          color: rgba(238,238,245,0.45);
          margin-bottom: 10px;
          text-align: left;
          letter-spacing: 0.1px;
        }

        .hm-join-row {
          display: flex;
          gap: 10px;
        }

        .hm-input-wrap {
          flex: 1;
          position: relative;
          display: flex;
          align-items: center;
        }

        .hm-input-icon {
          position: absolute;
          left: 12px;
          color: rgba(238,238,245,0.25);
          pointer-events: none;
          display: flex;
        }

        .hm-input {
          width: 100%;
          padding: 12px 12px 12px 40px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 10px;
          color: #eeeef5;
          font-size: 14px;
          font-family: 'Outfit', sans-serif;
          font-weight: 400;
          outline: none;
          transition: border-color 0.15s, background 0.15s;
        }

        .hm-input::placeholder { color: rgba(238,238,245,0.22); }

        .hm-input:focus {
          border-color: rgba(91,91,214,0.5);
          background: rgba(91,91,214,0.05);
        }

        .hm-join-btn {
          display: flex;
          align-items: center;
          gap: 7px;
          padding: 12px 24px;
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
          white-space: nowrap;
          flex-shrink: 0;
        }
        .hm-join-btn:hover {
          background: #7c7ce8;
          transform: translateY(-1px);
          box-shadow: 0 6px 24px rgba(91,91,214,0.45);
        }

        /* Quick actions */
        .hm-actions {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          width: 100%;
        }

        .hm-action-card {
          background: #0f0f18;
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: 12px;
          padding: 16px 18px;
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          transition: background 0.15s, border-color 0.15s, transform 0.15s;
          text-decoration: none;
        }
        .hm-action-card:hover {
          background: rgba(255,255,255,0.03);
          border-color: rgba(255,255,255,0.13);
          transform: translateY(-1px);
        }

        .hm-action-icon {
          width: 38px; height: 38px;
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }

        .hm-action-title {
          font-size: 13.5px;
          font-weight: 600;
          color: #eeeef5;
          margin-bottom: 2px;
        }

        .hm-action-sub {
          font-size: 11.5px;
          color: rgba(238,238,245,0.38);
        }

        svg { display: block; }

        @media (max-width: 600px) {
          .hm-nav { padding: 16px 20px; }
          .hm-main { padding: 40px 20px; }
          .hm-join-row { flex-direction: column; }
          .hm-actions { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="hm-root">

        {/* NAV */}
        <nav className="hm-nav">
          <div className="hm-brand">
            <img src="/logo.png" alt="Connectify" style={{ height: '32px', width: 'auto', objectFit: 'contain' }} />
          </div>
          <div className="hm-nav-right">
            <button className="hm-nav-btn hm-btn-ghost" onClick={() => navigate("/history")}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/>
                <path d="M12 7v5l4 2"/>
              </svg>
              History
            </button>
            <button className="hm-nav-btn hm-btn-danger" onClick={() => { localStorage.removeItem("token"); navigate("/auth"); }}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 21H5a2 2 0 01-2-2V5a2 2 0 012-2h4"/>
                <polyline points="16 17 21 12 16 7"/>
                <line x1="21" y1="12" x2="9" y2="12"/>
              </svg>
              Logout
            </button>
          </div>
        </nav>

        {/* MAIN */}
        <main className="hm-main">
          <div className="hm-center">

            <div className="hm-icon-wrap">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#7c7ce8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="23 7 16 12 23 17 23 7"/>
                <rect x="1" y="5" width="15" height="14" rx="2"/>
              </svg>
            </div>

            <h1 className="hm-heading">
              Start or join a<br />
              <span className="hl">video call</span>
            </h1>

            <p className="hm-sub">
              Enter a meeting code to join an existing call,<br />or start a new one instantly.
            </p>

            {/* Join card */}
            <div className="hm-join-card">
              <div className="hm-join-label">Enter meeting code</div>
              <div className="hm-join-row">
                <div className="hm-input-wrap">
                  <span className="hm-input-icon">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
                      <line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/>
                    </svg>
                  </span>
                  <input
                    className="hm-input"
                    type="text"
                    placeholder="e.g. abc-xyz-123"
                    value={meetingCode}
                    onChange={(e) => setMeetingCode(e.target.value)}
                    onKeyDown={handleKeyDown}
                  />
                </div>
                <button className="hm-join-btn" onClick={handleJoinVideoCall}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>
                  </svg>
                  Join
                </button>
              </div>
            </div>

            {/* Quick actions */}
            <div className="hm-actions">
              <div className="hm-action-card" onClick={() => navigate("/history")}>
                <div className="hm-action-icon" style={{ background: 'rgba(91,91,214,0.1)' }}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#7c7ce8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 3v5h5"/><path d="M3.05 13A9 9 0 1 0 6 5.3L3 8"/>
                    <path d="M12 7v5l4 2"/>
                  </svg>
                </div>
                <div>
                  <div className="hm-action-title">Meeting History</div>
                  <div className="hm-action-sub">View past calls</div>
                </div>
              </div>

              <div className="hm-action-card" onClick={handleJoinVideoCall}>
                <div className="hm-action-icon" style={{ background: 'rgba(47,212,190,0.1)' }}>
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#2fd4be" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"/>
                    <polyline points="10 17 15 12 10 7"/>
                    <line x1="15" y1="12" x2="3" y2="12"/>
                  </svg>
                </div>
                <div>
                  <div className="hm-action-title">Quick Join</div>
                  <div className="hm-action-sub">Jump into meeting</div>
                </div>
              </div>
            </div>

          </div>
        </main>
      </div>
    </>
  );
};

export default withAuth(Home);