import axios from "axios";
import { useState, createContext } from "react";
import { useNavigate } from "react-router-dom";

export const AuthContext = createContext({});

const client = axios.create({
  baseURL: "http://localhost:8000/api/v1/users",
});

export const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null);
  const navigate = useNavigate();

  // ================= REGISTER =================
  const handleRegister = async ({ name, username, password }) => {
    try {
      const request = await client.post("/register", {
        name,
        username,
        password,
      });

      if (request.status === 201) {
        return request.data.message || "Signup Successful";
      }
    } catch (e) {
      console.log(e.response?.data);
      throw e.response?.data?.message || "Registration failed";
    }
  };

  // ================= LOGIN =================
  const handleLogin = async ({ username, password }) => {
    try {
      const request = await client.post("/login", {
        username,
        password,
      });

      if (request.status === 200) {
        localStorage.setItem("token", request.data.token);
        setUserData(request.data.user);
        navigate("/home"); // redirect after login
        return "Login Successful";
      }
    } catch (e) {
      console.log(e.response?.data);
      throw e.response?.data?.message || "Login failed";
    }
  };

const getHistoryOfUser = async () => {
  try {
    const request = await client.get("/get_all_activity", {
      params: {                                    // ✅ FIX: params was outside the call
        token: localStorage.getItem("token")
      }
    });
    return request.data;
  } catch (e) {
    console.log(e.response?.data);
    throw e.response?.data?.message || "Failed to fetch history";  // ✅ added error throw
  }
}
const addToUserHistory= async(meetingCode)=>{
try{
  let request = await client.post("/add_to_activity",{
    token: localStorage.getItem("token"),
    meeting_code: meetingCode
  })
  return  request
}
catch(e){
throw e
}
}

  const value = {
    userData,
    setUserData,
    handleRegister,
    handleLogin,
    addToUserHistory,
     getHistoryOfUser, 
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};