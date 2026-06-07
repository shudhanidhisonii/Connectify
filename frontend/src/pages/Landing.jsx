import React, { useEffect, useRef } from 'react'
import { Link } from "react-router-dom";

const Landing = () => {
  const orbRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!orbRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      orbRef.current.style.transform = `translate(${x}px, ${y}px)`;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
        @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700;900&family=Syne:wght@400;600;700;800&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg: #0a0a0f;
          --surface: #13131a;
          --border: rgba(255,255,255,0.07);
          --accent: #6c63ff;
          --accent2: #ff6584;
          --accent3: #43e8d8;
          --text: #f0f0f8;
          --muted: rgba(240,240,248,0.5);
          --font-display: 'Syne', sans-serif;
          --font-body: 'DM Sans', sans-serif;
        }

        body { background: var(--bg); color: var(--text); }

        .connectify-root {
          min-height: 100vh;
          background: var(--bg);
          font-family: var(--font-body);
          overflow: hidden;
          position: relative;
        }

        /* Animated background blobs */
        .bg-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.18;
          pointer-events: none;
          animation: blobFloat 8s ease-in-out infinite alternate;
        }
        .bg-blob-1 {
          width: 500px; height: 500px;
          background: var(--accent);
          top: -120px; left: -100px;
          animation-delay: 0s;
        }
        .bg-blob-2 {
          width: 400px; height: 400px;
          background: var(--accent2);
          bottom: -80px; right: -60px;
          animation-delay: 2s;
        }
        .bg-blob-3 {
          width: 300px; height: 300px;
          background: var(--accent3);
          top: 40%; left: 55%;
          animation-delay: 4s;
        }

        @keyframes blobFloat {
          0% { transform: translate(0, 0) scale(1); }
          100% { transform: translate(20px, -30px) scale(1.08); }
        }



        /* NAV */
        .nav {
          position: relative;
          z-index: 10;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 24px 48px;
          border-bottom: 1px solid var(--border);
          backdrop-filter: blur(12px);
          background: rgba(10,10,15,0.6);
        }
