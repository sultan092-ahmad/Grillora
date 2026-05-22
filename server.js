const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/grillora")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));

app.get("/", (req, res) => {
    res.send("Grillora Backend Running");
});

app.post("/order", (req, res) => {
    console.log(req.body);

    res.json({
        message: "Order Received Successfully"
    });
});

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});