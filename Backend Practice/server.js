import express from 'express';
import 'dotenv/config';
import cors from "cors";

let port = process.env.PORT
let app = express();
app.use(express.json())

app.use(cors({
  origin: "http://localhost:5173"
}));

let allData = [];

app.post('/', (req, res)=>{
    let data = req.body;
    allData.push(data)
    res.send("Data Send Successfully", allData)
})

app.get('/', (req, res)=>{
    res.send(allData)
})

app.delete('/delete/:id', (req, res)=>{
    let {id} = req.params;

    allData = allData.filter(user => user.task != id)
    res.send("Delete Successfully")
})

app.listen(port, ()=>{
    console.log("server is Running on PORT " + port)
});