const express = require("express");
const path = require("path");

const app = express();

app.use(express.static(path.join(__dirname,"public")));

app.get("/",(req,res)=>{
res.sendFile(path.join(__dirname,"views","home.html"));
});

app.get("/about",(req,res)=>{
res.sendFile(path.join(__dirname,"views","about.html"));
});

app.get("/login",(req,res)=>{
res.sendFile(path.join(__dirname,"views","login.html"));
});

app.get("/register",(req,res)=>{
res.sendFile(path.join(__dirname,"views","register.html"));
});

app.get("/contact",(req,res)=>{
res.sendFile(path.join(__dirname,"views","contact.html"));
});

app.listen(3000,()=>{
console.log("Server running at http://localhost:3000");
});
