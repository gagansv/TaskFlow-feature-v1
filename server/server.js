require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Task = require("./models/Task");

const app = express();

/* =====================
   MIDDLEWARE
===================== */
app.use(cors());
app.use(express.json());

/* =====================
   ENV VARIABLES
===================== */
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

/* =====================
   DATABASE CONNECTION
===================== */
mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => {
    console.error("❌ MongoDB connection error", err);
    process.exit(1); // stop app if DB fails
  });

/* =====================
   ROUTES
===================== */
app.get("/", (req, res) => {
  res.send("🚀 API is running");
});

app.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch tasks" });
  }
});

app.post("/tasks/accept/:id", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    task.status = "in_progress";
    task.acceptedAt = new Date();
    await task.save();

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Failed to accept task" });
  }
});

app.post("/tasks/submit/:id", async (req, res) => {
  try {
    const { submissionLink } = req.body;

    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    task.status = "submitted";
    task.submissionLink = submissionLink || "";
    await task.save();

    res.json(task);
  } catch (err) {
    res.status(500).json({ message: "Failed to submit task" });
  }
});

/* =====================
   SERVER START
===================== */
if (require.main === module) {
  app.listen(PORT, () =>
    console.log(`🚀 Server running on port ${PORT}`)
  );
}

module.exports = app;
