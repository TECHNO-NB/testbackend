const express=require("express")



const app=express();



app.use("/",(req,res)=>{
    console.log("Server is running")
    res.send("Server is working")
})

app.listen(3000,()=>{
    console.log("Server is running at port " + 3000)
})