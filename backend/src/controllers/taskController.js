import Task from "../models/Task.js";

export const createTask = async (req, res) => {
  const task = await Task.create({ ...req.body, user: req.user });
  res.status(201).json(task);
};

export const getTasks = async (req, res) => {
  const filter = { user: req.user };
  if (req.query.status) filter.status = req.query.status;

  const tasks = await Task.find(filter);
  res.json(tasks);
};

export const updateTask = async (req, res) => {
  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, user: req.user },
    req.body,
    { new: true }
  );
  res.json(task);
};

export const deleteTask = async (req, res) => {
  await Task.findOneAndDelete({ _id: req.params.id, user: req.user });
  res.json({ message: "Task deleted" });
};