.logo-img {
  width: 40px;
  height: 40px;
  object-fit: contain;
}
        .nav-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          font-family: Roboto;
          font-size: 22px;
         
          letter-spacing: -0.5px;
          color: var(--text);
        }

        .nav-brand-icon {
          width: 36px; height: 36px;
          background: linear-gradient(135deg, var(--accent), var(--accent3));
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .nav-link {
          padding: 8px 18px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 500;
          color: var(--muted);
          cursor: pointer;
          transition: color 0.2s, background 0.2s;
          text-decoration: none;
          display: flex; align-items: center; gap: 6px;
        }
        .nav-link:hover {
          color: var(--text);
          background: rgba(255,255,255,0.06);
        }

        .nav-btn-login {
          padding: 8px 20px;
          border-radius: 8px;
          background: rgba(108,99,255,0.15);
          border: 1px solid rgba(108,99,255,0.4);
          color: var(--accent);
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s, transform 0.2s;
          display: flex; align-items: center; gap: 6px;
        }
        .nav-btn-login:hover {
          background: rgba(108,99,255,0.25);
          border-color: var(--accent);
          transform: translateY(-1px);
        }

        /* HERO */
        .hero {
          position: relative;
          z-index: 5;
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          min-height: calc(100vh - 85px);
          padding: 0 48px;
          gap: 60px;
        }

        .hero-left {
          animation: fadeSlideUp 0.9s cubic-bezier(0.16,1,0.3,1) both;
          margin-top:70px;
          margin-left:30px;
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          border-radius: 100px;
          background: rgba(108,99,255,0.1);
          border: 1px solid rgba(108,99,255,0.25);
          font-size: 13px;
          font-weight: 500;
          color: rgba(108,99,255,0.9);
          margin-bottom: 28px;
        }

        .hero-badge-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--accent);
          animation: pulse 2s ease-in-out infinite;
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }

        .hero-title {
          font-family: var(--font-display);
          font-size: clamp(42px, 5vw, 72px);
          font-weight: 800;
          line-height: 1.05;
          letter-spacing: -2px;
          color: var(--text);
          margin-bottom: 20px;
        }

        .hero-title .highlight {
          background: linear-gradient(135deg, var(--accent), var(--accent3));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-sub {
          font-size: 17px;
          color: var(--muted);
          line-height: 1.65;
          max-width: 440px;
          margin-bottom: 40px;
          font-weight: 300;
        }

        .hero-cta-group {
          display: flex;
          gap: 14px;
          align-items: center;
          flex-wrap: wrap;
        }

        .cta-primary {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 14px 28px;
          border-radius: 12px;
          background: linear-gradient(135deg, var(--accent), #8b5cf6);
          color: #fff;
          font-size: 15px;
          font-weight: 600;
          text-decoration: none;
          transition: transform 0.2s, box-shadow 0.2s;
          box-shadow: 0 4px 24px rgba(108,99,255,0.35);
          font-family: var(--font-body);
        }
        .cta-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 32px rgba(108,99,255,0.5);
        }

        .cta-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 14px 24px;
          border-radius: 12px;
          background: transparent;
          border: 1px solid var(--border);
          color: var(--muted);
          font-size: 15px;
          font-weight: 500;
          text-decoration: none;
          transition: color 0.2s, border-color 0.2s, background 0.2s;
          font-family: var(--font-body);
        }
        .cta-secondary:hover {
          color: var(--text);
          border-color: rgba(255,255,255,0.2);
          background: rgba(255,255,255,0.04);
        }

        /* Stats row */
        .stats-row {
          display: flex;
          gap: 32px;
          margin-top: 48px;
          padding-top: 32px;
          border-top: 1px solid var(--border);
        }

        .stat-item { text-align: left; }
        .stat-num {
          font-family: var(--font-display);
          font-size: 26px;
          font-weight: 800;
          color: var(--text);
          letter-spacing: -1px;
        }
        .stat-num span { color: var(--accent); }
        .stat-label {
          font-size: 12px;
          color: var(--muted);
          margin-top: 2px;
          font-weight: 400;
        }

        /* HERO RIGHT - visual card */
        .hero-right {
          position: relative;
          animation: fadeSlideUp 0.9s cubic-bezier(0.16,1,0.3,1) 0.2s both;
        }

        .video-card-stack {
          position: relative;
          width: 100%;
          max-width: 480px;
          margin: 0 auto;
        }

        .video-card {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 20px;
          overflow: hidden;
          position: relative;
        }

        .video-card-header {
          padding: 14px 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-bottom: 1px solid var(--border);
        }

        .video-card-title {
          font-size: 13px;
          font-weight: 600;
          color: var(--text);
          display: flex; align-items: center; gap: 8px;
        }

        .live-badge {
          padding: 2px 8px;
          border-radius: 4px;
          background: rgba(255,101,132,0.15);
          border: 1px solid rgba(255,101,132,0.3);
          color: var(--accent2);
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.5px;
        }

        .avatar-row {
          display: flex;
          gap: -4px;
        }

        .avatar {
          width: 28px; height: 28px;
          border-radius: 50%;
          border: 2px solid var(--surface);
          margin-left: -6px;
          display: flex; align-items: center; justify-content: center;
          font-size: 11px;
          font-weight: 700;
          color: #fff;
        }
        .av1 { background: linear-gradient(135deg, #6c63ff, #43e8d8); }
        .av2 { background: linear-gradient(135deg, #ff6584, #ffa96a); }
        .av3 { background: linear-gradient(135deg, #43e8d8, #4ade80); }
        .av4 { background: linear-gradient(135deg, #f59e0b, #ef4444); }

        .video-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
          padding: 12px;
        }

        .video-tile {
          border-radius: 12px;
          aspect-ratio: 4/3;
          position: relative;
          overflow: hidden;
          display: flex;
          align-items: flex-end;
          justify-content: flex-start;
        }
        .vt1 { background: linear-gradient(135deg, #1a1a2e, #6c63ff33); }
        .vt2 { background: linear-gradient(135deg, #1a1a2e, #ff658433); }
        .vt3 { background: linear-gradient(135deg, #1a1a2e, #43e8d833); }
        .vt4 { background: linear-gradient(135deg, #1a1a2e, #f59e0b33); }

        .video-tile-avatar {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .tile-av {
          width: 44px; height: 44px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 16px;
          font-weight: 800;
          color: #fff;
        }
        .tile-av-1 { background: linear-gradient(135deg, #6c63ff, #43e8d8); }
        .tile-av-2 { background: linear-gradient(135deg, #ff6584, #ffa96a); }
        .tile-av-3 { background: linear-gradient(135deg, #43e8d8, #4ade80); }
        .tile-av-4 { background: linear-gradient(135deg, #f59e0b, #ef4444); }

        .video-tile-label {
          position: absolute;
          bottom: 8px; left: 8px;
          font-size: 11px;
          font-weight: 500;
          color: rgba(255,255,255,0.8);
          background: rgba(0,0,0,0.45);
          backdrop-filter: blur(6px);
          padding: 2px 8px;
          border-radius: 6px;
        }

        .mic-off {
          position: absolute;
          top: 8px; right: 8px;
          width: 22px; height: 22px;
          background: rgba(255,101,132,0.2);
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
        }

        .video-card-footer {
          padding: 14px 18px;
          border-top: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 14px;
        }

        .ctrl-btn {
          width: 40px; height: 40px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: transform 0.2s;
        }
        .ctrl-btn:hover { transform: scale(1.1); }
        .ctrl-mic { background: rgba(108,99,255,0.15); color: var(--accent); }
        .ctrl-cam { background: rgba(67,232,216,0.15); color: var(--accent3); }
        .ctrl-share { background: rgba(240,240,248,0.08); color: var(--muted); }
        .ctrl-end { background: rgba(255,101,132,0.15); color: var(--accent2); }

        /* Floating mini-card */
        .float-card {
          position: absolute;
          bottom: -24px;
          left: -32px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 12px 16px;
          display: flex;
          align-items: center;
          gap: 10px;
          backdrop-filter: blur(16px);
          box-shadow: 0 8px 32px rgba(0,0,0,0.4);
          animation: floatAnim 3s ease-in-out infinite alternate;
        }

        .float-card-2 {
          position: absolute;
          top: -20px;
          right: -28px;
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 14px;
          padding: 10px 14px;
          display: flex;
          align-items: center;
          gap: 8px;
          backdrop-filter: blur(16px);
          box-shadow: 0 8px 32px rgba(0,0,0,0.4);
          animation: floatAnim 3.5s ease-in-out 1s infinite alternate;
        }

       

        .float-icon {
          width: 32px; height: 32px;
          border-radius: 8px;
          display: flex; align-items: center; justify-content: center;
        }

        .float-text-main { font-size: 13px; font-weight: 600; color: var(--text); }
        .float-text-sub { font-size: 11px; color: var(--muted); }

        /* Features bar */
        .features-strip {
          position: relative;
          z-index: 5;
          border-top: 1px solid var(--border);
          padding: 28px 48px;
          display: flex;
          gap: 0;
          background: rgba(10,10,15,0.7);
          backdrop-filter: blur(12px);
        }

        .feature-item {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 0 24px;
          border-right: 1px solid var(--border);
        }
        .feature-item:first-child { padding-left: 0; }
        .feature-item:last-child { border-right: none; }

        .feature-icon {
          width: 38px; height: 38px;
          border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }

        .feature-text-main { font-size: 14px; font-weight: 600; color: var(--text); }
        .feature-text-sub { font-size: 12px; color: var(--muted); }

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* SVG icons inline */
        svg { display: block; }

        @media (max-width: 768px) {
          .hero { grid-template-columns: 1fr; padding: 32px 24px; gap: 40px; min-height: auto; padding-top: 48px; }
          .hero-right { display: none; }
          .nav { padding: 16px 24px; }
          .stats-row { gap: 20px; }
          .features-strip { flex-direction: column; gap: 16px; padding: 24px; }
          .feature-item { border-right: none; border-bottom: 1px solid var(--border); padding: 0 0 16px 0; }
          .feature-item:last-child { border-bottom: none; }
        }
      `}</style>

      <div className="connectify-root">
        {/* Background elements */}
        <div className="bg-blob bg-blob-1" />
        <div className="bg-blob bg-blob-2" />
        <div className="bg-blob bg-blob-3" />
       

        {/* NAV */}
        <nav className="nav">
          <div className="nav-brand">
            <div className="nav-brand-icon">
             
               <img src="/logo.png" alt="Connectify Logo" className="logo-img" />
            
            </div>
            Connectify
          </div>
          <div className="nav-actions">
            <a className="nav-link" href="#">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
              </svg>
              Join as Guest
            </a>
            <a className="nav-link" href="#">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/>
              </svg>
              Register
            </a>
            <button className="nav-btn-login">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/>
              </svg>
              Login
            </button>
          </div>
        </nav>

        {/* HERO */}
        <section className="hero">
          <div className="hero-left">
           

            <h1 className="hero-title">
              <span className="highlight">Connect</span><br />
              with those<br />
              who matter
            </h1>

            <p className="hero-sub">
              Connectify brings your world closer — seamless HD video calls, instant screen sharing, and real-time collaboration. No friction, just connection.
            </p>

            <div className="hero-cta-group">
              <Link to="/auth" className="cta-primary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
                </svg>
                Start a Call
              </Link>
              <a href="#" className="cta-secondary">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                Join with code
              </a>
            </div>

            <div className="stats-row">
              <div className="stat-item">
                <div className="stat-num">2M<span>+</span></div>
                <div className="stat-label">Active users</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">99<span>.9%</span></div>
                <div className="stat-label">Uptime SLA</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">180<span>+</span></div>
                <div className="stat-label">Countries</div>
              </div>
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="hero-right" ref={orbRef}>
            <div className="video-card-stack">

              <div className="video-card">
                <div className="video-card-header">
                  <div className="video-card-title">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6c63ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
                    </svg>
                    Team Standup
                    <span className="live-badge">● LIVE</span>
                  </div>
                  <div className="avatar-row">
                    <div className="avatar av1">A</div>
                    <div className="avatar av2">B</div>
                    <div className="avatar av3">C</div>
                    <div className="avatar av4">+3</div>
                  </div>
                </div>

                <div className="video-grid">
                  {[
                    {cls:'vt1 tile-av-1', letter:'A', name:'Alex', muted:false},
                    {cls:'vt2 tile-av-2', letter:'B', name:'Bella', muted:true},
                    {cls:'vt3 tile-av-3', letter:'C', name:'Chris', muted:false},
                    {cls:'vt4 tile-av-4', letter:'D', name:'Diana', muted:false},
                  ].map((p,i) => (
                    <div key={i} className={`video-tile ${p.cls.split(' ')[0]}`}>
                      <div className="video-tile-avatar">
                        <div className={`tile-av ${p.cls.split(' ')[1]}`}>{p.letter}</div>
                      </div>
                      {p.muted && (
                        <div className="mic-off">
                          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#ff6584" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 005.12 2.12M15 9.34V4a3 3 0 00-5.94-.6"/><path d="M17 16.95A7 7 0 015 12v-2m14 0v2a7 7 0 01-.11 1.23M12 19v4M8 23h8"/>
                          </svg>
                        </div>
                      )}
                      <div className="video-tile-label">{p.name}</div>
                    </div>
                  ))}
                </div>

                <div className="video-card-footer">
                  <div className="ctrl-btn ctrl-mic">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8"/>
                    </svg>
                  </div>
                  <div className="ctrl-btn ctrl-cam">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>
                    </svg>
                  </div>
                  <div className="ctrl-btn ctrl-share">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/>
                    </svg>
                  </div>
                  <div className="ctrl-btn ctrl-end">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M10.68 13.31a16 16 0 003.41 2.6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7 2 2 0 011.72 2v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.42 19.42 0 01-3.33-3.33"/><line x1="1" y1="1" x2="23" y2="23"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Floating bottom-left card */}
              <div className="float-card">
                <div className="float-icon" style={{background:'rgba(108,99,255,0.15)'}}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6c63ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
                  </svg>
                </div>
                <div>
                  <div className="float-text-main">Chat &amp; React</div>
                  <div className="float-text-sub">Real-time messaging</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES STRIP */}
        <div className="features-strip">
          {[
            { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6c63ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>, bg:'rgba(108,99,255,0.12)', label:'Screen Share', sub:'One-click sharing' },
            { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#43e8d8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>, bg:'rgba(67,232,216,0.12)', label:'End-to-End Encrypted', sub:'Always private' },
            { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff6584" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>, bg:'rgba(255,101,132,0.12)', label:'Up to 100 People', sub:'Group calls' },
            { icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>, bg:'rgba(245,158,11,0.12)', label:'Instant Join', sub:'No downloads needed' },
          ].map((f,i) => (
            <div key={i} className="feature-item">
              <div className="feature-icon" style={{background: f.bg}}>{f.icon}</div>
              <div>
                <div className="feature-text-main">{f.label}</div>
                <div className="feature-text-sub">{f.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Landing;