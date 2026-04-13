const express = require("express");
const app = express();
app.get("/",(req,res)=>{
    res.send("Welcome to Home page");
});
app.get("/about",(req,res)=>{
    res.send("This is about page");
});
app.get("/contact",(req,res)=>{
  res.send("<span style='color:red'>Bhargav ram<br>bhargavrama999@gmail.com<br>7660004177");
});

app.listen(3000,()=>{
     console.log("Server running on http://localhost:3000");
})

