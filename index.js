// console.log("hello, world");
// console.log("this is a simple node.js application"); // node index.js --> inside termianal

// var student = {
// name: "student"
// }

// console.log("student", student)  // node index.js --> inside termianal

// localhost = ipconfig's ip

// import espress from "express";

// const app = express();
// const port = 3000; // 5000 , any port not being used

// app.get("/", (req,res)=>{ // "/" --> route => localhost:3000 , all ysytem infomration from where request has bneen hAS BEEN HIT
//     res.send("hello world") // show it on route 
// });

// app.listen(port, ()=>{ // port = 3000 
//     console.log(`example app is lsitening on port ${port}`)
// })


import express from "express";

const app = express();

app.get('/', (req, res)=>{
    res.send("helo world")
})

app.get('/users', (req, res)=>{
    res.send([
        {
            user: "student",
            age:17,
            student:"chu"
        },
        {
            user: "student",
            age:17,
            student:"chu"
        },
        {
            user: "student",
            age:17,
            student:"chu"
        }
    ])
})

app.post('/',(req,res)=>{
    res.send('hello world from POST')
})

// fethch("",{
// headers:,
// methods:,
// body:
// })

app.listen(3000, ()=>{
console.log("server is runninfg")
})

