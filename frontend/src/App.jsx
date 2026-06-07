import { Routes, Route } from "react-router-dom"
import Landing from "./pages/Landing"
import Auth from "./pages/Auth"
import { AuthProvider } from "./context/AuthContext"
import VideoMeet from "./pages/VideoMeet"

import Home from "./pages/Home"
import History from "./pages/history"


function App() {
  return (
    <AuthProvider>
    <Routes>
      
      <Route path="/" element={<Landing />} />
      <Route path="/auth" element={<Auth />} />
            
                        <Route path="/home" element={< Home/>} />
                        <Route path="/history" element={< History/>} />
  <Route path='/:url' element={<VideoMeet/>}/>
    </Routes>
    </AuthProvider>
  )
}

export default App