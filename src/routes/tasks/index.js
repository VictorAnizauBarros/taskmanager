const express = require("express");
const router = express.Router();
const {
  getTasks,
  createTask,
  toggleTask,
  deleteTask,
} = require("../../controllers/tasks");
const { requireAuth } = require("../../middlewares/auth");

router.use(requireAuth);
router.get("/tasks", getTasks);
router.post("/tasks", createTask);
router.post("/taks/:id/toggle", toggleTask);
router.post("/tasks/:id/delete", deleteTask);

module.exports = router;
