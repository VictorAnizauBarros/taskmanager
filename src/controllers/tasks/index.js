const taskController = require("../../services/tasks");

async function getTasks(req, res) {
  try {
    const tasks = await taskController.findTaskByUserId(req.session.userId);
    res.render("main", {
      title: "Tarefas",
      body: "content/tasks",
      tasks,
    });
  } catch (error) {
    console.log("Error fetching tasks: ", error);
    res.status(500).send("Error fetching tasks.", error.message);
  }
}

async function createTask(req, res) {
  const { title } = req.body;

  if (!title || title.trim() === "") {
    return res.redirect("/tasks");
  }
  try {
    await taskController.createTask(title, req.session.userId);
    res.redirect("/tasks");
  } catch (error) {
    console.log("Error adding task", error);
    res.status(500).send("Error adding task.");
  }
}

async function toggleTask(req, res) {
  const taskId = parseInt(req.params.id, 10);
  try {
    const task = await taskController.findTaskById(taskId, req.session.userId);
    if (!task) {
      return res.status(404).send("Not found task.");
    }
    await toggleTaskStatus(taskId, !task.isCompleted);
    res.redirect("/tasks");
  } catch (error) {
    console.log("Error updating task", error);
    res.status(500).send("Error updating task");
  }
}

async function deleteTask(req, res) {
  const taskId = parseInt(req.params.id, 10);
  try {
    await taskController.deleteTask(taskId, req.session.userId);
    res.redirect("/tasks");
  } catch (error) {
    console.log("Error deleting task", error);
    res.status(500).send("Error deleting taks");
  }
}

module.exports = {
  getTasks,
  createTask,
  toggleTask,
  deleteTask,
};
