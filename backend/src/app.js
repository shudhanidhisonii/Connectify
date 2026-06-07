import express from "express"
import {createServer} from "node:http"

import {Server} from  "socket.io"


import mongoose from  "mongoose"
import {connectToSocket} from "./controllers/socketManager.js"
import cors from "cors"

import userRoutes from  "./routes/user.routes.js"

const app =express()
const server = createServer(app)

const io= connectToSocket(server)


app.set("port",( process.env.PORT || 8000))
// app.set("/home")
app.use(cors())
app.use(express.json({limit:"40kb"}))
app.use(express.urlencoded({limit:"400kb", extended:true}))

app.use("/api/v1/users", userRoutes)
// app.use("/api/v2/users", newUserRoutes)

app.get("/home",(req,res)=>{
    return res.json ({"hello":"World"})
});

const start = async()=>{
const connectionDb = await mongoose.connect("mongodb+srv://imshudhanidhisoni_db_user:Anushkasonii18@cluster0.nxwsytw.mongodb.net/?appName=Cluster0")
console.log(`MONGO Connected DB Host: ${connectionDb.connection.host}`)
    server.listen(app.get("port"),()=>{
        console.log("listening on port 8000")
    })
}
start()