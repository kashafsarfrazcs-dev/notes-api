require("dotenv").config();

const express = require("express");
const connectDB = require("./config/db");

const noteRoutes = require("./routes/noteRoutes");


const app = express();


// Connect Database
connectDB();


// Middleware
app.use(express.json());


// Routes
app.use("/notes", noteRoutes);


// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Notes API!");
});


const PORT = process.env.PORT || 5000;


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});