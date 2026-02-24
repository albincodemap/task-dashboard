
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const taskRoutes = require("./routes/tasks");

const app = express();
const PORT = process.env.PORT || 5000;


connectDB();


app.use(cors());
app.use(express.json());


app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/tasks", taskRoutes);


app.get("/", (req, res) => {
  res.send("Backend is running");
});


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});



