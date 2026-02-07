require("dotenv").config();
const mongoose = require("mongoose");
const Task = require("./models/Task");

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/taskflow";

const seedTasks = [
  {
    title: "Design a responsive landing page for a fintech app",
    payment: 180,
    deadline: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000),
    status: "open",
  },
  {
    title: "Build a REST API for inventory tracking",
    payment: 240,
    deadline: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000),
    status: "open",
  },
  {
    title: "Create a marketing email template set",
    payment: 120,
    deadline: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
    status: "open",
  },
];

async function run() {
  try {
    await mongoose.connect(MONGODB_URI);
    await Task.deleteMany({});
    await Task.insertMany(seedTasks);
    console.log("Seeded tasks");
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.disconnect();
  }
}

run();
