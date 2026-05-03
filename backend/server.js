const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const app = express();
app.use(cors());
app.use(express.json());

const SECRET = "mysecretkey";


mongoose.connect("mongodb://127.0.0.1:27017/authTodoDB")
  .then(async () => {
    console.log("MongoDB Connected");

   
    const existing = await User.findOne({ email: "ravishankra01@gmail.com" });
    if (!existing) {
      const hashed = await bcrypt.hash("ravi1234", 10);
      await User.create({
        name: "Ravi",
        email: "ravishankra01@gmail.com",
        password: hashed
      });
      console.log("Default user created");
    } else {
      console.log("Default user already exists");
    }
  })
  .catch(err => console.log(err));

// USER MODEL
const User = mongoose.model("User", {
  name: String,
  email: String,
  password: String,
});

// TASK MODEL
const Task = mongoose.model("Task", {
  name: String,
  userId: String,
});

// AUTH MIDDLEWARE
const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ msg: "No token" });

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ msg: "Invalid token" });
  }
};

// SIGNUP
app.post("/api/signup", async (req, res) => {
  const { name, email, password } = req.body;

  const existing = await User.findOne({ email });
  if (existing) return res.json({ msg: "User already exists" });

  const hashed = await bcrypt.hash(password, 10);
  await User.create({ name, email, password: hashed });

  res.json({ msg: "Registered" });
});

// LOGIN
app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.json({ msg: "User not found" });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.json({ msg: "Wrong password" });

  const token = jwt.sign({ id: user._id }, SECRET);
  res.json({ token });
});

// TASK ROUTES
app.get("/api/tasks", auth, async (req, res) => {
  const tasks = await Task.find({ userId: req.user.id });
  res.json(tasks);
});

app.post("/api/tasks", auth, async (req, res) => {
  const task = await Task.create({
    name: req.body.name,
    userId: req.user.id
  });
  res.json(task);
});

app.delete("/api/tasks/:id", auth, async (req, res) => {
  await Task.findByIdAndDelete(req.params.id);
  res.json({ msg: "Deleted" });
});

app.listen(5000, () => console.log("Server running on 5000"));