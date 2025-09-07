import express from "express";
import jwt from "jsonwebtoken";
import path from "path";
import { fileURLToPath } from "url";
const app = express();
app.use(express.json());
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const JWT_SECRET="my-secret-key";
let users=[];
function authenticateToken(req,res,next){
    const token=req.headers.token;
    const decoded=jwt.verify(token,JWT_SECRET);
    if(decoded.username){
        req.username=decoded.username;
        next();
    }
    else{
        res.status(401).json({message:"Invalid token"});
    }
}
app.post("/signup",(req,res)=>{
    const username=req.body.username;
    const password=req.body.password

    users.push({username,password});
    res.json({message:"User created successfully"});
})
app.post("/signin",(req,res)=>{
    const username=req.body.username;
    const password=req.body.password;
    let founduser=users.find(user=>user.username===username);
    if(founduser){
        const token=jwt.sign({username:founduser.username},JWT_SECRET);
        res.json({token});
    }
    else{
        res.status(401).json({message:"Invalid username or password"});
    }
})
app.get("/me",authenticateToken,(req,res)=>{
    // const token=req.headers.token;
    // if (!token) {
    //     return res.status(401).json({ message: "Token missing" }); // Handles missing token
    // }
    // const decoded=jwt.verify(token,JWT_SECRET);
    res.json({username:req.username});
})
app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname, "public", "index.html"));
})
app.listen(3000,()=>{
    console.log("Server is running on port 3000");
})