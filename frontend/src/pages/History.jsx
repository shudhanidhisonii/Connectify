import React, { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../context/AuthContext.jsx'
import { useNavigate } from 'react-router-dom';

export default function History() {
  const { getHistoryOfUser } = useContext(AuthContext);
  const [meetings, setMeetings] = useState([]);
  const [loading, setLoading] = useState(true);
  const routeTo = useNavigate();

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const history = await getHistoryOfUser();
        setMeetings(history);
      } catch (e) {
        console.log(e);
      } finally {
        setLoading(false);
      }
    };
    fetchHistory();
  }, []);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #07070d; }
        svg { display: block; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }

        .hist-card:hover {
          background: rgba(255,255,255,0.03) !important;
          border-color: rgba(255,255,255,0.13) !important;
          transform: translateY(-1px);
        }
        .hist-back:hover {
          background: rgba(255,255,255,0.05) !important;
          color: #eeeef5 !important;
        }
      `}</style>

      <div style={{ minHeight:'100vh', background:'#07070d', fontFamily:"'Outfit',sans-serif", color:'#eeeef5', position:'relative' }}>

        {/* Glow */}
        <div style={{ position:'fixed', top:'-180px', left:'50%', transform:'translateX(-50%)', width:'700px', height:'500px', background:'radial-gradient(ellipse at center, rgba(91,91,214,0.1) 0%, transparent 70%)', pointerEvents:'none', zIndex:0 }} />

        {/* NAV */}
        <nav style={{ position:'relative', zIndex:20, display:'flex', alignItems:'center', justifyContent:'space-between', padding:'18px 72px', borderBottom:'1px solid rgba(255,255,255,0.08)', background:'rgba(7,7,13,0.9)', backdropFilter:'blur(16px)' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'10px', fontSize:'19px', fontWeight:700, color:'#eeeef5', letterSpacing:'-0.2px' }}>
            <img src="/logo.png" alt="Connectify" style={{ height:'32px', objectFit:'contain' }} />
          </div>
          <button
            className="hist-back"
            onClick={() => routeTo('/home')}
            style={{ display:'flex', alignItems:'center', gap:'7px', padding:'8px 16px', borderRadius:'8px', background:'transparent', border:'1px solid rgba(255,255,255,0.08)', color:'rgba(238,238,245,0.5)', fontSize:'14px', fontWeight:500, fontFamily:"'Outfit',sans-serif", cursor:'pointer', transition:'all 0.15s' }}
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>
            </svg>
            Back to Home
          </button>
        </nav>

        {/* CONTENT */}
        <div style={{ position:'relative', zIndex:5, maxWidth:'680px', margin:'0 auto', padding:'48px 24px' }}>

          {/* Header */}
          <div style={{ marginBottom:'32px' }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:'7px', padding:'5px 12px 5px 8px', borderRadius:'100px', background:'rgba(91,91,214,0.1)', border:'1px solid rgba(91,91,214,0.22)', fontSize:'12.5px', fontWeight:500, color:'#7c7ce8', marginBottom:'16px' }}>
              <div style={{ width:'7px', height:'7px', borderRadius:'50%', background:'#2fd4be' }} />
              Meeting History
            </div>
            <h1 style={{ fontSize:'32px', fontWeight:800, letterSpacing:'-1px', color:'#eeeef5', marginBottom:'8px' }}>Your past calls</h1>
            <p style={{ fontSize:'14px', color:'rgba(238,238,245,0.4)', fontWeight:400 }}>
              {loading ? 'Loading…' : meetings.length === 0 ? 'No meetings yet' : `${meetings.length} meeting${meetings.length !== 1 ? 's' : ''} found`}
            </p>
          </div>

          {/* Loading state */}
          {loading && (
            <div style={{ display:'flex', flexDirection:'column', gap:'12px' }}>
              {[1,2,3].map(i => (
                <div key={i} style={{ height:'80px', borderRadius:'14px', background:'rgba(255,255,255,0.03)', border:'1px solid rgba(255,255,255,0.06)', animation:'pulse 1.5s ease-in-out infinite' }} />
              ))}
              <style>{`@keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }`}</style>
            </div>
          )}

          {/* Empty state */}
          {!loading && meetings.length === 0 && (
            <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', padding:'60px 24px', gap:'14px', color:'rgba(238,238,245,0.2)' }}>
              <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="rgba(238,238,245,0.15)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>
              </svg>
              <div style={{ fontSize:'15px', fontWeight:500 }}>No past meetings</div>
              <div style={{ fontSize:'13px', color:'rgba(238,238,245,0.2)' }}>Start a call from the home page</div>
              <button
                onClick={() => routeTo('/home')}
                style={{ marginTop:'8px', padding:'10px 22px', borderRadius:'10px', background:'#5b5bd6', color:'#fff', fontSize:'14px', fontWeight:600, fontFamily:"'Outfit',sans-serif", border:'none', cursor:'pointer', boxShadow:'0 4px 18px rgba(91,91,214,0.3)' }}
              >
                Go to Home
              </button>
            </div>
          )}

          {/* Meeting cards */}
          {!loading && meetings.length > 0 && (
            <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
              {meetings.map((e, i) => (
                <div
                  key={i}
                  className="hist-card"
                  style={{ background:'#0f0f18', border:'1px solid rgba(255,255,255,0.08)', borderRadius:'14px', padding:'18px 22px', display:'flex', alignItems:'center', justifyContent:'space-between', transition:'all 0.15s', cursor:'default' }}
                >
                  <div style={{ display:'flex', alignItems:'center', gap:'14px' }}>
                    <div style={{ width:'42px', height:'42px', borderRadius:'11px', background:'rgba(91,91,214,0.1)', border:'1px solid rgba(91,91,214,0.18)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#7c7ce8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>
                      </svg>
                    </div>
                    <div>
                      <div style={{ fontSize:'13px', fontWeight:600, color:'#eeeef5', marginBottom:'4px', letterSpacing:'0.2px' }}>
                        {e.meetingCode}
                      </div>
                      <div style={{ display:'flex', alignItems:'center', gap:'5px', fontSize:'12px', color:'rgba(238,238,245,0.38)', fontWeight:400 }}>
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>
                        </svg>
                        {formatDate(e.date)}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => routeTo(`/${e.meetingCode}`)}
                    style={{ display:'flex', alignItems:'center', gap:'6px', padding:'7px 14px', borderRadius:'8px', background:'rgba(91,91,214,0.1)', border:'1px solid rgba(91,91,214,0.2)', color:'#7c7ce8', fontSize:'13px', fontWeight:600, fontFamily:"'Outfit',sans-serif", cursor:'pointer', transition:'background 0.15s', whiteSpace:'nowrap' }}
                    onMouseEnter={e => { e.currentTarget.style.background='rgba(91,91,214,0.2)'; }}
                    onMouseLeave={e => { e.currentTarget.style.background='rgba(91,91,214,0.1)'; }}
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/>
                    </svg>
                    Rejoin
                  </button>
                </div>
              ))}
            </div>
          )}

        </div>
      </div>
    </>
  );
}