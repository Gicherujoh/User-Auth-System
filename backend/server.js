const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors"); // ✅ import cors
const authRoutes = require("./routes/authRoutes");

dotenv.config();

const app = express();

// Enable CORS so frontend (localhost:3000) can talk to backend
app.use(cors({
  origin: "http://localhost:3000", // allow only React frontend
  credentials: true // optional if you want cookies later
}));

// Middleware
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

// Connect MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});