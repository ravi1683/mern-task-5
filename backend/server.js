const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

console.log("SERVER RUNNING");

// ✅ CONNECT DB
mongoose.connect("mongodb://127.0.0.1:27017/todoDB")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// ✅ SCHEMA
const Task = mongoose.model("Task", {
  name: String,
  startTime: String,
  endTime: String,
});

// ✅ ROOT
app.get("/", (req, res) => {
  res.send("Backend Working");
});

// ✅ GET TASKS
app.get("/api/tasks", async (req, res) => {
  const tasks = await Task.find();
  res.json(tasks);
});

// ✅ ADD TASK
app.post("/api/tasks", async (req, res) => {
  const { name, startTime, endTime } = req.body;

  if (!name || !startTime || !endTime) {
    return res.status(400).json({ message: "All fields required" });
  }

  const task = new Task({ name, startTime, endTime });
  await task.save();

  res.json(task);
});

// ✅ DELETE TASK
app.delete("/api/tasks/:id", async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
});

// ✅ SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});