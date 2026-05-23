const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/studentdb")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));


// IMPORT ROUTE
const studentRoutes = require("./route/studentRoute");


// USE ROUTE
app.use("/students", studentRoutes);


app.listen(5000, () => {
    console.log("Server Running");
});