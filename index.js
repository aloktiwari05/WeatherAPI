import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = process.env.PORT
const WEATHER_API_KEY = process.env.WEATHER_API_KEY;
const API_URL = "https://api.openweathermap.org/data/2.5/weather"

app.use(express.static("public"))
app.use(express.urlencoded({extended:true}))

app.get("/", async (req,res)=>{
    res.render("index.ejs")
})

app.post("/",async (req,res)=>{
    const request = req.body;
    const result = await axios.get(API_URL, {params:{
        q: request.city,
        appid: WEATHER_API_KEY,
        units: "metric"
    }})
    console.log(result.data);
    res.render("index.ejs",{weather: result.data, city: request.city})
});

app.listen(PORT, ()=>{
    console.log(`Server listening on http://localhost:${PORT}`)
})