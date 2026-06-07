import React, { useEffect, useRef, useState, useCallback, memo } from 'react'
import { io } from "socket.io-client";

// Memoized video tile — never re-renders due to chat state changes
const VideoTile = memo(({ socketId, stream }) => {
  const ref = useRef(null);

  // Attach stream via callback ref so it works regardless of mount timing
  const videoRef = useCallback(node => {
    if (node && stream) {
      node.srcObject = stream;
    }
  }, [stream]);

  return (
    <div
      style={{ flex:'1 1 calc(50% - 4px)', minWidth:'260px', background:'#0f0f18', borderRadius:'14px', overflow:'hidden', aspectRatio:'16/9', border:'1px solid rgba(255,255,255,0.06)' }}
    >
      <video ref={videoRef} autoPlay playsInline style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }} />
    </div>
  );
});

const server_url = "http://localhost:8000";
const connections = {};
const peerConfigConnections = {
  "iceServers": [{ "urls": "stun:stun.l.google.com:19302" }]
}

const VideoMeet = () => {
  var socketRef = useRef();
  let socketIdRef = useRef();
  let localVideoRef = useRef();

  let [videoAvailable, setVideoAvailable] = useState(true);
  let [audioAvailable, setAudioAvailable] = useState(true);
  let [video, setVideo] = useState();
  let [audio, setAudio] = useState();
  let [screen, setScreen] = useState(false);
  let [screenAvailable, setScreenAvailable] = useState();
  let [messages, setMessages] = useState([]);
  let [message, setMessage] = useState("");
  let [newMessages, setNewMessages] = useState(0);
  let [askForUsername, setAskForUsername] = useState(true);
  let [username, setUsername] = useState("");
  let [showModal, setShowModal] = useState(false);

  const videoRef = useRef([]);
  let [videos, setVideos] = useState([]);

  const getPermissions = async () => {
    try {
      const videoPermission = await navigator.mediaDevices.getUserMedia({ video: true });
      setVideoAvailable(!!videoPermission);
      const audioPermission = await navigator.mediaDevices.getUserMedia({ audio: true });
      setAudioAvailable(!!audioPermission);
      setScreenAvailable(!!navigator.mediaDevices.getDisplayMedia);
      if (videoAvailable || audioAvailable) {
        const userMediaStream = await navigator.mediaDevices.getUserMedia({ video: videoAvailable, audio: audioAvailable });
        if (userMediaStream) {
          window.localStream = userMediaStream;
          if (localVideoRef.current) localVideoRef.current.srcObject = userMediaStream;
        }
      }
    } catch (e) { console.log(e); }
  }

  useEffect(() => { getPermissions(); }, []);

  let silence = () => {
    let ctx = new AudioContext();
    let oscillator = ctx.createOscillator();
    let dst = oscillator.connect(ctx.createMediaStreamDestination());
    oscillator.start(); ctx.resume();
    return Object.assign(dst.stream.getAudioTracks()[0], { enabled: false });
  }

  let black = ({ width = 640, height = 480 } = {}) => {
    let canvas = Object.assign(document.createElement("canvas"), { width, height });
    canvas.getContext('2d').fillRect(0, 0, width, height);
    return Object.assign(canvas.captureStream().getVideoTracks()[0], { enabled: false });
  }

  let addTracksToConnection = (connection, stream) => {
    const senders = connection.getSenders();
    stream.getTracks().forEach(track => {
      if (!senders.find(s => s.track && s.track.id === track.id))
        connection.addTrack(track, stream);
    });
  }

  let getUserMediaSuccess = (stream) => {
    try { window.localStream.getTracks().forEach(t => t.stop()); } catch (e) { console.log(e); }
    window.localStream = stream;
    localVideoRef.current.srcObject = stream;
    for (let id in connections) {
      if (id === socketIdRef.current) continue;
      addTracksToConnection(connections[id], window.localStream);
      connections[id].createOffer().then(desc => {
        connections[id].setLocalDescription(desc).then(() =>
          socketRef.current.emit("signal", id, JSON.stringify({ sdp: connections[id].localDescription }))
        ).catch(e => console.log(e));
      });
    }
    stream.getTracks().forEach(track => {
      track.onended = () => {
        setVideo(false); setAudio(false);
        try { localVideoRef.current.srcObject.getTracks().forEach(t => t.stop()); } catch (e) { console.log(e); }
        let bs = (...a) => new MediaStream([black(...a), silence()]);
        window.localStream = bs();
        localVideoRef.current.srcObject = window.localStream;
        for (let id in connections) {
          addTracksToConnection(connections[id], window.localStream);
          connections[id].createOffer().then(desc => {
            connections[id].setLocalDescription(desc).then(() =>
              socketRef.current.emit("signal", id, JSON.stringify({ sdp: connections[id].localDescription }))
            ).catch(e => console.log(e));
          });
        }
      };
    });
  }

  let getUserMedia = () => {
    if ((video && videoAvailable) || (audio && audioAvailable)) {
      navigator.mediaDevices.getUserMedia({ video, audio }).then(getUserMediaSuccess).catch(e => console.log(e));
    } else {
      try { localVideoRef.current.srcObject.getTracks().forEach(t => t.stop()); } catch (e) { console.log(e); }
    }
  }

  useEffect(() => { if (video !== undefined && audio !== undefined) getUserMedia(); }, [audio, video]);

  let gotMessageFromServer = (fromId, message) => {
    var signal = JSON.parse(message);
    if (fromId !== socketIdRef.current) {
      if (signal.sdp) {
        connections[fromId].setRemoteDescription(new RTCSessionDescription(signal.sdp)).then(() => {
          if (signal.sdp.type === "offer") {
            connections[fromId].createAnswer().then(desc => {
              connections[fromId].setLocalDescription(desc).then(() =>
                socketRef.current.emit("signal", fromId, JSON.stringify({ sdp: connections[fromId].localDescription }))
              ).catch(e => console.log(e));
            }).catch(e => console.log(e));
          }
        }).catch(e => console.log(e));
      }
      if (signal.ice) connections[fromId].addIceCandidate(new RTCIceCandidate(signal.ice)).catch(e => console.log(e));
    }
  }

  const addMessage = useCallback((data, sender, socketIdSender) => {
    setMessages(prev => [...prev, { sender, data }]);
    if (socketIdSender !== socketIdRef.current) setNewMessages(prev => prev + 1);
  }, []);

  let connectToSocketServer = () => {
    socketRef.current = io.connect(server_url, { secure: false });
    socketRef.current.on('signal', gotMessageFromServer);
    socketRef.current.on("connect", () => {
      socketRef.current.emit("join-call", window.location.href);
      socketIdRef.current = socketRef.current.id;
      socketRef.current.on("chat-message", addMessage);
      socketRef.current.on("user-left", id => setVideos(v => v.filter(v => v.socketId !== id)));
      socketRef.current.on("user-joined", (id, clients) => {
        clients.forEach(socketListId => {
          if (socketListId === socketIdRef.current || connections[socketListId]) return;
          connections[socketListId] = new RTCPeerConnection(peerConfigConnections);
          connections[socketListId].onicecandidate = e => {
            if (e.candidate) socketRef.current.emit("signal", socketListId, JSON.stringify({ ice: e.candidate }));
          };
          connections[socketListId].ontrack = e => {
            const stream = e.streams[0]; if (!stream) return;
            setVideos(prev => {
              if (prev.find(v => v.stream?.id === stream.id)) return prev;
              if (prev.find(v => v.socketId === socketListId))
                return prev.map(v => v.socketId === socketListId ? { ...v, stream } : v);
              const updated = [...prev, { socketId: socketListId, stream, autoPlay: true, playsInline: true }];
              videoRef.current = updated; return updated;
            });
          };
          if (window.localStream) addTracksToConnection(connections[socketListId], window.localStream);
          else { let bs = (...a) => new MediaStream([black(...a), silence()]); window.localStream = bs(); addTracksToConnection(connections[socketListId], window.localStream); }
        });
        if (id === socketIdRef.current) {
          for (let id2 in connections) {
            if (id2 === socketIdRef.current) continue;
            connections[id2].createOffer().then(desc => {
              connections[id2].setLocalDescription(desc).then(() =>
                socketRef.current.emit("signal", id2, JSON.stringify({ sdp: connections[id2].localDescription }))
              ).catch(e => console.log(e));
            });
          }
        }
      });
    });
  }

  let getMedia = () => {
    if (!username.trim()) return;
    setVideo(videoAvailable); setAudio(audioAvailable);
    setAskForUsername(false); connectToSocketServer();
  }

  let handleVideo = () => setVideo(!video);
  let handleAudio = () => setAudio(!audio);

  let handleEndCall = () => {
    try {
      if (window.localStream) window.localStream.getTracks().forEach(t => t.stop());
      if (localVideoRef.current?.srcObject) { localVideoRef.current.srcObject.getTracks().forEach(t => t.stop()); localVideoRef.current.srcObject = null; }
    } catch (e) { console.log(e); }
    for (let id in connections) { connections[id].close(); delete connections[id]; }
    if (socketRef.current) socketRef.current.disconnect();
    setVideos([]); setAskForUsername(true); setVideo(undefined); setAudio(undefined);
    setScreen(false); setMessages([]); setNewMessages(0); setShowModal(false);
  }

  let getDisplayMediaSuccess = (stream) => {
    try { window.localStream.getTracks().forEach(t => t.stop()); } catch (e) { console.log(e); }
    window.localStream = stream; localVideoRef.current.srcObject = stream;
    for (let id in connections) {
      if (id === socketIdRef.current) continue;
      addTracksToConnection(connections[id], window.localStream);
      connections[id].createOffer().then(desc => {
        connections[id].setLocalDescription(desc).then(() =>
          socketRef.current.emit("signal", id, JSON.stringify({ sdp: connections[id].localDescription }))
        ).catch(e => console.log(e));
      });
    }
    stream.getTracks().forEach(track => { track.onended = () => { setScreen(false); getUserMedia(); }; });
  }

  let getDisplayMedia = () => {
    if (screen && navigator.mediaDevices.getDisplayMedia)
      navigator.mediaDevices.getDisplayMedia({ video: true, audio: true }).then(getDisplayMediaSuccess).catch(e => console.log(e));
  }

  useEffect(() => { if (screen !== undefined) getDisplayMedia(); }, [screen]);
  let handleScreen = () => setScreen(!screen);

  let sendMessage = () => {
    if (!message.trim()) return;
    socketRef.current.emit("chat-message", message, username);
    setMessage("");
  }

  /* ── CONTROL BUTTON ── */
  const Ctrl = ({ onClick, bg, stroke, title, children }) => (
    <button
      title={title}
      onClick={onClick}
      style={{
        width: '48px', height: '48px', borderRadius: '50%', border: 'none',
        cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: bg, transition: 'transform 0.15s, filter 0.15s', flexShrink: 0,
      }}
      onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
      onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
    >
      {children}
    </button>
  );

  /* ── SVG ICONS ── */
  const IconMicOn    = () => <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#7c7ce8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z"/><path d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8"/></svg>;
  const IconMicOff   = () => <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#e85b8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 005.12 2.12M15 9.34V4a3 3 0 00-5.94-.6"/><path d="M17 16.95A7 7 0 015 12v-2m14 0v2a7 7 0 01-.11 1.23M12 19v4M8 23h8"/></svg>;
  const IconCamOn    = () => <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#2fd4be" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>;
  const IconCamOff   = () => <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#e85b8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 16v1a2 2 0 01-2 2H3a2 2 0 01-2-2V7a2 2 0 012-2h2m5.66 0H14a2 2 0 012 2v3.34l1 1L23 7v10"/><line x1="1" y1="1" x2="23" y2="23"/></svg>;
  const IconShareOn  = () => <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>;
  const IconShareOff = () => <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="rgba(238,238,245,0.5)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>;
  const IconChat     = (active) => <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke={active ? '#7c7ce8' : 'rgba(238,238,245,0.5)'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>;
  const IconEnd      = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e85b8a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10.68 13.31a16 16 0 003.41 2.6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7 2 2 0 011.72 2v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.42 19.42 0 01-3.33-3.33"/><line x1="1" y1="1" x2="23" y2="23"/></svg>;
  const IconSend     = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>;
  const IconUser     = () => <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>;
  const IconVideo    = () => <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #07070d; }
        svg { display: block; }
        ::-webkit-scrollbar { width: 4px; height: 4px; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }
        ::-webkit-scrollbar-track { background: transparent; }

        .vm-lobby-input:focus {
          border-color: rgba(91,91,214,0.5) !important;
          background: rgba(91,91,214,0.05) !important;
          outline: none;
        }
        .vm-chat-input:focus {
          border-color: rgba(91,91,214,0.4) !important;
          outline: none;
        }
        .vm-lobby-btn:hover { background: #7c7ce8 !important; transform: translateY(-1px); }
        .vm-video-tile video { width: 100%; height: 100%; object-fit: cover; display: block; }
      `}</style>

      <div style={{ minHeight:'100vh', background:'#07070d', fontFamily:"'Outfit',sans-serif", color:'#eeeef5', display:'flex', flexDirection:'column', position:'relative' }}>

        {askForUsername ? (
          /* ───── LOBBY ───── */
          <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'40px 24px', minHeight:'100vh' }}>
            <div style={{ width:'100%', maxWidth:'460px', background:'#0f0f18', border:'1px solid rgba(255,255,255,0.08)', borderRadius:'20px', padding:'36px', display:'flex', flexDirection:'column', alignItems:'center', gap:'20px' }}>

              {/* Brand */}
              <img src="/logo.png" alt="Connectify" style={{ height:'34px', objectFit:'contain' }} />

              {/* Heading */}
              <div style={{ textAlign:'center' }}>
                <div style={{ fontSize:'22px', fontWeight:700, color:'#eeeef5', letterSpacing:'-0.3px' }}>Ready to join?</div>
                <div style={{ fontSize:'14px', color:'rgba(238,238,245,0.4)', marginTop:'5px', fontWeight:400 }}>Enter your name and preview your camera</div>
              </div>

              {/* Camera preview */}
              <div style={{ width:'100%', borderRadius:'12px', overflow:'hidden', background:'#000', aspectRatio:'16/9', border:'1px solid rgba(255,255,255,0.07)' }}>
                <video ref={localVideoRef} style={{ width:'100%', height:'100%', objectFit:'cover', transform:'scaleX(-1)', display:'block' }} autoPlay muted playsInline />
              </div>

              {/* Name input */}
              <div style={{ width:'100%' }}>
                <div style={{ fontSize:'12px', fontWeight:500, color:'rgba(238,238,245,0.45)', marginBottom:'8px' }}>Display name</div>
                <div style={{ position:'relative', display:'flex', alignItems:'center' }}>
                  <span style={{ position:'absolute', left:'12px', color:'rgba(238,238,245,0.25)', display:'flex', pointerEvents:'none' }}>
                    <IconUser />
                  </span>
                  <input
                    className="vm-lobby-input"
                    style={{ width:'100%', padding:'12px 12px 12px 40px', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)', borderRadius:'10px', color:'#eeeef5', fontSize:'14px', fontFamily:"'Outfit',sans-serif", transition:'border-color 0.15s, background 0.15s' }}
                    type="text"
                    placeholder="Your name"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && getMedia()}
                  />
                </div>
              </div>

              {/* Join button */}
              <button
                className="vm-lobby-btn"
                style={{ width:'100%', padding:'13px', borderRadius:'10px', background:'#5b5bd6', color:'#fff', fontSize:'15px', fontWeight:600, fontFamily:"'Outfit',sans-serif", border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', gap:'8px', boxShadow:'0 4px 18px rgba(91,91,214,0.3)', transition:'background 0.15s, transform 0.15s' }}
                onClick={getMedia}
              >
                <IconVideo />
                Join Now
              </button>

            </div>
          </div>

        ) : (
          /* ───── MEETING ───── */
          <div style={{ flex:1, display:'flex', height:'100vh', overflow:'hidden' }}>

            {/* Video grid */}
            <div style={{ flex:1, display:'flex', flexWrap:'wrap', gap:'8px', padding:'16px 16px 80px 16px', alignContent:'flex-start', overflowY:'auto', background:'#07070d' }}>
              {videos.length === 0 && (
                <div style={{ width:'100%', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', height:'60vh', gap:'14px', color:'rgba(238,238,245,0.2)' }}>
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="rgba(238,238,245,0.15)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/>
                    <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
                  </svg>
                  <span style={{ fontSize:'14px', fontWeight:400 }}>Waiting for others to join…</span>
                </div>
              )}
              {videos.map(v => (
                <VideoTile key={v.socketId} socketId={v.socketId} stream={v.stream} />
              ))}
            </div>

            {/* Chat panel */}
            {showModal && (
              <div style={{ width:'300px', flexShrink:0, background:'#0f0f18', borderLeft:'1px solid rgba(255,255,255,0.08)', display:'flex', flexDirection:'column', height:'calc(100vh - 76px)' }}>
                <div style={{ padding:'16px 18px', borderBottom:'1px solid rgba(255,255,255,0.07)', display:'flex', alignItems:'center', justifyContent:'space-between' }}>
                  <span style={{ fontSize:'15px', fontWeight:600, color:'#eeeef5' }}>Chat</span>
                  <button onClick={() => setShowModal(false)} style={{ background:'none', border:'none', cursor:'pointer', color:'rgba(238,238,245,0.35)', display:'flex', padding:'4px' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                    </svg>
                  </button>
                </div>

                <div style={{ flex:1, overflowY:'auto', padding:'14px', display:'flex', flexDirection:'column', gap:'10px' }}>
                  {messages.length === 0 && (
                    <div style={{ textAlign:'center', color:'rgba(238,238,245,0.2)', fontSize:'13px', marginTop:'24px' }}>No messages yet</div>
                  )}
                  {messages.map((msg, i) => (
                    <div key={i} style={{ padding:'9px 12px', borderRadius:'10px', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.06)' }}>
                      <div style={{ fontSize:'11px', fontWeight:600, color:'#7c7ce8', marginBottom:'3px' }}>{msg.sender}</div>
                      <div style={{ fontSize:'13px', color:'rgba(238,238,245,0.8)', lineHeight:1.5 }}>{msg.data}</div>
                    </div>
                  ))}
                </div>

                <div style={{ padding:'12px 14px', borderTop:'1px solid rgba(255,255,255,0.07)', display:'flex', gap:'8px' }}>
                  <input
                    className="vm-chat-input"
                    style={{ flex:1, padding:'9px 12px', background:'rgba(255,255,255,0.04)', border:'1px solid rgba(255,255,255,0.08)', borderRadius:'8px', color:'#eeeef5', fontSize:'13px', fontFamily:"'Outfit',sans-serif", transition:'border-color 0.15s' }}
                    placeholder="Type a message…"
                    value={message}
                    onChange={e => { e.stopPropagation(); setMessage(e.target.value); }}
                    onKeyDown={e => { e.stopPropagation(); if (e.key === 'Enter') sendMessage(); }}
                  />
                  <button
                    onClick={sendMessage}
                    style={{ width:'36px', height:'36px', borderRadius:'8px', background:'#5b5bd6', border:'none', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}
                  >
                    <IconSend />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Local video PiP (only during call) ── */}
        {!askForUsername && (
          <div style={{ position:'fixed', bottom:'88px', left:'20px', width:'196px', borderRadius:'12px', overflow:'hidden', border:'2px solid rgba(91,91,214,0.4)', zIndex:30, background:'#000', boxShadow:'0 8px 28px rgba(0,0,0,0.6)' }}>
            <video ref={localVideoRef} style={{ width:'100%', display:'block', transform:'scaleX(-1)' }} autoPlay muted playsInline />
          </div>
        )}

        {/* ── Controls bar (only during call) ── */}
        {!askForUsername && (
          <div style={{ position:'fixed', bottom:0, left:0, right:0, zIndex:20, display:'flex', alignItems:'center', justifyContent:'center', gap:'10px', padding:'14px 24px', background:'rgba(7,7,13,0.95)', backdropFilter:'blur(16px)', borderTop:'1px solid rgba(255,255,255,0.07)' }}>

            {/* Mic */}
            <Ctrl title={audio ? 'Mute' : 'Unmute'} onClick={handleAudio} bg={audio ? 'rgba(91,91,214,0.15)' : 'rgba(232,91,138,0.15)'}>
              {audio ? <IconMicOn /> : <IconMicOff />}
            </Ctrl>

            {/* Camera */}
            <Ctrl title={video ? 'Stop Camera' : 'Start Camera'} onClick={handleVideo} bg={video ? 'rgba(47,212,190,0.15)' : 'rgba(232,91,138,0.15)'}>
              {video ? <IconCamOn /> : <IconCamOff />}
            </Ctrl>

            {/* Screen share */}
            {screenAvailable && (
              <Ctrl title={screen ? 'Stop Sharing' : 'Share Screen'} onClick={handleScreen} bg={screen ? 'rgba(245,158,11,0.18)' : 'rgba(255,255,255,0.07)'}>
                {screen ? <IconShareOn /> : <IconShareOff />}
              </Ctrl>
            )}

            {/* Chat with badge */}
            <div style={{ position:'relative' }}>
              <Ctrl title="Chat" onClick={() => { setShowModal(!showModal); setNewMessages(0); }} bg={showModal ? 'rgba(91,91,214,0.25)' : 'rgba(255,255,255,0.07)'}>
                {IconChat(showModal)}
              </Ctrl>
              {newMessages > 0 && (
                <div style={{ position:'absolute', top:'-4px', right:'-4px', minWidth:'18px', height:'18px', borderRadius:'9px', background:'#e85b8a', color:'#fff', fontSize:'10px', fontWeight:700, display:'flex', alignItems:'center', justifyContent:'center', padding:'0 4px', fontFamily:"'Outfit',sans-serif" }}>
                  {newMessages > 99 ? '99+' : newMessages}
                </div>
              )}
            </div>

            {/* Divider */}
            <div style={{ width:'1px', height:'32px', background:'rgba(255,255,255,0.08)', margin:'0 4px' }} />

            {/* End call */}
            <Ctrl title="End Call" onClick={handleEndCall} bg="rgba(232,91,138,0.18)">
              <IconEnd />
            </Ctrl>

          </div>
        )}

      </div>
    </>
  );
}

export default VideoMeet;