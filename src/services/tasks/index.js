const prisma = require("../../configs/database");

async function findTaskByUserId(userId) {
  try {
    const task = await prisma.task.findMany({
      where: { userId: userId },
      orderBy: { id: "desc" },
    });
    return task;
  } catch (error) {
    console.log("Error finding task by userId: ", error);
    throw new Error("Error finding task by userId.");
  }
}

async function createTask(data) {
  try {
    const task = await prisma.task.create({
      title: data.title,
      userId: data.userId,
    });
    return task;
  } catch (error) {
    console.log("Error creating task: ", error);
    throw new Error("Error creating task");
  }
}

async function findTaskById(taskId, userId) {
  try {
    const task = await prisma.task.findFirst({
      where: {
        id: taskId,
        userId: userId,
      },
    });
    return task;
  } catch (error) {
    console.log("Error finding task by id:", error);
    throw new Error("Error finding task by id.");
  }
}

async function toggleTaskStatus(taskId, completed) {
  try {
    const task = await prisma.task.update({
      where: { id: taskId },
      data: { completed },
    });
    return task;
  } catch (error) {
    console.log("Error toggling task status: ", error);
    throw new Error("Error toggling task status.");
  }
}

async function deleteTask(taskId, userId) {
  try {
    const task = await prisma.task.deleteMany({
      where: {
        id: taskId,
        userId: userId,
      },
    });
  } catch (error) {
    console.log("Error deleting task: ", error);
    throw new Error("Error deleting task");
  }
}

module.exports = {
  findTaskById,
  findTaskByUserId,
  createTask,
  toggleTaskStatus,
  deleteTask,
};
