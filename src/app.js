const express = require("express");
const dotenv = require("dotenv");
const session = require("express-session");
const setLocals = require("./middlewares/locals");
const auth = require("./routes/auth");
const task = require("./routes/tasks");
const cors = require("cors");
const path = require("path");

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(cors());

app.use(
  session({
    secret: process.env.SECRET_SESSION || "supersecret",
    resave: false,
    saveUninitialized: true,
  })
);

// Template EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Middleware
app.use(setLocals);

//Routes
app.use(auth);
app.use(task);

module.exports = app;
