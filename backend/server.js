require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const { body, validationResult } = require("express-validator");

const app = express();

app.use(cors());
app.use(express.json());

/* =========================
   DATABASE
========================= */

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

/* =========================
   MODELS
========================= */

const User = mongoose.model("User", {

  name: String,

  email: {
    type: String,
    unique: true
  },

  password: String,

  role: {
    type: String,
    default: "user"
  }

});

const Note = mongoose.model("Note", {

  title: String,

  content: String,

  userId: String

});

/* =========================
   AUTH MIDDLEWARE
========================= */

const auth = (req, res, next) => {

  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({
      msg: "No token"
    });
  }

  try {

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.user = decoded;

    next();

  } catch {

    res.status(401).json({
      msg: "Invalid token"
    });

  }

};

/* =========================
   ADMIN MIDDLEWARE
========================= */

const admin = (req, res, next) => {

  if (req.user.role !== "admin") {

    return res.status(403).json({
      msg: "Admin only"
    });

  }

  next();

};

/* =========================
   ROOT
========================= */

app.get("/", (req, res) => {

  res.send("Task-5 Backend Running");

});

/* =========================
   SIGNUP
========================= */

app.post(
  "/api/signup",

  body("name").notEmpty(),
  body("email").isEmail(),
  body("password").isLength({ min: 5 }),

  async (req, res) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {

      return res.status(400).json(errors);

    }

    try {

      const { name, email, password } = req.body;

      const existing = await User.findOne({ email });

      if (existing) {

        return res.json({
          msg: "User already exists"
        });

      }

      const hashed = await bcrypt.hash(password, 10);

      const user = await User.create({

        name,
        email,
        password: hashed

      });

      res.json({
        msg: "Signup successful",
        user
      });

    } catch (err) {

      res.status(500).json({
        msg: err.message
      });

    }

});

/* =========================
   LOGIN
========================= */

app.post(
  "/api/login",

  async (req, res) => {

    try {

      const { email, password } = req.body;

      const user = await User.findOne({ email });

      if (!user) {

        return res.json({
          msg: "User not found"
        });

      }

      const match = await bcrypt.compare(
        password,
        user.password
      );

      if (!match) {

        return res.json({
          msg: "Wrong password"
        });

      }

      const token = jwt.sign(

        {
          id: user._id,
          role: user.role
        },

        process.env.JWT_SECRET,

        {
          expiresIn: "1d"
        }

      );

      res.json({
        token,
        role: user.role
      });

    } catch (err) {

      res.status(500).json({
        msg: err.message
      });

    }

});

/* =========================
   CREATE NOTE
========================= */

app.post(
  "/api/notes",

  auth,

  body("title").notEmpty(),
  body("content").isLength({ min: 5 }),

  async (req, res) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {

      return res.status(400).json(errors);

    }

    try {

      const note = await Note.create({

        title: req.body.title,
        content: req.body.content,
        userId: req.user.id

      });

      res.json(note);

    } catch (err) {

      res.status(500).json({
        msg: err.message
      });

    }

});

/* =========================
   GET USER NOTES
========================= */

app.get(
  "/api/notes",

  auth,

  async (req, res) => {

    try {

      const notes = await Note.find({

        userId: req.user.id

      });

      res.json(notes);

    } catch (err) {

      res.status(500).json({
        msg: err.message
      });

    }

});

/* =========================
   UPDATE NOTE
========================= */

app.put(
  "/api/notes/:id",

  auth,

  async (req, res) => {

    try {

      const note = await Note.findById(
        req.params.id
      );

      if (!note) {

        return res.json({
          msg: "Note not found"
        });

      }

      // OWNER CHECK

      if (note.userId !== req.user.id) {

        return res.status(403).json({
          msg: "Not allowed"
        });

      }

      const updated = await Note.findByIdAndUpdate(

        req.params.id,

        req.body,

        { new: true }

      );

      res.json(updated);

    } catch (err) {

      res.status(500).json({
        msg: err.message
      });

    }

});

/* =========================
   DELETE NOTE
========================= */

app.delete(
  "/api/notes/:id",

  auth,

  async (req, res) => {

    try {

      const note = await Note.findById(
        req.params.id
      );

      if (!note) {

        return res.json({
          msg: "Note not found"
        });

      }

      // OWNER CHECK

      if (note.userId !== req.user.id) {

        return res.status(403).json({
          msg: "Not allowed"
        });

      }

      await Note.findByIdAndDelete(
        req.params.id
      );

      res.json({
        msg: "Deleted"
      });

    } catch (err) {

      res.status(500).json({
        msg: err.message
      });

    }

});

/* =========================
   SEARCH NOTES
========================= */

app.get(
  "/api/notes/search/:text",

  auth,

  async (req, res) => {

    try {

      const notes = await Note.find({

        title: {
          $regex: req.params.text,
          $options: "i"
        },

        userId: req.user.id

      });

      res.json(notes);

    } catch (err) {

      res.status(500).json({
        msg: err.message
      });

    }

});

/* =========================
   PAGINATION
========================= */

app.get(
  "/api/notes/page/:page",

  auth,

  async (req, res) => {

    try {

      const limit = 5;

      const page = parseInt(
        req.params.page
      );

      const notes = await Note.find({

        userId: req.user.id

      })

      .skip((page - 1) * limit)

      .limit(limit);

      res.json(notes);

    } catch (err) {

      res.status(500).json({
        msg: err.message
      });

    }

});

/* =========================
   ADMIN ROUTE
========================= */

app.get(
  "/api/admin/notes",

  auth,
  admin,

  async (req, res) => {

    try {

      const notes = await Note.find();

      res.json(notes);

    } catch (err) {

      res.status(500).json({
        msg: err.message
      });

    }

});

/* =========================
   SERVER
========================= */

app.listen(process.env.PORT, () => {

  console.log(
    `Server running on ${process.env.PORT}`
  );

});