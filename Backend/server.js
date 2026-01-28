const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const FILE_PATH = "./tasks.json";

// GET: List all tasks
app.get("/tasks", (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(FILE_PATH, "utf-8"));
  res.json(tasks);
});

// POST: Add a task
app.post("/tasks", (req, res) => {
  const tasks = JSON.parse(fs.readFileSync(FILE_PATH, "utf-8"));
  const newTask = {
    id: Date.now(),
    text: req.body.text
  };
  tasks.push(newTask);
  fs.writeFileSync(FILE_PATH, JSON.stringify(tasks, null, 2));
  res.status(201).json(newTask);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
