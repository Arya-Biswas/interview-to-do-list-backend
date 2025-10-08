const express = require("express");
const dotenv = require("dotenv");
const cors= require("cors");
const application= express();
const itemRoutes = require("./routes/itemsRoute")
const connectDB = require('./config/db');

dotenv.config();
connectDB();

application.use(cors());
application.use(express.json());

application.use("/", itemRoutes)
const PORT = process.env.PORT||5023;
application.listen(PORT, ()=>console.log(`Server running on ${PORT}`))