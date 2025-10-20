const express = require("express");

const PORT = process.env.PORT ? +process.env.PORT : 8000;

const app = express();

app.get("/",(req,res) =>{
    return res.json({
        status: "success",
        message: "Hello from express route docker"
    })
})

app.listen(PORT, () => console.log(`Server is running on ${PORT}`));