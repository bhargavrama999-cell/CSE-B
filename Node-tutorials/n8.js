
const express = require("express");
const app = express();

app.use(express.json());

app.use(express.urlencoded({extended:true}));

let feedbacks = [];
app.post("/feedback",(req,res)=>{
     feedbacks.push(req.body);
     res.send("Feedback submitted successfully");
});
app.get("/feedback",(req,res)=>{

     res.json(feedbacks);
});
app.listen("3000",()=>{
     console.log("Server running on http://localhost:3000");
})
