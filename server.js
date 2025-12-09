import express from 'express';
import sendHelloWorld from './hello.js';

const app = express();
const port=8080;
app.listen(port,()=>{
    console.log("Server is running on port 8080");
});
app.get("/home",async(req,res)=>{
   res.send ("Integrating workflow");
});
app.get("/checking",async(req,res)=>{
   res.send("hello krishna");
});
app.get("/cicd", sendHelloWorld);
